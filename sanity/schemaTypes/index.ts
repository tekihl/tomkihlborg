import {type SchemaTypeDefinition} from 'sanity'
import {articleType} from './article'
import {bioCategoryType, bioEntryType, bioLineType, bioType} from './bio'
import {blogPageType} from './blogPage'
import {mainPageType} from './mainPage'
import {portfolioItemType, portfolioType} from './portfolio'
import {postType} from './post'
import {articleImageType, richTextType, simpleTextType} from './richText'
import {welcomeCardType} from './welcomeCard'

export const schema: {types: SchemaTypeDefinition[]} = {
  types: [
    bioType,
    bioCategoryType,
    bioEntryType,
    bioLineType,
    mainPageType,
    articleType,
    richTextType,
    articleImageType,
    simpleTextType,
    portfolioType,
    portfolioItemType,
    postType,
    blogPageType,
    welcomeCardType,
  ],
}

/** Document types that exist exactly once, with a fixed document ID. */
export const singletonTypes = new Set(['bio', 'mainPage', 'portfolio', 'welcomeCard', 'blogPage'])
