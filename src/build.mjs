// Builds the static site: index.html (English), tr/index.html (Turkish) and 404.html.
// No dependencies. Run with: node src/build.mjs
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { lang, page } from './lib.mjs';
import { headMeta, notFound } from './meta.mjs';
import sections from './sections/index.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Concatenate src/css/*.css in file-name order and strip comments/whitespace. */
function loadCss() {
  const dir = join(ROOT, 'src', 'css');
  const css = readdirSync(dir)
    .filter((f) => f.endsWith('.css'))
    .sort()
    .map((f) => readFileSync(join(dir, f), 'utf8'))
    .join('\n');
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

function write(rel, content) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content.replace(/\n{3,}/g, '\n\n'));
  console.log(`wrote ${rel} (${(Buffer.byteLength(content) / 1024).toFixed(1)} KB)`);
}

const css = loadCss();

for (const code of ['en', 'tr']) {
  const L = lang(code);
  const body = sections.map((render) => render(L)).join('\n');
  write(code === 'en' ? 'index.html' : 'tr/index.html', page({ L, css, body, ...headMeta(L) }));
}

write('404.html', notFound(css));
