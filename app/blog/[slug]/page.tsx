import { getBlogPostBySlug, getRelatedPosts, blogPosts } from '@/lib/blog-posts'
import BlogPostContent from './BlogPostContent'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  
  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  // Get the full URL for the post
  const baseUrl = 'https://hitit.ai'
  const postUrl = `${baseUrl}/blog/${slug}`
  
  // Choose Open Graph image based on post
  let ogImage = `${baseUrl}/og-image.png` // Default image
  
  // Special images for specific posts
  if (slug === 'the-great-gpt-gaslight-2025') {
    ogImage = `${baseUrl}/images/gpt-gaslight-linkedin.jpg`
  } else if (slug === 'practice-being-happy') {
    ogImage = `${baseUrl}/public_images/happy1.png`
  } else if (slug.includes('ai') || slug.includes('automation')) {
    ogImage = `${baseUrl}/public_images/ideon1.png`
  }

  return {
    title: `${post.title} | Hit It - Excel Hell Chronicles`,
    description: post.excerpt,
    keywords: post.tags.join(', '),
    authors: [{ name: post.author.name }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: postUrl,
      siteName: 'Hit It - Excel Hell Chronicles',
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: [post.author.name],
      tags: post.tags,
      locale: 'en_US',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title.length > 70 ? post.title.substring(0, 67) + '...' : post.title,
      description: post.excerpt.length > 200 ? post.excerpt.substring(0, 197) + '...' : post.excerpt,
      images: [{
        url: ogImage,
        alt: post.title,
      }],
      creator: '@martawasko',
      site: '@martawasko'
    },
    alternates: {
      canonical: postUrl,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = getRelatedPosts(post.slug)

  return <BlogPostContent post={post} relatedPosts={relatedPosts} />
}