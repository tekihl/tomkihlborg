import Infobox from '@/app/components/Infobox'
import ArticleSection from '@/app/components/ArticleSection'
import PortableTextContent from '@/app/components/PortableTextContent'
import PortfolioAccordion from '@/app/components/PortfolioAccordion'
import {sanityFetch} from '@/sanity/lib/live'
import {
    articleAnchor,
    mainPageQuery,
    type MainPage,
    type MainPageSection,
} from '@/sanity/lib/queries'

// Rebuild the page at least once a day so the age in the infobox stays correct
export const revalidate = 86400

export default async function HomePage() {
    const {data: mainPage} = (await sanityFetch({query: mainPageQuery})) as {data: MainPage}
    // References to unpublished or deleted documents resolve to null.
    const sections = (mainPage?.articles ?? []).filter(
        (section): section is MainPageSection => Boolean(section)
    )

    return (
        <>
            {mainPage?.tagline ? <p className="tagline">{mainPage.tagline}</p> : null}

            {mainPage?.hatnote?.length ? (
                <div className="hatnote" role="note">
                    <PortableTextContent value={mainPage.hatnote} />
                </div>
            ) : null}

            <Infobox />

            {sections.map((section) => (
                <ArticleSection
                    key={section._id}
                    id={articleAnchor(section)}
                    title={section.title}
                >
                    {section._type === 'portfolio' ? (
                        <PortfolioAccordion items={section.items} />
                    ) : section.body ? (
                        <PortableTextContent value={section.body} />
                    ) : null}
                </ArticleSection>
            ))}
        </>
    )
}
