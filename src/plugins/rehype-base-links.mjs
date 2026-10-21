/**
 * rehype-base-links
 * Lets Markdown authors write root-relative links ("/datasets/", "/downloads/x.xlsx")
 * and prefixes them with the site's base path at build time.
 * External links get target="_blank" and rel="noopener".
 */
import { visit } from 'unist-util-visit';

export default function rehypeBaseLinks({ base = '' } = {}) {
  const prefix = base.replace(/\/$/, '');
  const fix = (url) =>
    typeof url === 'string' && url.startsWith('/') && !url.startsWith('//') && prefix && !url.startsWith(prefix + '/')
      ? prefix + url
      : url;
  return (tree) => {
    visit(tree, 'element', (node) => {
      const p = node.properties ?? {};
      if (node.tagName === 'a' && p.href) {
        p.href = fix(p.href);
        if (/^https?:\/\//.test(p.href)) {
          p.target = '_blank';
          p.rel = ['noopener', 'noreferrer'];
        }
      }
      if ((node.tagName === 'img' || node.tagName === 'iframe') && p.src) p.src = fix(p.src);
    });
  };
}
