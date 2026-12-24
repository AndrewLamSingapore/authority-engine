import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../'+path, import.meta.url), 'utf8');
const home=read('src/v2/pages/HomeV2.jsx');
const shell=read('src/v2/components/V2Shell.jsx');
const ecosystem=read('public/ecosystem-architecture.html');
const architecture=read('public/ecosystem-engineering-reference.html');
const domains=['velyqua-website.vercel.app','velyqua.vercel.app','maxwell-operations-toolkit.vercel.app','the-portal-ten.vercel.app','living-worlds-andrew-lam-singapore.vercel.app','sky-tablet.vercel.app'];
test('ecosystem admits no unqualified products or speculative connections',()=>{
 const section=home.slice(home.indexOf('id="builds"'),home.indexOf('</section>',home.indexOf('id="builds"')));
 for(const domain of domains){assert.ok(!section.includes(domain),domain);assert.ok(!ecosystem.includes(domain),domain);assert.ok(architecture.includes('https://'+domain+'/'),domain);}
 assert.match(ecosystem,/No products have yet been admitted/);
 assert.match(ecosystem,/目前尚无产品通过完整的生态准入标准/);
 assert.match(section,/Public projects are not necessarily fully qualified products or verified integrations\./);
 assert.match(section,/products.map\(/);
 assert.match(section,/View all \$\{repositoryProfiles.length\} repositories/);
 assert.match(read('src/v2/refresh.css'),/\.ae-home-ecosystem \{ padding-block: clamp\(24px, 4vw, 48px\)/);
 assert.match(section,/ecosystem-architecture\.html/);
 assert.doesNotMatch(section+ecosystem,/<details\b|aria-expanded=|\bhidden=|display\s*:\s*none/);
 assert.ok(shell.includes('/#builds'));
});
test('ORQEVIA public reasoning and MCP proof remain openly visible',()=>{
 const walkthrough=read('src/pages/OrqeviaControl.jsx');
 const reasoning=walkthrough.slice(walkthrough.indexOf('id="decision-reasoning"'),walkthrough.indexOf('Illustrative decision record only.',walkthrough.indexOf('id="decision-reasoning"')));
 assert.ok(reasoning.includes('decision-reasoning-title'));
 assert.ok(!/<details\b|aria-expanded=|\bhidden=|showReasoning|setShowReasoning/.test(reasoning));
 assert.ok(!/showReasoning|setShowReasoning/.test(walkthrough));
 assert.ok(walkthrough.includes('/ecosystem-engineering-reference.html#mcp-example'));
 assert.ok(walkthrough.includes('/ecosystem-engineering-reference.html#mcp-example-zh'));
 assert.ok(!/<details\b|\bhidden=|aria-expanded=/.test(architecture));
 for(const term of ['id="mcp-example"','id="mcp-example-zh"','50049406100','12 batches','40 units']) assert.ok(architecture.includes(term),term);
});

test('Maxwell outcome evidence is openly visible in both languages with exact source and boundaries',()=>{
 for(const [id,next] of [['maxwell-mcp-evidence','<p class="boundary">'],['maxwell-mcp-evidence-zh','<p>当前可体验']]){
  const start=architecture.indexOf('id="'+id+'"');
  assert.ok(start>=0,id);
  const end=architecture.indexOf(next,start);
  assert.ok(end>start,id);
  const section=architecture.slice(start,end);
  for(const term of ['17.75','4.5','18','800','20','50080154989','/pull/987']) assert.ok(section.includes(term),id+': '+term);
  assert.ok(!/<details\b|\bhidden=|aria-expanded=/.test(section));
  for(const term of id.endsWith('-zh')?['未签名的部分验证','不是商业报价']:['partial unsigned verification','not a commercial quote']) assert.ok(section.includes(term),term);
 }
});

test('variable Maxwell planning evidence and measurement limits are visible in both languages',()=>{
 for(const [id,next,limit] of [['maxwell-variable-evidence','<p class="boundary">','No real operational dataset has been evaluated'],['maxwell-variable-evidence-zh','<p>当前可体验','尚未评估真实作业数据']]){
  const start=architecture.indexOf('id="'+id+'"');
  assert.ok(start>=0,id);
  const end=architecture.indexOf(next,start);
  assert.ok(end>start,id);
  const section=architecture.slice(start,end);
  for(const term of ['735','14','16','50085389494','OPERATIONAL-MEASUREMENT.md',limit]) assert.ok(section.includes(term),id+': '+term);
  assert.ok(!/<details\b|\bhidden=|aria-expanded=/.test(section));
 }
});

test('engineering evidence and roadmap remain separate from the ecosystem',()=>{
 const section=home.slice(home.indexOf('id="builds"'),home.indexOf('</section>',home.indexOf('id="builds"')));
 assert.doesNotMatch(section,/ORQEVIA Core|Fabric contracts|Results as a Service|greater-vision/);
 assert.ok(home.indexOf('public-evidence-title')<home.indexOf('home-evolution-title'));
 assert.ok(!home.includes('v2-impact-hero-art'));
 assert.ok(home.includes('development priorities, not claims of shipped production capability'));
 assert.ok(architecture.includes('not proof of a deployed shared runtime'));
});
 
test('capstone has its own bilingual page and a compatible home anchor outside ORQEVIA',()=>{
 const start=home.indexOf('id="capstone"');
 const ecosystemStart=home.indexOf('id="builds"');
 const ecosystemEnd=home.indexOf('</section>',ecosystemStart);
 assert.ok(start>ecosystemEnd && ecosystemStart>=0);
 assert.ok(home.indexOf('id="home-capstone-title"',start)>start);
 assert.doesNotMatch(home.slice(ecosystemStart,ecosystemEnd),/SilverCare|id="capstone"/);
 assert.ok(home.includes('/capstone?lang=zh-CN') && shell.includes('/capstone?lang=zh-CN'));
 const capstone=read('src/v2/pages/CapstoneV2.jsx');
 const record=read('docs/SILVERCARE-CAPSTONE.md');
 assert.ok(read('src/App.jsx').includes('path="capstone"'));
 assert.ok(JSON.parse(read('src/data/public-pages.json'))['/capstone']);
 assert.ok(read('public/zh-CN.html').includes('/capstone?lang=zh-CN'));
 assert.ok(read('scripts/generate-sitemap.js').includes("'/capstone'"));
 for(const term of ['SilverCare SG','My individual contribution','HTTP security headers','23/23','current live revision has not been independently verified','https://app-silvercare-6u6bnx.azurewebsites.net','50149859218'])assert.ok(capstone.includes(term),term);
 for(const term of ['20261213.2','PR 12','separate from ORQEVIA','https://dev.azure.com/ZulhardyR/gen-capstone/_git/gen-capstone','https://dev.azure.com/ZulhardyR/gen-capstone/_build'])assert.ok(record.includes(term),term);
 assert.doesNotMatch(capstone, /<details\b|aria-expanded=|\bhidden=|ORQEVIA Core|Fabric contracts/);
});

test('homepage is consistently black independently of the stored theme, without disabling theme controls elsewhere',()=>{
 const css=read('src/v2/refresh.css');
 assert.ok(shell.includes("pathname === '/' ? ' ae-home-shell'"));
 assert.ok(shell.includes("location.pathname !== '/' && <ThemeToggle"));
 const palette=css.slice(css.indexOf('/* Owner-directed continuous black homepage'));
 for(const token of ['--bg:#000000','--surface:#000000','--ink:#FFFFFF','--ink2:#CCCCCC','--accent:#FFFFFF','--on-accent:#000000','#v2-main > section','#repositories','.v2-footer','background-color:#000'])assert.ok(palette.includes(token),token);
});

test('first-time visitors see operating evidence before the technical ecosystem and can contact Andrew directly',()=>{
 assert.ok(home.indexOf('className="v2-impact-proof"')<home.indexOf('id="builds"'));
 assert.ok(home.indexOf('id="home-title"')<home.indexOf('className="v2-impact-proof"'));
 assert.equal(home.split('/contact?source=authority-engine&intent=role').length-1,1,'Retain one dedicated employment action');
 for(const term of ['391','S$75,720','Operating records across seven reporting periods; not claimed savings or profit.','/contact?source=authority-engine&intent=role','Discuss a role →']) assert.ok(home.includes(term),term);
});
test('all public standalone documents are discoverable and private enquiries stay excluded',()=>{
 const generator=read('scripts/generate-sitemap.js');
 for(const name of ['independence-lab.html','watch-beyond-boundaries.html']) {
  assert.ok(generator.includes("'/"+name+"'"),name);
  assert.ok(read('public/'+name).includes('rel="canonical" href="https://authority-engine-app.vercel.app/'+name+'"'),name);
 }
 assert.ok(!generator.includes("'/locked-demo'"));
});
