import {Children} from 'react'
import {PortableText, type PortableTextComponents} from '@portabletext/react'
import type {PortableTextBlock} from '@portabletext/types'
import type {SanityImageSource} from '@sanity/image-url'
import {urlFor} from '@/sanity/lib/image'
import {articleAnchor} from '@/sanity/lib/queries'

/** Bullet lists are split into side-by-side columns of this many items. */
const ITEMS_PER_COLUMN = 4

type ArticleImageValue = {
    image?: SanityImageSource
    alt?: string
    caption?: string
    layout?: 'right' | 'left' | 'full'
}

function chunk<T>(items: T[], size: number) {
    const chunks: T[][] = []
    for (let i = 0; i < items.length; i += size) {
        chunks.push(items.slice(i, i + size))
    }
    return chunks
}

const components: PortableTextComponents = {
    block: {
        normal: ({children}) => <p className="breadText">{children}</p>,
        h3: ({children}) => <h3 className="sub-sub-heading">{children}</h3>,
    },
    list: {
        bullet: ({children, value}) => {
            // Nested lists render normally; only top-level lists are split into columns.
            if (value.level && value.level > 1) {
                return <ul className="bullet-list">{children}</ul>
            }
            const columns = chunk(Children.toArray(children), ITEMS_PER_COLUMN)
            return (
                <div className="lists-wrapper">
                    {columns.map((column, index) => (
                        <ul className="bullet-list" key={index}>
                            {column}
                        </ul>
                    ))}
                </div>
            )
        },
        number: ({children}) => <ol className="number-list">{children}</ol>,
    },
    marks: {
        link: ({children, value}) => {
            const href = typeof value?.href === 'string' ? value.href : ''
            const isExternal = /^(https?:)?\/\//.test(href)

            return (
                <a href={href} {...(isExternal ? {target: '_blank', rel: 'noreferrer'} : {})}>
                    {children}
                </a>
            )
        },
        internalLink: ({children, value}) => {
            if (!value?.targetId) return <>{children}</>
            const anchor = articleAnchor({_id: value.targetId, title: value.targetTitle})
            return <a href={`#${anchor}`}>{children}</a>
        },
    },
    types: {
        articleImage: ({value}: {value: ArticleImageValue}) => {
            if (!value?.image) return null
            const layout = value.layout ?? 'right'
            const width = layout === 'full' ? 1400 : 440
            return (
                <figure className={`article-figure article-figure--${layout}`}>
                    <img
                        src={urlFor(value.image).width(width).auto('format').url()}
                        alt={value.alt ?? value.caption ?? ''}
                    />
                    {value.caption ? <figcaption>{value.caption}</figcaption> : null}
                </figure>
            )
        },
    },
}

export default function PortableTextContent({value}: {value: PortableTextBlock[]}) {
    return <PortableText value={value} components={components} />
}
