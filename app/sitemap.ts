import fs from 'node:fs';
import path from 'node:path';
import type { MetadataRoute } from 'next';

const SITE_URL = 'https://www.lorenzweiss.de';
const STATIC_ROUTES = ['/', '/blog', '/dev', '/landing', '/projects', '/newsletter'];

function getBlogSlugs(): string[] {
  const dir = path.join(process.cwd(), 'content', 'blog');
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: route === '/' ? SITE_URL : `${SITE_URL}${route}`,
  }));
  const postEntries = getBlogSlugs().map((slug) => ({
    url: `${SITE_URL}/${slug}`,
  }));
  return [...staticEntries, ...postEntries];
}
