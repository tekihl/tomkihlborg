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
  description?: PortableTextBlock[]
  technicalSpecs?: string[]
  design?: string[]
  image?: SanityImageSource & {alt?: string}
}

export type Portfolio = {
  _id: string
  _type: 'portfolio'
  title?: string
  items?: PortfolioItem[]
}

export type MainPageSection = (Article & {_type: 'article'}) | Portfolio

export type MainPage = {
  articles?: (MainPageSection | null)[]
} | null

export type BioLine = {text?: string; url?: string}
export type BioEntry = {line1?: BioLine; line2?: BioLine; line3?: BioLine; line4?: BioLine}
export type BioCategory = {category?: string; items?: BioEntry[]}
export type Bio = {
  name?: string
  image?: SanityImageSource
  imageDescription?: string
  bioCategories?: BioCategory[]
} | null

// Internal links get the target article's id and title so the page can build its anchor.
export const mainPageQuery = `*[_id == "mainPage"][0]{
  articles[]->{
    _id,
    _type,
    title,
    _type == "portfolio" => {items},
    _type == "article" => {body[]{
      ...,
      markDefs[]{
        ...,
        _type == "internalLink" => {
          "targetId": reference->_id,
          "targetTitle": reference->title
        }
      }
    }}
  }
}`

export const bioQuery = `*[_id == "bio"][0]{
  name,
  image,
  imageDescription,
  bioCategories[]{
    category,
    items[]{line1, line2, line3, line4}
  }
}`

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
