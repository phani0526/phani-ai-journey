/**
 * Lets content authors write site-root links ("/concepts/transformer/") in
 * Markdown, and prefixes them with the site's base path at build time, so the
 * same content works under GitHub Pages' /<repo>/ path and a custom domain.
 */
import { visit } from 'unist-util-visit';

export default function rehypeBaseLinks({ base = '/' } = {}) {
  const prefix = base.replace(/\/$/, '');
  return (tree) => {
    if (!prefix) return;
    visit(tree, 'element', (node) => {
      for (const attr of ['href', 'src']) {
        const v = node.properties?.[attr];
        if (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') && !v.startsWith(prefix + '/')) {
          node.properties[attr] = prefix + v;
        }
      }
    });
  };
}
