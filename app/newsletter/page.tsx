import { Metadata } from 'next';
import NewsletterPageClient from './NewsletterPageClient';

export const metadata: Metadata = {
  title: 'Newsletter',
  description: 'Subscribe to my newsletter',
};

export default function NewsletterPage() {
  return <NewsletterPageClient />;
}
