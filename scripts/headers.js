import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';

const dir = new URL('../.output/public/', import.meta.url);
const pages = (await readdir(dir)).filter((name) => name.endsWith('.html'));
const hashes = new Set();

for (const page of pages) {
  const html = await readFile(new URL(page, dir), 'utf8');
  for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!code || attrs.includes('application/json')) continue;
    hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
  }
}

const file = new URL('_headers', dir);
const headers = await readFile(file, 'utf8');
await writeFile(file, headers.replace("script-src 'self'", ["script-src 'self'", ...hashes].join(' ')));
