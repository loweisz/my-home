import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import StyledComponentsRegistry from '@/lib/styled-registry';
import { ThemeContextProvider } from '@/lib/ThemeContext';
import JsonLd from '@/components/jsonLd/JsonLd';
import { SITE_NAME, SITE_URL, person } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    template: 'Lorenz Weiß · %s',
    default: 'Lorenz Weiß',
  },
  description:
    'My Personal Portfolio, Blog and collection about software development, mostly javascript, react etc.',
  keywords: ['frontend', 'javascript', 'react', 'blog', 'software Engineer'],
  authors: [{ name: 'Lorenz Weiß' }],
  metadataBase: new URL('https://www.lorenzweiss.de'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.lorenzweiss.de',
    siteName: 'Lorenz Weiß',
  },
  twitter: {
    card: 'summary',
    creator: '@loweisz',
  },
};

// Cloudflare Web Analytics site token. Not a secret: it is public in every page's HTML anyway.
// NEXT_PUBLIC_CF_BEACON_TOKEN overrides it. Skipped in `next dev`, where Cloudflare rejects
// localhost reports (CORS); a local `next build && next start` still loads it.
const CF_BEACON_TOKEN = '1edc93cd3c4e4e6081eb2dbe7d374fe6';
const cfBeaconToken =
  process.env.NODE_ENV === 'production'
    ? process.env.NEXT_PUBLIC_CF_BEACON_TOKEN || CF_BEACON_TOKEN
    : undefined;

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: 'en',
      author: { '@id': person['@id'] },
    },
    person,
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={siteJsonLd} />
        <StyledComponentsRegistry>
          <ThemeContextProvider>{children}</ThemeContextProvider>
        </StyledComponentsRegistry>
        {cfBeaconToken && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            strategy="afterInteractive"
            data-cf-beacon={JSON.stringify({ token: cfBeaconToken })}
          />
        )}
      </body>
    </html>
  );
}
