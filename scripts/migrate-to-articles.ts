/**
 * One-off migration from the old schema (infobox, introText, articleSection,
 * skillsSection) to the new one (bio, article, mainPage).
 *
 *   Migrate:  npx sanity exec scripts/migrate-to-articles.ts --with-user-token
 *   Cleanup:  npx sanity exec scripts/migrate-to-articles.ts --with-user-token -- --cleanup
 *
 * Migrate only creates documents that don't exist yet, so it is safe to re-run
 * and never overwrites edits made after the first run. Old documents are left
 * alone until you run cleanup, after checking the new content in the studio.
 */
import {randomUUID} from 'node:crypto'
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2025-01-01'}).withConfig({perspective: 'raw'})

const OLD_TYPES = ['infobox', 'introText', 'articleSection', 'skillsSection']

const key = () => randomUUID().replace(/-/g, '').slice(0, 12)

type Doc = {_id: string; _type: string; [field: string]: any}

const isDraft = (doc: Doc) => doc._id.startsWith('drafts.') || doc._id.startsWith('versions.')

function textBlock(text: string, listItem?: 'bullet') {
  return {
    _type: 'block',
    _key: key(),
    style: 'normal',
    markDefs: [],
    children: [{_type: 'span', _key: key(), text, marks: []}],
    ...(listItem ? {listItem, level: 1} : {}),
  }
}

// Born used to be hardcoded in the Infobox component; it becomes a normal bio category.
const bornCategory = {
  _type: 'bioCategory',
  _key: key(),
  category: 'Born',
  items: [
    {
      _type: 'bioEntry',
      _key: key(),
      line1: {_type: 'bioLine', text: 'Tom Elias Kihlborg,'},
      line2: {_type: 'bioLine', text: 'November 24, 1997'},
      line3: {_type: 'bioLine', text: '(age 28)'},
      line4: {_type: 'bioLine', text: 'Stockholm, Sweden'},
    },
  ],
}

async function migrate() {
  const all = await client.fetch<Doc[]>(`*[_type in $types]`, {types: OLD_TYPES})
  const drafts = all.filter(isDraft)
  const published = all.filter((doc) => !isDraft(doc))

  if (drafts.length) {
    console.warn(
      `⚠ ${drafts.length} unpublished draft(s) of old documents were found and will NOT be migrated:\n` +
        drafts.map((d) => `   ${d._type}  ${d._id}`).join('\n') +
        '\n  Publish them in the old studio first if you want those changes migrated.\n'
    )
  }

  const byType = (type: string) => published.filter((doc) => doc._type === type)
  const tx = client.transaction()
  const articleIds: string[] = []

  // Bio
  const infobox = byType('infobox')[0]
  if (infobox) {
    const categories = infobox.bioCategories ?? []
    const hasBorn = categories.some((c: any) => c.category?.trim().toLowerCase() === 'born')
    tx.createIfNotExists({
      _id: 'bio',
      _type: 'bio',
      name: infobox.name,
      image: infobox.image,
      imageDescription: infobox.imageDescription,
      bioCategories: hasBorn ? categories : [bornCategory, ...categories],
    })
  }

  // Intro → untitled article
  const intro = byType('introText')[0]
  if (intro?.body?.length) {
    tx.createIfNotExists({_id: 'article-intro', _type: 'article', body: intro.body})
    articleIds.push('article-intro')
  }

  // Any old article sections → articles
  for (const section of byType('articleSection')) {
    const id = `article-${section._id}`
    tx.createIfNotExists({
      _id: id,
      _type: 'article',
      title: section.title,
      body: section.paragraphs ?? [],
    })
    articleIds.push(id)
  }

  // Skills → article with one bullet list (the page splits it into columns of 4)
  const skills = byType('skillsSection')[0]
  if (skills) {
    const items = [...(skills.column1 ?? []), ...(skills.column2 ?? []), ...(skills.column3 ?? [])]
      .map((item: string) => item.trim())
      .filter(Boolean)
    tx.createIfNotExists({
      _id: 'article-skills',
      _type: 'article',
      title: 'Skills',
      body: [
        ...(skills.text ? [textBlock(skills.text.trim())] : []),
        ...items.map((item) => textBlock(item, 'bullet')),
      ],
    })
    articleIds.push('article-skills')
  }

  // Empty portfolio article, ready to fill. Not on the main page until you add it.
  tx.createIfNotExists({
    _id: 'article-portfolio',
    _type: 'article',
    title: 'Portfolio',
    body: [{_type: 'portfolioTable', _key: key(), caption: 'Selected projects', rows: []}],
  })

  // Main page, in the order the site shows today
  tx.createIfNotExists({
    _id: 'mainPage',
    _type: 'mainPage',
    articles: articleIds.map((id) => ({_type: 'reference', _ref: id, _key: key()})),
  })

  await tx.commit()

  console.log('✓ Migration done. Documents now present:')
  const created = await client.fetch<Doc[]>(
    `*[_id in ["bio", "mainPage", "article-portfolio"] || _id in $ids]{_id, _type, title}`,
    {ids: articleIds}
  )
  for (const doc of created) console.log(`   ${doc._type.padEnd(9)} ${doc._id}  ${doc.title ?? ''}`)
  console.log('\nCheck the site and studio, then run with "-- --cleanup" to delete the old documents.')
}

async function cleanup() {
  const ids = await client.fetch<string[]>(`*[_type in $types]._id`, {types: OLD_TYPES})
  if (!ids.length) {
    console.log('Nothing to clean up.')
    return
  }
  const tx = client.transaction()
  ids.forEach((id) => tx.delete(id))
  await tx.commit()
  console.log(`✓ Deleted ${ids.length} old document(s):\n   ${ids.join('\n   ')}`)
}

const run = process.argv.includes('--cleanup') ? cleanup : migrate
run().catch((error) => {
  console.error(error)
  process.exit(1)
})
