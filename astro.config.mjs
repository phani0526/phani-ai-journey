// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeBaseLinks from './src/plugins/rehype-base-links.mjs';

/**
 * GitHub Pages serves this repository at https://phani0526.github.io/phani-ai-journey/.
 * BASE_PATH can override the base (set it to "/" when a custom domain is added,
 * together with SITE_URL and a public/CNAME file). See docs/ARCHITECTURE.md 9.4.
 */
const site = process.env.SITE_URL ?? 'https://phani0526.github.io';
const base = process.env.BASE_PATH ?? '/phani-ai-journey';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  integrations: [mdx(), sitemap()],
  // Maths is rendered to HTML at build time: no client-side JavaScript.
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, [rehypeBaseLinks, { base }]],
  },
});
