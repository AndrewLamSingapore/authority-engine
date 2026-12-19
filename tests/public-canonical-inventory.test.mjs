import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const publicDir = new URL('../public/', import.meta.url);
const read = file => readFileSync(new URL(file, publicDir), 'utf8');
const origin = 'https://authority-engine-app.vercel.app';

test('every standalone public document has one self-canonical URL and is indexable', () => {
  const sitemap = read('sitemap.xml');
  const docs = readdirSync(publicDir).filter(file => file.endsWith('.html'));
  for (const file of docs) {
    const html = read(file);
    const tags = html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi) ?? [];
    if (file === '404.html') {
      assert.match(html, /<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i);
      assert.ok(!sitemap.includes(`<loc>${origin}/${file}</loc>`));
      continue;
    }
    assert.equal(tags.length, 1, `${file}: expected exactly one canonical link`);
    const href = tags[0].match(/\bhref=["']([^"']+)["']/i)?.[1];
    assert.equal(href, `${origin}/${file}`, `${file}: wrong canonical URL`);
    assert.doesNotMatch(html, /<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i, file);
    assert.ok(sitemap.includes(`<loc>${origin}/${file}</loc>`), `${file}: not in public sitemap`);
  }
});
