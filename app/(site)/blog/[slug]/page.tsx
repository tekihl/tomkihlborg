import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import PortableTextContent from '@/app/components/PortableTextContent'
import {sanityFetch} from '@/sanity/lib/live'
import {formatPostDate, postQuery, type Post} from '@/sanity/lib/queries'

type Props = {params: Promise<{slug: string}>}

async function getPost(slug: string) {
  const {data} = (await sanityFetch({query: postQuery, params: {slug}})) as {data: Post}
  return data
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const post = await getPost((await params).slug)
  if (!post) return {}
  return {
    title: `${post.title ?? 'Blog'} – Tom Kihlborg`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({params}: Props) {
  const post = await getPost((await params).slug)
  if (!post) notFound()

  return (
    <article className="article-section">
      <h2 className="sub-heading">{post.title}</h2>
      {post.publishedAt ? (
        <p className="tagline">
          <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
        </p>
      ) : null}
      {post.body ? <PortableTextContent value={post.body} /> : null}
      <p className="breadText post-back">
        <Link href="/blog">← All posts</Link>
      </p>
    </article>
  )
}
