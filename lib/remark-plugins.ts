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
export function remarkPostImages(options: { slug: string }) {
  return (tree: Root) => {
    walk(tree, (node) => {
      if (node.type !== 'image') return;
      const image = node as Image;
      if (/^(\/|[a-z]+:)/i.test(image.url)) return;
      image.url = `/images/blog/${options.slug}/${image.url.replace(/^\.\//, '')}`;
    });
  };
}
