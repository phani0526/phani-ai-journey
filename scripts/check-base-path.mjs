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

// Every internal link must point at a page or file that was actually built.
import { existsSync } from 'node:fs';
const broken = [];
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const [, link] of html.matchAll(/\shref="(\/[^"#?]*)/g)) {
    if (link.startsWith('//') || !link.startsWith(`${base}/`)) continue;
    const rel = link.slice(base.length);
    const target = join('dist', rel.endsWith('/') ? `${rel}index.html` : rel);
    if (!existsSync(target)) broken.push(`${f}: ${link}`);
  }
}
if (broken.length) {
  console.error(`Broken internal links (${broken.length}):\n  ${broken.join('\n  ')}`);
  process.exit(1);
}
console.log('Internal link check passed: every internal link resolves to a built file.');
