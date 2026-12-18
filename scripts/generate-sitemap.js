import fs from 'node:fs/promises';
import path from 'node:path';
import { fetchPublishedContent, publishedPostFilter, validInsightSlug } from '../src/lib/insights.js';

const baseUrl = 'https://authority-engine-app.vercel.app';
const staticPages = ['', '/about', '/evidence', '/frameworks', '/cinematic', '/portal', '/orqevia', '/orqevia/agents', '/velyqua', '/living-worlds', '/sky-tablet', '/insights', '/maxwell-excel', '/demo', '/contact', '/professional-brief.html', '/maxwell-capability.html', '/operations-evidence-method.html', '/industrial-ai-validation.html', '/velyqua-pilot-protocol.html', '/reference-and-outcome-policy.html', '/trust-fabric.html', '/ai-web3-briefing.html', '/public-browser-evidence.html', '/ecosystem-architecture.html', '/maxwell-receipt.html', '/velyqua-receipt.html', '/portal-receipt.html', '/genesis-receipt.html', '/living-worlds-receipt.html', '/verification-centre.html', '/zh-CN.html', '/gateway.html', '/gateway-zh.html', '/evidence-boundary-lab.html', '/independence-lab.html', '/watch-beyond-boundaries.html'];
const escapeXml = (value) => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character]);

let posts = [];
try {
  const result = await fetchPublishedContent(`*[${publishedPostFilter} && defined(slug.current)]{"slug":slug.current,_updatedAt}`, {}, { useCdn: false });
  if (!Array.isArray(result)) throw new Error('Invalid article list');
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
  posts = [...unique.values()].sort((a, b) => a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0);
} catch (error) {
  console.warn(`Sitemap content service unavailable (${error.message}); generating all public static routes.`);
}

const staticUrls = staticPages.map((page) => `  <url><loc>${baseUrl}${page || '/'}</loc><changefreq>weekly</changefreq><priority>${page ? '0.8' : '1.0'}</priority></url>`);
const dynamicUrls = posts.map((post) => {
  const date = post._updatedAt ? new Date(post._updatedAt) : null;
  const lastmod = date && !Number.isNaN(date.getTime()) ? `<lastmod>${date.toISOString()}</lastmod>` : '';
  return `  <url><loc>${escapeXml(`${baseUrl}/insights/${encodeURIComponent(post.slug)}`)}</loc>${lastmod}<changefreq>monthly</changefreq><priority>0.7</priority></url>`;
});
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...staticUrls, ...dynamicUrls].join('\n')}\n</urlset>\n`;
await fs.mkdir(path.resolve('public'), { recursive: true });
await fs.writeFile(path.resolve('public/sitemap.xml'), xml);
console.log(`Sitemap generated: ${staticPages.length} public routes, ${posts.length} published articles.`);
