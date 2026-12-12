# lorenzweiss.de

Personal homepage, portfolio and blog of Lorenz Weiß: [lorenzweiss.de](https://www.lorenzweiss.de/)

Built with [Next.js](https://nextjs.org/) (App Router), React and styled-components, hosted on Netlify.

## Develop

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Content

- Blog posts: `content/blog/<slug>/index.md`, served at `/<slug>` (the old Gatsby URLs). Images go in `public/images/blog/<slug>/`.
- CV entries on the About page: `content/experience/*.md`, sorted by `index` (0 = current).

## Deploy

Pushes to `master` deploy to production on Netlify; pull requests get a deploy preview. Build settings live in `netlify.toml`.

Cloudflare Web Analytics loads in production builds only. Its site token is set in `app/layout.tsx`; the `NEXT_PUBLIC_CF_BEACON_TOKEN` environment variable overrides it.
