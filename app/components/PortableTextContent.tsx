import {Children} from 'react'
import {PortableText, type PortableTextComponents} from '@portabletext/react'
import type {PortableTextBlock} from '@portabletext/types'
import type {SanityImageSource} from '@sanity/image-url'
import {urlFor} from '@/sanity/lib/image'
import {articleAnchor} from '@/sanity/lib/queries'

/** Bullet lists longer than this flow into columns; shorter ones stay a single list. */
const MAX_SINGLE_COLUMN_ITEMS = 4

type ArticleImageValue = {
    image?: SanityImageSource
    alt?: string
    caption?: string
    layout?: 'right' | 'left' | 'full'
}

const components: PortableTextComponents = {
    block: {
        normal: ({children}) => <p className="breadText">{children}</p>,
        h3: ({children}) => <h3 className="sub-sub-heading">{children}</h3>,
    },
    list: {
        bullet: ({children, value}) => {
            // Nested lists render normally; only long top-level lists get columns.
            // The number of columns depends on the available width, see misc.css.
            const isNested = Boolean(value.level && value.level > 1)
            const useColumns = !isNested && Children.count(children) > MAX_SINGLE_COLUMN_ITEMS
            return (
                <ul className={useColumns ? 'bullet-list bullet-list--columns' : 'bullet-list'}>
                    {children}
                </ul>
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
            if (value.targetType === 'portfolio') return <a href="/portfolio">{children}</a>
            const anchor = articleAnchor({_id: value.targetId, title: value.targetTitle})
            // Sections live on the main page, so this also works from a blog post.
            return <a href={`/#${anchor}`}>{children}</a>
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
