import fs from 'node:fs/promises';
import path from 'node:path';
import { products } from '../src/v2/data/content.js';

// Social crawlers and visitors without JavaScript receive the same route identity.
const origin = 'https://authority-engine-app.vercel.app';
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
function meta(html, attribute, key, content) {
  const tag = `<meta ${attribute}="${key}" content="${escape(content)}">`;
  const match = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}=["']${key}["'])[^>]*>`, 'gi');
  return match.test(html) ? html.replace(match, () => tag) : html.replace('</head>', `${tag}</head>`);
}
const latest = JSON.parse(await fs.readFile('src/data/latest-engineering.json', 'utf8'));
function renderLatestEngineering(locale, id = 'latest-engineering', results = latest.results) {
  const headingId = id + '-title';
  return '<section id="' + id + '" aria-labelledby="' + headingId + '"><p><time datetime="' + escape(latest.date) + '">' + escape(latest.dateLabel[locale]) + '</time></p><h2 id="' + headingId + '">' + escape(latest.title[locale]) + '</h2>' + results.map(result => '<article><h3>' + escape(result.title[locale]) + '</h3><p>' + escape(result.description[locale]) + '</p><p>' + escape(result.limitation[locale]) + '</p><p><a href="' + escape(result.url) + '">' + escape(result.linkLabel[locale]) + '</a></p></article>').join('') + '</section>';
}
const publicBrowserResult = latest.results.filter(result => result.id === 'authority-engine-public-browser');
if (publicBrowserResult.length !== 1) throw new Error('Expected exactly one current public browser observation');
const syncStatic = process.argv.includes('--sync-static-engineering');
for (const [file, sections] of [
  ['public/zh-CN.html', [['zh', 'latest-engineering']]],
  ['public/ecosystem-architecture.html', [['en', 'latest-engineering'], ['zh', 'latest-engineering-zh']]],
  ['public/public-browser-evidence.html', [['en', 'latest-engineering', publicBrowserResult]]],
]) {
  const source = await fs.readFile(file, 'utf8');
  let generated = source;
  for (const [locale, id, results] of sections) {
    const start = '<!-- ' + id + ':start -->';
    const end = '<!-- ' + id + ':end -->';
    const marker = new RegExp(start + '[\\s\\S]*?' + end, 'g');
    if ([...generated.matchAll(marker)].length !== 1) throw new Error('Expected exactly one generated section: ' + file + ' ' + id);
    generated = generated.replace(marker, () => start + renderLatestEngineering(locale, id, results) + end);
  }
  if (syncStatic) await fs.writeFile(file, generated);
  else if (source !== generated) throw new Error('Stale engineering publication: ' + file + '; run node scripts/generate-public-pages.mjs --sync-static-engineering');
}
if (syncStatic) {
  console.log('Updated static engineering publications from the canonical JSON.');
  process.exit(0);
}
const latestHtml = renderLatestEngineering('en');
const pages = JSON.parse(await fs.readFile('src/data/public-pages.json', 'utf8'));
const template = await fs.readFile('dist/index.html', 'utf8');
// Reuse the published professional brief rather than maintain a second biography.
const brief = await fs.readFile('public/professional-brief.html', 'utf8');
const sections = ['proof', 'skills', 'projects'].map(id => {
  const match = brief.match(new RegExp('<section aria-labelledby="' + id + '">[\\s\\S]*?</section>'));
  if (!match) throw new Error('Missing professional brief section: ' + id);
  return match[0];
});
const publicationLink = '<p><a href="/orqevia-publication-20261219.html">ORQEVIA — historical publication · 19 December 2026</a></p>';
// The public vision is an editorial summary, shared with the interactive page, not a second charter.
const visionCopy = JSON.parse(await fs.readFile('src/data/orqevia-vision.json', 'utf8'));
const vision = visionCopy.en;
const visionLink = '<p><a href="/orqevia#greater-vision">' + escape(vision.entryLink) + '</a></p>';
const visionFallback = '<section id="greater-vision"><h2>' + escape(vision.heading) + '</h2><p><strong>' + escape(vision.lead) + '</strong></p><p>' + escape(vision.description) + '</p><p>' + escape(vision.direction) + '</p><div id="effective-intelligence"><p><strong>' + escape(vision.efficiencyPrinciple) + '</strong></p><p>' + escape(vision.efficiencyExample) + '</p><p>' + escape(vision.efficiencyConclusion) + '</p><p><a href="' + escape(visionCopy.efficiencyEvidenceUrl) + '">' + escape(vision.efficiencyEvidenceLink) + '</a></p></div><h3>' + escape(vision.charterHeading) + '</h3><p>' + escape(vision.charterIntro) + '</p><ul>' + vision.principles.map(principle => '<li><strong>' + escape(principle.title) + '</strong> — ' + escape(principle.description) + '</li>').join('') + '</ul><p><a href="' + escape(visionCopy.charterUrl) + '">' + escape(vision.charterLink) + '</a></p><p>' + escape(vision.boundary) + '</p></section>';
const repositoryProfiles = JSON.parse(await fs.readFile('src/data/repository-profiles.json', 'utf8'));
const repositoryFallback = '<section id="repositories"><h2>Public repository directory</h2><ul>' + repositoryProfiles.map(profile => '<li><a href="' + escape(profile.repository) + '">' + escape(profile.name) + '</a> — ' + escape(profile.kind) + '</li>').join('') + '</ul></section>';
const ecosystemFallback = '<section id="builds"><h2>Ecosystem</h2><p>Explore independent projects and prototypes; public availability does not establish product qualification or integration.</p><ul>' + products.map(project => '<li><a href="' + escape(project.to) + '">' + escape(project.name) + '</a></li>').join('') + '</ul><p><a href="#repositories">View all ' + repositoryProfiles.length + ' repositories</a> · <a href="/ecosystem-architecture.html">Product qualification and connections</a></p></section>';
const fallbackEvidence = new Map([
  ['/', '<p>My ambition extends beyond artificial intelligence as a technology, towards intelligence as a force for human progress.</p>' + ecosystemFallback + latestHtml + visionLink + sections.join('') + repositoryFallback],
  ['/capstone', '<p>My individual contribution: HTTP security headers, persistent accessibility preferences, keyboard focus, screen-reader support and Get Help.</p><p><a href="https://app-silvercare-6u6bnx.azurewebsites.net">Open the team application</a> · <a href="https://github.com/AndrewLamSingapore/authority-engine/blob/main/docs/SILVERCARE-CAPSTONE.md">Delivery record and team source</a></p><p>23/23 tests reported passing; public endpoint observed on 18 December 2026. Current revision and accessibility effectiveness remain unverified. Use test data only.</p>'],
  ['/insights', publicationLink],
  ['/orqevia', '<section id="project-identity"><h2>ORQEVIA project identity</h2><p>ORQEVIA (奥启维亚) is Andrew Lam’s Human Capability Accelerator project, focused on accountable execution, durable memory and verifiable results. This identity refers to the software documented in the official repository, not other similarly named products.</p><p><a href="https://github.com/AndrewLamSingapore/orqevia">Official source and technical documentation</a> · <a href="/about">About Andrew Lam</a> · <a href="https://orcid.org/0009-0007-8611-3004">Author ORCID</a> · <a href="https://huggingface.co/Orqevia-1">Developer community</a></p><p><a href="https://github.com/AndrewLamSingapore/orqevia/releases">Release directory</a> · <a href="https://github.com/AndrewLamSingapore/orqevia/actions/runs/52415476117">Portable laboratory qualification evidence</a>. <a href="https://huggingface.co/spaces/Andrew3657/ORQEVIA-Lab">Interactive browser laboratory</a> · <a href="https://github.com/AndrewLamSingapore/orqevia/releases/tag/portable-v0.2.0">Portable Python prerelease v0.2.0</a> · <a href="https://github.com/AndrewLamSingapore/orqevia/releases/download/portable-v0.2.0/orqevia-quickstart.zip">Quickstart ZIP</a>. Bounded offline batch planning requires Python 3.12+; evidence is unsigned and PARTIAL. Independent acceptance pending. The browser demonstration is a separate JavaScript implementation, not the qualified Python runtime.</p></section>' + visionFallback],
  ['/velyqua', '<section id="velyqua-project-identity"><h2>VELYQUA · 维澜 — freshwater aquarium care and research</h2><p>Andrew Lam develops VELYQUA as a manual-first aquarium records and explainable decision-support software prototype. Water tests, observations and care history are supported; physical sensor validation, camera-based behaviour analysis, automated intervention and commercial outcomes remain unqualified.</p><p><a href="https://velyqua-website.vercel.app/">Product introduction</a> · <a href="https://velyqua-website.vercel.app/zh-CN">中文产品介绍</a> · <a href="https://velyqua.vercel.app/">Working aquarium application</a> · <a href="https://github.com/AndrewLamSingapore/velyqua">Application source</a> · <a href="https://github.com/AndrewLamSingapore/velyqua-website">Product website source</a></p></section>'],
  ['/about', sections[1] + '<p id="repositories"><a href="/#repositories">All repository profiles</a></p>'],
  ['/evidence', sections[0]],
]);
for (const [route, page] of Object.entries(pages)) {
  const title = `${page.title} | Andrew Lam`;
  const url = `${origin}${route}`;
  let html = template.replace(/<title>[^<]*<\/title>/i, () => `<title>${escape(title)}</title>`);
  // Language alternates are equivalent only for the portfolio entry, not other routes.
  if (route !== '/') html = html.replace(/<link\b[^>]*\brel=["']alternate["'][^>]*\bhreflang=["'](?:en|zh-CN)["'][^>]*>\s*/gi, '');
  for (const [attribute, key, value] of [
    ['name', 'title', title], ['name', 'description', page.description],
    ['name', 'robots', page.noindex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large'],
    ['property', 'og:title', title], ['property', 'og:description', page.description], ['property', 'og:url', url],
    ['name', 'twitter:title', title], ['name', 'twitter:description', page.description],
  ]) html = meta(html, attribute, key, value);
  html = html.replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi, () => `<link rel="canonical" href="${url}">`);
  html = html.replace(/<div id="root"><\/div>/, () => `<div id="root"><main style="max-width:70rem;margin:4rem auto;padding:2rem;font:1.125rem/1.6 system-ui"><p>Andrew Lam · Singapore</p><h1>${escape(page.title)}</h1><p>${escape(page.description)}</p>${fallbackEvidence.get(route) ?? ''}<nav aria-label="Explore the portfolio"><a href="/professional-brief.html">Professional brief</a> · <a href="/about">Experience and credentials</a> · <a href="/evidence">Operating evidence</a> · <a href="/#builds">Ecosystem</a> · <a href="/#repositories">All repositories</a> · <a href="/capstone">Capstone</a> · <a href="/insights">Insights</a> · <a href="/contact">Contact Andrew</a></nav></main></div>`);
  // Describe the current page without duplicating the canonical Person identity.
  let schemaInjected = false;
  html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (tag, json) => {
    const schema = JSON.parse(json);
    if (!Array.isArray(schema['@graph'])) throw new Error('Missing canonical identity graph');
    const person = origin + '/#andrew-lam';
    const website = origin + '/#website';
    const node = {
      '@type': route === '/' || route === '/about' ? 'ProfilePage' : 'WebPage',
      '@id': url + '#webpage',
      url,
      name: title,
      description: page.description,
      isPartOf: { '@id': website },
      ...(route === '/' || route === '/about' ? { mainEntity: { '@id': person } } : {}),
    };
    if (schema['@graph'].some(entry => entry['@id'] === node['@id'])) throw new Error('Duplicate page identity: ' + url);
    if (route === '/orqevia') {
      const projectId = url + '#software';
      if (schema['@graph'].some(entry => entry['@id'] === projectId)) throw new Error('Duplicate ORQEVIA identity');
      schema['@graph'].push({
        '@type': 'SoftwareSourceCode',
        '@id': projectId,
        name: 'ORQEVIA',
        alternateName: '奥启维亚',
        url,
        description: page.description,
        codeRepository: 'https://github.com/AndrewLamSingapore/orqevia',
        programmingLanguage: 'Python',
        author: { '@id': person },
      });
      node.mainEntity = { '@id': projectId };
    }
    if (route === '/velyqua') {
      const projectId = 'https://velyqua.vercel.app/#software';
      if (schema['@graph'].some(entry => entry['@id'] === projectId)) throw new Error('Duplicate VELYQUA identity');
      schema['@graph'].push({
        '@type': 'SoftwareApplication',
        '@id': projectId,
        name: 'VELYQUA',
        alternateName: '维澜',
        applicationCategory: 'LifestyleApplication',
        url: 'https://velyqua.vercel.app/',
        description: 'Manual-first freshwater aquarium records and explainable decision-support prototype.',
        author: { '@id': person },
      });
      node.about = { '@id': projectId };
    }
    schema['@graph'].push(node);
    schemaInjected = true;
    return '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>';
  });
  if (!schemaInjected) throw new Error('Missing page schema template: ' + route);
  const file = route === '/' ? 'dist/index.html' : path.join('dist', `${route.slice(1)}.html`);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html);
}
await fs.copyFile('llms.txt', 'dist/llms.txt');
console.log(`Published page metadata and fallback content for ${Object.keys(pages).length} routes, plus the canonical public profile.`);
