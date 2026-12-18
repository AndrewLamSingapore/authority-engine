import { validInsightSlug } from '../src/lib/insights.js';

export function uniquePublishedPosts(result) {
  const unique = new Map();
  for (const post of result) {
    if (!post || !validInsightSlug(post.slug) || post.slug === '.' || post.slug === '..') continue;
    const previous = unique.get(post.slug);
    const updated = Date.parse(post._updatedAt);
    const previousUpdated = Date.parse(previous?._updatedAt);
    if (!previous || (Number.isFinite(updated) && (!Number.isFinite(previousUpdated) || updated > previousUpdated))) {
      unique.set(post.slug, post);
    }
  }
  return [...unique.values()].sort((a, b) => a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0);
}
