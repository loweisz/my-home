import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllBlogPosts, getBlogPost, getPostNeighbours } from '@/lib/posts';
import JsonLd from '@/components/jsonLd/JsonLd';
import { PERSON_ID, SITE_NAME, SITE_URL, person } from '@/lib/site';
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
    // A page's openGraph/twitter replace the layout's instead of merging, so repeat the site fields.
    openGraph: {
      title: post.title,
      description: post.abstract,
      type: 'article',
      url: post.url,
      siteName: SITE_NAME,
      locale: 'en_US',
      ...(post.isoDate ? { publishedTime: post.isoDate } : {}),
      authors: [SITE_URL],
      images: post.heroImage ? [{ url: post.heroImage }] : [],
    },
    twitter: {
      card: post.heroImage ? 'summary_large_image' : 'summary',
      creator: '@loweisz',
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
  const postUrl = `${SITE_URL}${post.url}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${postUrl}#post`,
    mainEntityOfPage: postUrl,
    url: postUrl,
    headline: post.title,
    description: post.abstract,
    ...(post.isoDate ? { datePublished: post.isoDate } : {}),
    ...(post.heroImage ? { image: `${SITE_URL}${post.heroImage}` } : {}),
    timeRequired: `PT${post.timeToRead}M`,
    ...(post.tags.length ? { keywords: post.tags.join(', ') } : {}),
    inLanguage: 'en',
    author: { '@id': PERSON_ID, name: person.name, url: person.url },
    publisher: { '@id': PERSON_ID },
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <BlogPostClient post={post} previous={previous} next={next} others={others} />
    </>
  );
}
