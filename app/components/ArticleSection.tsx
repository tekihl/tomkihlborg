type ArticleSectionProps = {
    id?: string
    title?: string
    children: React.ReactNode
}

export default function ArticleSection({
    id,
    title,
    children,
}: ArticleSectionProps) {
    return (
        <section className="article-section" id={id}>
            {title ? <h2 className="sub-heading">{title}</h2> : null}
            {children}
        </section>
    )
}
