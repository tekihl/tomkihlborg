import {urlFor} from '@/sanity/lib/image'
import type {PortfolioItem} from '@/sanity/lib/queries'
import PortableTextContent from './PortableTextContent'

function DotList({items}: {items?: string[]}) {
    const values = (items ?? []).map((item) => item.trim()).filter(Boolean)
    return (
        <ul className="dot-list">
            {values.map((value, index) => (
                <li key={`${index}-${value}`}>{value}</li>
            ))}
        </ul>
    )
}

function Row({label, children}: {label: string; children: React.ReactNode}) {
    return (
        <tr>
            <th scope="row" className="navbox-label">{label}</th>
            <td className="navbox-list">{children}</td>
        </tr>
    )
}

function PortfolioEntry({item}: {item: PortfolioItem}) {
    const hasSpecs = Boolean(item.technicalSpecs?.length)
    const hasDesign = Boolean(item.design?.length)
    const hasDescription = Boolean(item.description?.length)

    return (
        <details className="navbox">
            <summary className="navbox-header">
                <span className="navbox-year">{item.year}</span>
                <span className="navbox-title">{item.title}</span>
                <span className="navbox-toggle" aria-hidden="true" />
            </summary>

            <div className="navbox-body">
                <table className="navbox-table">
                    <tbody>
                        {hasDescription ? (
                            <Row label="Description">
                                <PortableTextContent value={item.description!} />
                            </Row>
                        ) : null}
                        {hasSpecs ? (
                            <Row label="Technical specs">
                                <DotList items={item.technicalSpecs} />
                            </Row>
                        ) : null}
                        {hasDesign ? (
                            <Row label="Design">
                                <DotList items={item.design} />
                            </Row>
                        ) : null}
                    </tbody>
                </table>

                {item.image ? (
                    <a
                        className="navbox-image"
                        href={urlFor(item.image).auto('format').url()}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <img
                            src={urlFor(item.image).width(1400).auto('format').url()}
                            alt={item.image.alt ?? item.title ?? ''}
                        />
                    </a>
                ) : null}
            </div>
        </details>
    )
}

export default function PortfolioAccordion({items}: {items?: PortfolioItem[]}) {
    const entries = (items ?? []).filter((item) => item.title)
    if (entries.length === 0) return null

    return (
        <div className="navbox-group">
            {entries.map((item) => (
                <PortfolioEntry key={item._key} item={item} />
            ))}
        </div>
    )
}
