import { Metadata } from 'next';
import { getAllExperience, getBlogList } from '@/lib/posts';
import LandingPageClient from './LandingPageClient';

export const metadata: Metadata = {
  title: 'Hello',
  description:
    "Hey there, I'm Lorenz: a software engineer in Berlin who builds things for the web and sometimes writes about it.",
};

export default async function LandingPage() {
  const [jobs, posts] = await Promise.all([getAllExperience(), getBlogList()]);
  const current = jobs.find((j) => j.type !== 'edu' && !j.endDate) ?? jobs.find((j) => j.type !== 'edu');
  const popular = posts.find((p) => p.featured) ?? posts[0];

  return (
    <LandingPageClient
      job={current ? { title: current.title, company: current.company, location: current.location } : null}
      popular={popular ? { title: popular.title, url: popular.url } : null}
    />
  );
}
