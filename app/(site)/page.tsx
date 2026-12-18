import Infobox from '@/app/components/Infobox'
import ArticleSection from '@/app/components/ArticleSection'
import PortableTextContent from '@/app/components/PortableTextContent'
import {sanityFetch} from '@/sanity/lib/live'
import {articleAnchor, mainPageQuery, type MainPage} from '@/sanity/lib/queries'

export default async function HomePage() {
    const {data: mainPage} = (await sanityFetch({query: mainPageQuery})) as {data: MainPage}
    const sections = mainPage?.articles ?? []

    return (
        <>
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
                    {section.body ? <PortableTextContent value={section.body} /> : null}
                </ArticleSection>
            ))}
        </>
    )
}
