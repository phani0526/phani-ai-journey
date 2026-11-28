#!/usr/bin/env node
/**
 * Fails if any built HTML links to a root-relative URL that lacks the site's
 * base path (a common GitHub Pages bug). Run after `astro build`.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.env.BASE_PATH ?? '/phani-ai-journey').replace(/\/$/, '');
if (!base) process.exit(0); // custom domain at "/": nothing to check

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
})('dist');

const bad = [];
const attr = /\s(?:href|src|action)="(\/[^"]*)"/g;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const [, link] of html.matchAll(attr)) {
    if (!link.startsWith('//') && link !== base && !link.startsWith(`${base}/`)) bad.push(`${f}: ${link}`);
  }
}
if (bad.length) {
  console.error(`Links missing the base path "${base}":\n  ${bad.join('\n  ')}`);
  process.exit(1);
}
console.log(`Base-path check passed: ${files.length} HTML files, all internal links under ${base}/`);
