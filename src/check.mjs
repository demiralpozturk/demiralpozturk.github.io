// Sanity checks for the generated pages. No dependencies. Run with: node src/check.mjs
// - every local href/src/srcset target exists in the repository
// - every in-page #anchor has a matching id
// - one <h1>, a lang attribute, and alt text on every <img>
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PAGES = ['index.html', 'tr/index.html', '404.html'];
const errors = [];

function localTarget(url) {
  const path = decodeURI(url.split('#')[0].split('?')[0]);
  if (!path) return null;
  const rel = path.replace(/^\//, '');
  return path.endsWith('/') ? join(ROOT, rel, 'index.html') : join(ROOT, rel);
}

for (const page of PAGES) {
  const html = readFileSync(join(ROOT, page), 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const urls = [
    ...[...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(/\s+/)[0])),
    ...[...html.matchAll(/url\((\/[^)]+)\)/g)].map((m) => m[1]),
  ];
  for (const url of urls) {
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    if (url.startsWith('#')) {
      if (url.length > 1 && !ids.has(url.slice(1))) errors.push(`${page}: missing anchor ${url}`);
      continue;
    }
    const target = localTarget(url);
    if (target && !existsSync(target)) errors.push(`${page}: missing file for ${url}`);
  }
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${page}: expected one <h1>, found ${h1}`);
  if (!/<html lang="[a-z]{2}"/.test(html)) errors.push(`${page}: <html> has no lang`);
  for (const img of html.match(/<img\b[^>]*>/g) || []) {
    if (!/\salt="[^"]+"/.test(img)) errors.push(`${page}: <img> without alt: ${img.slice(0, 80)}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`checked ${PAGES.length} pages: OK`);
