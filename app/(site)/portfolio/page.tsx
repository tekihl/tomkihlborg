import type {Metadata} from 'next'
import ArticleSection from '@/app/components/ArticleSection'
import PortableTextContent from '@/app/components/PortableTextContent'
import PortfolioAccordion from '@/app/components/PortfolioAccordion'
import {sanityFetch} from '@/sanity/lib/live'
import {portfolioPageQuery, type PortfolioPage} from '@/sanity/lib/queries'

export const metadata: Metadata = {
  title: 'Portfolio – Tom Kihlborg',
}

export default async function PortfolioPage() {
  const {data: portfolio} = (await sanityFetch({query: portfolioPageQuery})) as {
    data: PortfolioPage
  }

  return (
    <>
      {/* Intro without a heading, like the first section on the main page */}
      {portfolio?.intro?.length ? (
        <ArticleSection>
          <PortableTextContent value={portfolio.intro} />
        </ArticleSection>
      ) : null}

      <ArticleSection>
        <PortfolioAccordion items={portfolio?.items} />
      </ArticleSection>
    </>
  )
}
