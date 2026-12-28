import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const read = path => readFileSync(new URL('../'+path, import.meta.url), 'utf8');
const publication='/orqevia-publication-20261219.html';
test('historical ORQEVIA publication remains standalone, discoverable through Insights and evidence bounded',()=>{
 const html=read('public'+publication);
 for(const term of ['Intelligence in Service of Humanity','19 December 2026','119/119','2,662/2,662','36/36','What remains unproven','/pull/1060','id="zh"']) assert.ok(html.includes(term),term);
 assert.ok(html.includes('rel="canonical" href="https://authority-engine-app.vercel.app'+publication+'"'));
 for(const path of ['src/pages/Insights.jsx','scripts/generate-sitemap.js','public/sitemap.xml','scripts/generate-public-pages.mjs']) assert.ok(read(path).includes(publication),path);
 assert.match(read('src/pages/Insights.jsx'),/Historical publication/);
 assert.match(read('src/pages/Insights.jsx'),/ORQEVIA — Historical mission and qualification/);
 assert.ok(html.includes('Current positioning: <a href="/orqevia">ORQEVIA — Human Capability Accelerator</a>'));
 assert.ok(html.includes('现行定位：'));
 assert.ok(html.includes('<title>ORQEVIA — Historical mission and qualification'));
 assert.ok(!read('src/pages/Insights.jsx').includes('Intelligence in Service of Humanity'));
 assert.equal(JSON.parse(read('src/data/public-pages.json'))['/orqevia'].title,'ORQEVIA — Human Capability Accelerator');
 for(const path of ['src/v2/pages/HomeV2.jsx','src/pages/OrqeviaControl.jsx','public/gateway.html','public/gateway-zh.html','public/zh-CN.html']) assert.ok(!read(path).includes(publication),path);
 assert.ok(read('src/v2/pages/HomeV2.jsx').includes('/orqevia#greater-vision'));
 assert.ok(read('public/zh-CN.html').includes('/orqevia?lang=zh-CN#greater-vision'));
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

test('the public vision precedes one linked canonical charter and shares its editorial summary with the static fallback',()=>{
 const page=read('src/pages/OrqeviaControl.jsx');
 const generator=read('scripts/generate-public-pages.mjs');
 const vision=JSON.parse(read('src/data/orqevia-vision.json'));
 assert.equal(vision.charterUrl,'https://github.com/AndrewLamSingapore/orqevia/blob/main/docs/STRATEGIC-MISSION.md#guiding-principles');
 assert.equal(vision.efficiencyEvidenceUrl,'https://github.com/AndrewLamSingapore/orqevia/blob/1821ab45ab7f929d8dcacdf054d3ce9feb7df1ce/docs/ESTATE-SWEEP-20261106.md#verification-scope');
 for(const locale of ['en','zh']) {
   const copy=vision[locale];
   for(const key of ['identity','heading','lead','description','direction','efficiencyPrinciple','efficiencyExample','efficiencyConclusion','efficiencyEvidenceLink','charterHeading','charterIntro','charterLink','entryLink','boundary']) assert.ok(copy[key]?.trim(),locale+' '+key);
   assert.ok(!('publicationLink' in copy));
   assert.equal(copy.principles.length,7);
   assert.equal(new Set(copy.principles.map(item=>item.title)).size,7);
   assert.ok(copy.principles.every(item=>item.title.trim()&&item.description.trim()));
 }
 assert.equal(vision.en.identity,'Human Capability Accelerator');
 assert.equal(vision.zh.identity,'人类能力加速器');
 assert.deepEqual(vision.en.principles.map(item=>item.title),['Human outcomes first','Accessible by design','Minimum necessary complexity','One execution architecture','Evidence over assertions','Human sovereignty and safety','Continuous improvement']);
 assert.match(vision.en.description,/Our goal is an independent, local-first digital colleague/);
 assert.match(vision.en.description,/ordinary individuals access, coordinate and apply intelligence beyond their personal limitations/);
 assert.match(vision.en.efficiencyExample,/five-problem probability test.*6 November 2026.*all five correctly.*12-billion-parameter.*answered one/);
 assert.match(vision.zh.efficiencyExample,/2026 年 11 月 6 日.*五道概率题.*全部答对.*120 亿参数.*仅答对一道/);
 assert.match(vision.en.efficiencyConclusion,/does not establish general reasoning superiority/);
 assert.match(vision.zh.efficiencyConclusion,/不能证明通用推理能力更优/);
 assert.match(vision.en.boundary,/remain unverified/);
 assert.match(vision.zh.boundary,/仍未得到验证/);
 assert.ok(page.indexOf('id="greater-vision-title"')<page.indexOf('id="founding-charter-title"'));
 assert.ok(page.indexOf('id="founding-charter-title"')<page.indexOf('<OrqeviaCreationStudio />'));
 assert.equal((page.match(/href=\{visionCopy\.charterUrl\}/g)||[]).length,1);
 assert.equal((page.match(/href=\{visionCopy\.efficiencyEvidenceUrl\}/g)||[]).length,1);
 assert.ok(page.indexOf('id="greater-vision-title"')<page.indexOf('id="effective-intelligence"'));
 assert.ok(page.indexOf('id="effective-intelligence"')<page.indexOf('id="founding-charter-title"'));
 assert.ok(generator.includes('visionCopy.efficiencyEvidenceUrl'));
 assert.doesNotMatch(page,/4b8489d58270328203869a06ca5d9713f11e844b|const principles =|t\("The approach"\)/);
 for(const source of [page,generator]) assert.ok(source.includes('orqevia-vision.json'));
 assert.ok(generator.includes('visionCopy.charterUrl'));
});
