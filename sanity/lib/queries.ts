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

export type Portfolio = {
  _id: string
  _type: 'portfolio'
  title?: string
  items?: PortfolioItem[]
}

export type MainPageSection = (Article & {_type: 'article'}) | Portfolio

export type MainPage = {
  tagline?: string
  hatnote?: PortableTextBlock[]
  articles?: (MainPageSection | null)[]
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

// Internal links get the target article's id and title so the page can build its anchor.
const articleBody = `body[]{
    ...,
    markDefs[]{
      ...,
      _type == "internalLink" => {
        "targetId": reference->_id,
        "targetTitle": reference->title
      }
    }
  }`

export const mainPageQuery = `*[_id == "mainPage"][0]{
  tagline,
  hatnote,
  articles[]->{
    _id,
    _type,
    title,
    _type == "portfolio" => {items},
    _type == "article" => {${articleBody}}
  }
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
