import type {Metadata} from 'next'
import Link from 'next/link'
import ArticleSection from '@/app/components/ArticleSection'
import PortableTextContent from '@/app/components/PortableTextContent'
import {sanityFetch} from '@/sanity/lib/live'
import {
  blogPageQuery,
  formatPostDate,
  postsQuery,
  type BlogPage,
  type Post,
} from '@/sanity/lib/queries'
import {postPreview} from '@/app/lib/postPreview'

export const metadata: Metadata = {
  title: 'Blog – Tom Kihlborg',
}

export default async function BlogPage() {
  const [{data: blogPage}, {data: posts}] = await Promise.all([
    sanityFetch({query: blogPageQuery}) as Promise<{data: BlogPage}>,
    sanityFetch({query: postsQuery}) as Promise<{data: NonNullable<Post>[]}>,
  ])

  return (
    <>
      {/* Intro without a heading, like the first section on the main page */}
      {blogPage?.intro?.length ? (
        <ArticleSection>
          <PortableTextContent value={blogPage.intro} />
        </ArticleSection>
      ) : null}

      {posts?.length ? (
        <ul className="post-list">
          {posts.map((post) => {
            const href = `/blog/${post.slug}`
            const {blocks, truncated} = postPreview(post.body ?? [])
            return (
              <li key={post._id} className="article-section">
                <h2 className="sub-heading">
                  <Link href={href}>{post.title || 'Untitled post'}</Link>
                </h2>
                {post.publishedAt ? (
                  <p className="tagline">
                    <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
                  </p>
                ) : null}
                <PortableTextContent value={blocks} />
                {truncated ? (
                  <p className="breadText read-more">
                    <Link href={href}>Read more →</Link>
                  </p>
                ) : null}
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="article-section">
          <p className="breadText">Nothing here yet...</p>
        </div>
      )}
    </>
  )
}
