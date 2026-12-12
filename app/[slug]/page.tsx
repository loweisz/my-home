import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllBlogPosts, getBlogPost, getPostNeighbours } from '@/lib/posts';
import BlogPostClient from './BlogPostClient';

interface Props {
  params: Promise<{ slug: string }>;
}

// Only real post slugs; anything else falls through to a 404 instead of being caught here.
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug.replace(/^\//, '') }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.abstract,
    alternates: { canonical: post.url },
    openGraph: {
      title: post.title,
      description: post.abstract,
      type: 'article',
      images: post.heroImage ? [{ url: post.heroImage }] : [],
    },
    twitter: {
      card: post.heroImage ? 'summary_large_image' : 'summary',
      title: post.title,
      description: post.abstract,
      images: post.heroImage ? [post.heroImage] : [],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();
  const { previous, next, others } = await getPostNeighbours(slug);
  return <BlogPostClient post={post} previous={previous} next={next} others={others} />;
}
