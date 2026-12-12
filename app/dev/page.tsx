import { Metadata } from 'next';
import { getAllExperience } from '@/lib/posts';
import DevPageClient from './DevPageClient';

export const metadata: Metadata = {
  title: 'Career',
  description: 'This is the past and present of my journey as a Software engineer',
};

export default async function DevPage() {
  const experience = await getAllExperience();
  return <DevPageClient experience={experience} />;
}
