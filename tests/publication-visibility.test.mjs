import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const read = path => readFileSync(new URL('../'+path, import.meta.url), 'utf8');
const publication='/orqevia-publication-20261219.html';
test('latest ORQEVIA publication is standalone, discoverable and evidence bounded',()=>{
 const html=read('public'+publication);
 for(const term of ['Intelligence in Service of Humanity','19 December 2026','119/119','2,662/2,662','36/36','What remains unproven','/pull/1060','id="zh"']) assert.ok(html.includes(term),term);
 assert.ok(html.includes('rel="canonical" href="https://authority-engine-app.vercel.app'+publication+'"'));
 for(const path of ['src/v2/pages/HomeV2.jsx','src/pages/Insights.jsx','src/pages/OrqeviaControl.jsx','scripts/generate-sitemap.js','public/sitemap.xml','scripts/generate-public-pages.mjs']) assert.ok(read(path).includes(publication),path);
 assert.ok(read('src/v2/components/V2Shell.jsx').includes('to="/insights"'));
 const state=JSON.parse(read('public/data/orqevia-public-state.json'));
 assert.equal(state.source_observed_on,'2026-12-19');
 assert.equal(state.runtime_acceptance,'UNVERIFIED');
 assert.equal(state.verified_runtime_revision,null);
});
test('public standalone documents have no collapsed sections',()=>{
 for(const file of readdirSync(new URL('../public/',import.meta.url)).filter(f=>f.endsWith('.html'))) {
   assert.doesNotMatch(read('public/'+file),/<details\b|<summary\b/i,file);
 }
 assert.doesNotMatch(read('src/pages/Contact.jsx'),/hidden lg:grid/);
 assert.doesNotMatch(read('src/v2/refresh.css'),/\.v2-about-refresh \.v2-about-portrait figcaption\s*\{\s*display\s*:\s*none/);
});
test('live acceptance reconciles complete public source inventory and exact production revision',()=>{
 const audit=read('scripts/live-public-browser-evidence.py');
 for(const term of ['def discover_routes','source_routes()','await await_revision','observe_public_visibility','observe_publication','page.locator("main details").count()','style.contentVisibility','Number(style.opacity) === 0','h5,h6,p,li,dt,dd','/sitemap.xml','/insights/','film-mobile.mp4']) assert.ok(audit.includes(term),term);
 const workflow=read('.github/workflows/live-public-browser-evidence.yml');
 assert.ok(workflow.includes("github.event_name != 'pull_request'"));
 assert.ok(workflow.includes('|| github.sha'));
});
