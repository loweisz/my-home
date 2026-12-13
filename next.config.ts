import type { NextConfig } from "next";
import fs from "fs";
import path from "path";

// Posts live at their Gatsby URLs (/<slug>); /blog/<slug> redirects there.
const blogSlugs = fs
  .readdirSync(path.join(__dirname, "content/blog"))
  .filter((slug) => fs.existsSync(path.join(__dirname, "content/blog", slug, "index.md")));

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true,
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    return [
      ...blogSlugs.map((slug) => ({
        source: `/blog/${slug}`,
        destination: `/${slug}`,
        permanent: true,
      })),
      // The projects page was always empty; temporary, so it can come back later.
      { source: '/projects', destination: '/dev', permanent: false },
      // The newsletter was dropped; send old links to the blog.
      { source: '/newsletter', destination: '/blog', permanent: true },
    ];
  },
};

export default nextConfig;
