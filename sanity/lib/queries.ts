import type {PortableTextBlock} from '@portabletext/types'
import type {SanityImageSource} from '@sanity/image-url'

export type Article = {
  _id: string
  title?: string
  body?: PortableTextBlock[]
}

export type PortfolioItem = {
  _key: string
  title?: string
  year?: string
  url?: string
  description?: PortableTextBlock[]
  technicalSpecs?: string[]
  design?: string[]
  image?: SanityImageSource & {alt?: string}
}

export type PortfolioPage = {
  title?: string
  intro?: PortableTextBlock[]
  items?: PortfolioItem[]
} | null

export type MainPage = {
  hatnote?: PortableTextBlock[]
  articles?: Article[]
} | null

export type BioLine = {text?: string; url?: string}
export type BioEntry = {line1?: BioLine; line2?: BioLine; line3?: BioLine; line4?: BioLine}
export type BioCategory = {category?: string; items?: BioEntry[]}
export type Bio = {
  name?: string
  image?: SanityImageSource
  imageDescription?: string
  born?: {fullName?: string; date?: string; place?: string}
  bioCategories?: BioCategory[]
} | null

export type WelcomeCardData = {
  enabled?: boolean
  title?: string
  message?: string
  animationUrl?: string
  animationAlt?: string
  animationSize?: {width: number; height: number}
  buttonLabel?: string
  buttonUrl?: string
} | null

// Internal links get the target's id, type and title so the page can build the link.
const richTextField = (field: string) => `"${field}": ${field}[]{
    ...,
    markDefs[]{
      ...,
      _type == "internalLink" => {
        "targetId": reference->_id,
        "targetType": reference->_type,
        "targetTitle": reference->title
      }
    }
  }`

const articleBody = richTextField('body')

// Only articles: the portfolio has its own page now, so a leftover reference to it is skipped.
// References to unpublished or deleted documents are skipped too.
export const mainPageQuery = `*[_id == "mainPage"][0]{
  hatnote,
  "articles": articles[@->_type == "article"]->{
    _id,
    title,
    ${articleBody}
  }
}`

export const portfolioPageQuery = `*[_id == "portfolio"][0]{
  title,
  ${richTextField('intro')},
  items
}`

export const bioQuery = `*[_id == "bio"][0]{
  name,
  image,
  imageDescription,
  born,
  bioCategories[]{
    category,
    items[]{line1, line2, line3, line4}
  }
}`

export const taglineQuery = `*[_id == "mainPage"][0].tagline`

export const sidebarArticleQuery = `*[_id == "mainPage"][0].sidebarArticle->{
  _id,
  title,
  ${articleBody}
}`

export const welcomeCardQuery = `*[_id == "welcomeCard"][0]{
  enabled,
  title,
  message,
  "animationUrl": animation.asset->url,
  "animationAlt": animation.alt,
  "animationSize": animation.asset->metadata.dimensions{width, height},
  buttonLabel,
  buttonUrl
}`

export type PostSummary = {
  _id: string
  title?: string
  slug: string
  publishedAt?: string
  excerpt?: string
}

export type Post = (PostSummary & {body?: PortableTextBlock[]}) | null

const postFields = `_id, title, "slug": slug.current, publishedAt, excerpt`

export const postsQuery = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
  ${postFields},
  ${articleBody}
}`

export type BlogPage = {intro?: PortableTextBlock[]} | null

export const blogPageQuery = `*[_id == "blogPage"][0]{
  ${richTextField('intro')}
}`

export const postQuery = `*[_type == "post" && slug.current == $slug][0]{
  ${postFields},
  ${articleBody}
}`

/** Date as shown on the blog, e.g. "14 December 2026". */
export function formatPostDate(date?: string) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Stockholm',
  })
}

/** Anchor id for an article section: slug of its title, or its document id if untitled. */
export function articleAnchor(article: {_id?: string; title?: string}) {
  const slug = (article.title ?? '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return slug || article._id || ''
}
