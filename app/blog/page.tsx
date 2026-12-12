import { Metadata } from 'next';
import { getAllBlogPosts } from '@/lib/posts';
import BlogPageClient from './BlogPageClient';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'My personal blog to write down my thoughts, ideas and explanations mostly about working as a software developer',
};

export default async function BlogPage() {
  const posts = await getAllBlogPosts();
  return <BlogPageClient posts={posts} />;
}
