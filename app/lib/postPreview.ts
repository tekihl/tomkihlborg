import type {PortableTextBlock} from '@portabletext/types'

/** Posts longer than this are cut on /blog and get a "Read more" link. */
export const PREVIEW_WORD_LIMIT = 350

function wordCount(block: PortableTextBlock) {
  if (block._type !== 'block' || !Array.isArray(block.children)) return 0
  const text = block.children.map((child) => ('text' in child ? String(child.text) : '')).join('')
  return text.split(/\s+/).filter(Boolean).length
}

/**
 * The start of a post for the blog list. Cuts between paragraphs, so it never stops
 * mid-sentence: it keeps whole blocks while the total stays within the limit,
 * and always keeps at least the first block.
 */
export function postPreview(body: PortableTextBlock[], limit = PREVIEW_WORD_LIMIT) {
  const total = body.reduce((sum, block) => sum + wordCount(block), 0)
  if (total <= limit) return {blocks: body, truncated: false}

  const blocks: PortableTextBlock[] = []
  let words = 0
  for (const block of body) {
    const count = wordCount(block)
    if (blocks.length > 0 && words + count > limit) break
    blocks.push(block)
    words += count
  }
  return {blocks, truncated: true}
}
