import { Metadata } from 'next';
import ProjectsPageClient from './ProjectsPageClient';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'My personal projects, I created or I have worked on',
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
