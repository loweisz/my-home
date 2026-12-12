import fs from 'node:fs';
import path from 'node:path';
import { imageSize } from 'image-size';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-bash';
import rangeParser from 'parse-numeric-range';
import type { Root, RootContent, Parent, Image, Code } from 'mdast';

function walk(node: Root | RootContent, fn: (node: RootContent, parent: Parent, index: number) => void) {
  if (!('children' in node)) return;
  node.children.forEach((child, index) => {
    fn(child, node as Parent, index);
    walk(child, fn);
  });
}

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Split Prism output into lines, closing and reopening token spans that cross a newline. */
function splitLines(html: string): string[] {
  const lines: string[] = [];
  const open: string[] = [];
  let current = '';
  const re = /(<span[^>]*>)|(<\/span>)|(\n)|([^<\n]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    if (m[1]) {
      open.push(m[1]);
      current += m[1];
    } else if (m[2]) {
      open.pop();
      current += m[2];
    } else if (m[3]) {
      lines.push(current + '</span>'.repeat(open.length));
      current = open.join('');
    } else {
      current += m[4];
    }
  }
  lines.push(current + '</span>'.repeat(open.length));
  return lines;
}

/**
 * Highlights fenced code blocks with Prism, matching the markup gatsby-remark-prismjs produced
 * (`.gatsby-highlight` wrapper, `{1,3-5}` line highlighting) so the existing styles carry over.
 */
export function remarkPrism() {
  return (tree: Root) => {
    walk(tree, (node, parent, index) => {
      if (node.type !== 'code') return;
      const code = node as Code;
      // remark splits "js{5,10}" into lang "js{5,10}" (or lang "js" + meta "{5,10}")
      const langMatch = (code.lang ?? '').match(/^([a-zA-Z\d-]*)(\{.*\})?$/);
      const lang = (langMatch?.[1] || 'text').toLowerCase();
      const rangeSpec = (langMatch?.[2] ?? code.meta ?? '').replace(/[{}]/g, '');
      const highlightLines = new Set(rangeSpec ? rangeParser(rangeSpec) : []);

      const grammar = Prism.languages[lang];
      const highlighted = grammar ? Prism.highlight(code.value, grammar, lang) : escapeHtml(code.value);
      const body = splitLines(highlighted)
        .map((line, i) =>
          highlightLines.has(i + 1) ? `<span class="gatsby-highlight-code-line">${line}\n</span>` : `${line}\n`,
        )
        .join('');

      parent.children[index] = {
        type: 'html',
        value:
          `<div class="gatsby-highlight" data-language="${lang}">` +
          `<pre class="language-${lang}"><code class="language-${lang}">${body}</code></pre></div>`,
      };
    });
  };
}

/** Rewrites relative image paths (`./foo.png`) to where the post's assets live in /public. */
/** Widths offered for post images; each must be one of Next's `deviceSizes`. */
const POST_IMAGE_WIDTHS = [640, 1080, 1920];
/** Matches the post column: full width on small screens, at most 970px. */
const POST_IMAGE_SIZES = '(max-width: 1000px) 100vw, 970px';

function optimizedUrl(src: string, width: number) {
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}

/**
 * Post images: resolve `./x.png` to /images/blog/<slug>/x.png, then render them as optimized,
 * lazy-loaded images with their real dimensions (no layout shift). A GIF with an .mp4 of the same
 * name next to it becomes a looping, muted video, which is far smaller.
 */
export function remarkPostImages(options: { slug: string }) {
  return (tree: Root) => {
    walk(tree, (node, parent, index) => {
      if (node.type !== 'image') return;
      const image = node as Image;
      if (/^[a-z]+:/i.test(image.url)) return;
      const src = image.url.startsWith('/')
        ? image.url
        : `/images/blog/${options.slug}/${image.url.replace(/^\.\//, '')}`;
      const file = path.join(process.cwd(), 'public', decodeURIComponent(src));
      if (!fs.existsSync(file)) {
        image.url = src;
        return;
      }
      const { width, height } = imageSize(fs.readFileSync(file));
      const alt = escapeHtml(image.alt || '').replace(/"/g, '&quot;');
      const size = width && height ? ` width="${width}" height="${height}"` : '';

      const video = file.replace(/\.gif$/i, '.mp4');
      if (video !== file && fs.existsSync(video)) {
        const videoSrc = src.replace(/\.gif$/i, '.mp4');
        parent.children[index] = {
          type: 'html',
          value:
            `<video class="post-media" autoplay loop muted playsinline preload="metadata"${size}` +
            ` aria-label="${alt}"><source src="${videoSrc}" type="video/mp4" />` +
            `<img src="${src}" alt="${alt}"${size} loading="lazy" /></video>`,
        };
        return;
      }

      // Animated GIFs and SVGs gain nothing from the image service; serve them as they are.
      if (/\.(gif|svg)$/i.test(src) || !width) {
        parent.children[index] = {
          type: 'html',
          value: `<img class="post-media" src="${src}" alt="${alt}"${size} loading="lazy" decoding="async" />`,
        };
        return;
      }

      // The image service never upscales, so stop at the first width that covers the original.
      const widths = POST_IMAGE_WIDTHS.filter((w) => w < width);
      const srcSet = [
        ...widths.map((w) => `${optimizedUrl(src, w)} ${w}w`),
        `${optimizedUrl(src, POST_IMAGE_WIDTHS.find((w) => w >= width) ?? 3840)} ${width}w`,
      ].join(', ');
      const fallback = optimizedUrl(src, widths.includes(1080) ? 1080 : (POST_IMAGE_WIDTHS.find((w) => w >= width) ?? 3840));
      parent.children[index] = {
        type: 'html',
        value:
          `<img class="post-media" src="${fallback}" srcset="${srcSet}" sizes="${POST_IMAGE_SIZES}"` +
          ` alt="${alt}"${size} loading="lazy" decoding="async" />`,
      };
    });
  };
}
