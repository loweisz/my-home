import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';
import Prism from 'prismjs';
import type { Root, RootContent, Parent, Heading, InlineCode } from 'mdast';
import { remarkPostImages, remarkPrism } from './remark-plugins';

const blogDirectory = path.join(process.cwd(), 'content/blog');
const experienceDirectory = path.join(process.cwd(), 'content/experience');

export interface BlogPost {
  /** Post path without the /blog prefix ("/race_conditions_explained"). */
  slug: string;
  /** Where the post is served: the Gatsby URL ("/race_conditions_explained"). */
  url: string;
  title: string;
  /** Display date as written in the front matter ("Oct 23rd, 2020"). */
  date: string;
  /** The same date as ISO 8601 ("2020-10-23"), for metadata; undefined if it can't be parsed. */
  isoDate?: string;
  abstract: string;
  heroImage?: string;
  index: number;
  html: string;
  timeToRead: number;
  /** Topics from the front matter ("React", "Career"); empty if none. */
  tags: string[];
  /** `featured: true` in the front matter: shown as the big card on /blog. */
  featured: boolean;
}

export interface ExperiencePost {
  title: string;
  company: string;
  website: string;
  location: string;
  startDate: string;
  endDate: string | null;
  techStack: string[];
  index: number;
  type: string;
  html: string;
}

function estimateReadTime(content: string): number {
  const words = content.split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function walk(node: Root | RootContent, fn: (node: RootContent, parent: Parent, index: number) => void) {
  if (!('children' in node)) return;
  node.children.forEach((child, index) => {
    fn(child, node as Parent, index);
    walk(child, fn);
  });
}

function textOf(node: RootContent | Root): string {
  if ('value' in node && typeof node.value === 'string') return node.value;
  if ('children' in node) return node.children.map((c) => textOf(c as RootContent)).join('');
  return '';
}

const ANCHOR_ICON =
  '<svg aria-hidden="true" height="20" fill="currentColor" version="1.1" viewBox="0 0 16 16" width="20"><path fill-rule="evenodd" d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"></path></svg>';

/** gatsby-remark-autolink-headers equivalent: ids + trailing anchor link on h1/h2 (github-slugger style ids). */
function remarkAutolinkHeadings() {
  return (tree: Root) => {
    const seen = new Map<string, number>();
    walk(tree, (node) => {
      if (node.type !== 'heading') return;
      const heading = node as Heading;
      if (heading.depth > 2) return;
      let id = textOf(heading)
        .toLowerCase()
        .trim()
        .replace(/[^\p{L}\p{N}\s_-]/gu, '')
        .replace(/\s/g, '-');
      const count = seen.get(id) ?? 0;
      seen.set(id, count + 1);
      if (count) id = `${id}-${count}`;
      heading.data = { ...heading.data, hProperties: { id, style: 'position:relative;' } };
      heading.children.push({
        type: 'html',
        value: `<a href="#${id}" aria-label="${id} permalink" class="anchor after">${ANCHOR_ICON}</a>`,
      });
    });
  };
}

/** gatsby-remark-prismjs inlineCodeMarker '÷': `js÷const a = 1` highlights inline code as js. */
function remarkInlineCodeMarker(marker = '÷') {
  return (tree: Root) => {
    walk(tree, (node, parent, index) => {
      if (node.type !== 'inlineCode') return;
      const code = node as InlineCode;
      const pos = code.value.indexOf(marker);
      if (pos <= 0) return;
      const lang = code.value.slice(0, pos).toLowerCase();
      const value = code.value.slice(pos + marker.length);
      const grammar = Prism.languages[lang];
      const html = grammar
        ? Prism.highlight(value, grammar, lang)
        : value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      parent.children[index] = { type: 'html', value: `<code class="language-${lang}">${html}</code>` };
    });
  };
}

async function markdownToHtml(content: string, postSlug?: string): Promise<string> {
  const processor = remark().use(remarkGfm);
  if (postSlug) processor.use(remarkPostImages, { slug: postSlug }).use(remarkAutolinkHeadings);
  const result = await processor
    .use(remarkInlineCodeMarker)
    .use(remarkPrism)
    .use(remarkHtml, { sanitize: false })
    .process(content);
  return result.toString();
}

export function getBlogSlugs(): string[] {
  return fs
    .readdirSync(blogDirectory)
    .filter((slug) => fs.existsSync(path.join(blogDirectory, slug, 'index.md')));
}

/** "October 28th, 2019" / "Oct 23rd, 2020" -> "2019-10-28" / "2020-10-23". */
function toIsoDate(date: string): string | undefined {
  const parsed = new Date(`${date.replace(/(\d+)(st|nd|rd|th)/, '$1')} UTC`);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString().slice(0, 10);
}

async function readBlogPost(slug: string): Promise<BlogPost> {
  const fileContents = fs.readFileSync(path.join(blogDirectory, slug, 'index.md'), 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug: `/${slug}`,
    url: `/${slug}`,
    title: data.title || '',
    date: data.date || '',
    isoDate: data.date ? toIsoDate(data.date) : undefined,
    abstract: data.abstract || '',
    heroImage: data.heroImage ? `/images/blog/${slug}/${data.heroImage}` : undefined,
    index: data.index || 0,
    html: await markdownToHtml(content, slug),
    timeToRead: estimateReadTime(content),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featured: data.featured === true,
  };
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const posts = await Promise.all(getBlogSlugs().map(readBlogPost));
  return posts.sort((a, b) => b.index - a.index);
}

/** A post without its body: what the blog list needs. */
export type BlogListItem = Omit<BlogPost, 'html'>;

/** All posts for the /blog list, without their HTML so the page stays small. */
export async function getBlogList(): Promise<BlogListItem[]> {
  const posts = await getAllBlogPosts();
  return posts.map((post) => {
    const item: Partial<BlogPost> = { ...post };
    delete item.html;
    return item as BlogListItem;
  });
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  if (!getBlogSlugs().includes(slug)) return null;
  return readBlogPost(slug);
}

export type PostSummary = Pick<BlogPost, 'slug' | 'url' | 'title' | 'abstract' | 'heroImage'>;

const summarize = ({ slug, url, title, abstract, heroImage }: BlogPost): PostSummary => ({
  slug,
  url,
  title,
  abstract,
  ...(heroImage ? { heroImage } : {}),
});

/**
 * Neighbours in the same order as the blog list (index desc, newest first), as gatsby-node did:
 * `previous` is the older post, `next` the newer one. `others` feeds ContinueReading.
 */
export async function getPostNeighbours(slug: string) {
  const posts = await getAllBlogPosts();
  const i = posts.findIndex((p) => p.slug === `/${slug}`);
  return {
    previous: i >= 0 && i < posts.length - 1 ? summarize(posts[i + 1]) : null,
    next: i > 0 ? summarize(posts[i - 1]) : null,
    others: posts.filter((_, j) => j !== i).map(summarize),
  };
}

export async function getAllExperience(): Promise<ExperiencePost[]> {
  const files = fs.readdirSync(experienceDirectory);

  const posts = await Promise.all(
    files.map(async (file) => {
      const fullPath = path.join(experienceDirectory, file);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      const html = await markdownToHtml(content);

      return {
        title: data.title || '',
        company: data.company || '',
        website: data.website || '',
        location: data.location || '',
        startDate: data.startDate || '',
        endDate: data.endDate || null,
        techStack: data.techStack || [],
        index: data.index ?? 0,
        type: data.type || '',
        html,
      } as ExperiencePost;
    }),
  );

  // index 0 is the most recent position, as in the Gatsby site
  return posts.sort((a, b) => a.index - b.index);
}
