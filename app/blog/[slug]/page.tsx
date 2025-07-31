import { getBlogPostBySlug, getRelatedPosts, blogPosts } from '@/lib/blog-posts';
import BlogPostContent from './BlogPostContent';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPostBySlug(params.slug);
  
  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.slug);

  return <BlogPostContent post={post} relatedPosts={relatedPosts} />;
}