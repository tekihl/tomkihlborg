/**
 * Creates the Portfolio page and puts it in the Main page list where the old
 * "Portfolio" article (with the table) was. The old table rows are not copied.
 *
 *   npx sanity exec scripts/migrate-portfolio.ts --with-user-token
 *
 * The old article-portfolio document is left alone; delete it in the studio
 * (Articles → Portfolio → Delete) once you're happy.
 */
import {randomUUID} from 'node:crypto'
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2025-01-01'})

const OLD_ID = 'article-portfolio'
const NEW_ID = 'portfolio'

async function run() {
  const refs = await client.fetch<{_key: string; _ref: string}[] | null>(
    `*[_id == "mainPage"][0].articles`
  )
  const tx = client.transaction()

  tx.createIfNotExists({_id: NEW_ID, _type: 'portfolio', title: 'Portfolio', items: []})

  const oldRef = refs?.find((ref) => ref._ref === OLD_ID)
  const alreadyListed = refs?.some((ref) => ref._ref === NEW_ID)

  if (oldRef && !alreadyListed) {
    // Swap in place so the portfolio keeps its position on the page
    tx.patch('mainPage', (patch) =>
      patch.insert('replace', `articles[_key == "${oldRef._key}"]`, [
        {_type: 'reference', _ref: NEW_ID, _key: oldRef._key},
      ])
    )
  } else if (!alreadyListed) {
    tx.patch('mainPage', (patch) =>
      patch
        .setIfMissing({articles: []})
        .append('articles', [{_type: 'reference', _ref: NEW_ID, _key: randomUUID().slice(0, 12)}])
    )
  }

  await tx.commit()
  const order = await client.fetch<string[]>(`*[_id == "mainPage"][0].articles[]->{"t": coalesce(title, "(intro)")}.t`)
  console.log(`✓ Portfolio page ready. Main page order: ${order.join(' → ')}`)
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})
