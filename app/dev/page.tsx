import { Metadata } from 'next';
import { getAllExperience, getBlogSlugs } from '@/lib/posts';
import AboutPageClient from './AboutPageClient';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Senior Software Engineer at Contentful in Berlin. The past and present of my journey as a software engineer.',
};

/** "Nov 2017" -> 2017 */
const yearOf = (date: string) => Number(date.match(/\d{4}/)?.[0]);

export default async function AboutPage() {
  const all = await getAllExperience();
  const jobs = all.filter((e) => e.type !== 'edu');
  const education = all.filter((e) => e.type === 'edu');
  const firstJobYear = Math.min(...jobs.map((j) => yearOf(j.startDate)));

  return (
    <AboutPageClient
      jobs={jobs}
      education={education}
      stats={{
        years: new Date().getFullYear() - firstJobYear,
        companies: new Set(jobs.map((j) => j.company)).size,
        posts: getBlogSlugs().length,
      }}
    />
  );
}
