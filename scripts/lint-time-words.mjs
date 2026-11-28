#!/usr/bin/env node
/**
 * Durability lint (ARCHITECTURE.md 13.4): flags "floating" time words that
 * go stale, such as "currently", "recently", "today's" or "state of the art",
 * in content outside a dated <Callout type="asof"> block. Warns by default;
 * pass --strict to fail (used for published content once it exists).
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const WORDS = /\b(currently|nowadays|recently|these days|at present|today'?s?|the latest|state[- ]of[- ]the[- ]art|cutting[- ]edge|modern(?= (?:ai|llms?|models?|systems?|applications?)))\b/gi;
const strict = process.argv.includes('--strict');
const files = [];
(function walk(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(md|mdx|ya?ml)$/.test(p)) files.push(p);
  }
})('src/content');

const hits = [];
for (const f of files) {
  const text = readFileSync(f, 'utf8').replace(/<Callout[^>]*type="asof"[\s\S]*?<\/Callout>/g, '');
  text.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(WORDS)) hits.push(`${f}:${i + 1}: "${m[0]}" (date it with <Callout type="asof" date="YYYY-MM">, or rephrase)`);
  });
}
if (hits.length) {
  console[strict ? 'error' : 'warn'](`Floating time words (${hits.length}):\n  ${hits.join('\n  ')}`);
  if (strict) process.exit(1);
} else console.log(`Time-word lint passed: ${files.length} content files.`);
