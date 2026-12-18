import test from 'node:test';
import assert from 'node:assert/strict';
import { uniquePublishedPosts } from '../scripts/sitemap-posts.mjs';

test('deduplicates slugs, sorts and retains newest valid timestamp', () => {
  const posts = uniquePublishedPosts([{slug:'z',_updatedAt:'invalid'},{slug:'a',_updatedAt:'2026-01-01'},{slug:'z',_updatedAt:'2026-02-01'},{slug:'z',_updatedAt:'2026-01-01'},{slug:'a',_updatedAt:'invalid'}]);
  assert.deepEqual(posts.map(p => p.slug), ['a','z']);
  assert.equal(posts[1]._updatedAt,'2026-02-01');
  assert.equal(posts[0]._updatedAt,'2026-01-01');
});
test('rejects malformed and dot-segment slugs', () => {
  assert.deepEqual(uniquePublishedPosts([null,{}, {slug:'.'}, {slug:'..'}, {slug:'bad/path'}, {slug:'bad?query'}, {slug:'valid'}]), [{slug:'valid'}]);
  assert.deepEqual(uniquePublishedPosts([]), []);
});
