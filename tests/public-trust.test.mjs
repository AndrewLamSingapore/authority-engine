import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { receipts, reviewedOn, principles } from '../src/v2/data/public-trust.js';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('public trust centre exposes dated revision-specific evidence rather than live claims',()=>{
  assert.equal(reviewedOn,'3 December 2026');
  assert.equal(receipts.length,5);
  assert.deepEqual(receipts.map(r=>r.slug),['authority-engine','sky-tablet','orqevia','AndrewLamSingapore','lam-flask-portfolio']);
  const ids=new Set();
  for(const r of receipts){
    assert.match(r.revision,/^[a-f0-9]{40}$/);
    if(r.mergedRevision) assert.match(r.mergedRevision,/^[a-f0-9]{40}$/);
    assert.ok(Number.isInteger(r.pr)&&r.pr>0);
    assert.ok(r.boundary.length>40);
    for(const [name,id] of r.runs){assert.ok(name);assert.match(id,/^\d+$/);assert.ok(!ids.has(id));ids.add(id)}
  }
  assert.equal(ids.size,13);
  assert.equal(principles.length,4);
  for(const [title,copy,to,label] of principles){assert.ok(title&&copy&&label);assert.match(to,/^\/(about|evidence|contact)/)}
  const component=read('src/v2/components/PublicTrustCentre.jsx');
  assert.match(component,/not a live status dashboard/);
  assert.match(component,/id="trust"/);
  assert.match(component,/actions\/runs\//);
  assert.match(component,/private workspaces/);
  assert.doesNotMatch(component,/<details>/);
  assert.doesNotMatch(component,/fetch\(|localStorage|sessionStorage/);
  assert.match(read('src/v2/pages/AboutV2.jsx'),/<PublicTrustCentre \/>/);
  for(const path of ['src/v2/pages/HomeV2.jsx','src/pages/CinematicShowcase.jsx'])assert.match(read(path),/\/about#trust/);
});

test('public browser acceptance is a bounded dated receipt with eight destinations', async()=>{
  const {publicAcceptance:a}=await import('../src/v2/data/public-acceptance.js');
  assert.equal(a.passed,137); assert.equal(a.total,137);
  assert.equal(a.rows.length,8);
  assert.equal(a.rows.reduce((sum,r)=>sum+r[4],0),a.total);
  assert.equal(a.rows.filter(r=>r[3]===null).length,1);
  assert.ok(a.rows.every(r=>r[2].startsWith('https://')&&(r[3]===null||/^[a-f0-9]{40}$/.test(r[3]))));
  assert.match(a.auditRun,/47033894032\/attempts\/2$/);
  assert.match(a.boundary,/not an exhaustive test/);
  assert.match(a.boundary,/predates publication/);
  assert.match(a.scope,/intercepted/);
  assert.match(read('src/v2/components/PublicTrustCentre.jsx'),/id="public-acceptance"/);
});

test('one dated production receipt is consistent across visitor-facing evidence',()=>{
  const {production_browser:r}=JSON.parse(read('public/verification-evidence.json'));
  assert.match(r.revision,/^[a-f0-9]{40}$/);
  assert.equal(r.passed,r.total);
  assert.match(r.run,/^https:\/\/github\.com\/AndrewLamSingapore\/authority-engine\/actions\/runs\/\d+$/);
  const centre=read('public/verification-centre.html').split('<section id="evidence-status">')[1].split('</section>')[0];
  const browserPage=read('public/public-browser-evidence.html');
  const browserSections=[...browserPage.matchAll(/<section(?:\s[^>]*)?>[\s\S]*?<\/section>/g)].map(m=>m[0]);
  const historical=browserSections.filter(section=>section.includes(r.run));
  assert.equal(historical.length,1,'historical JSON receipt must match exactly one browser evidence section');
  const browser=historical[0];
  assert.match(browser,/Historical production observation/);
  const latest=browserSections.find(section=>section.includes('id="production-audit-20261209"'));
  assert.ok(latest,'current dated observation must remain visible separately');
  assert.ok(latest.includes('3af500afcfff38c1dd2ce413d93b0978fe9e699a'));
  assert.ok(latest.includes('https://github.com/AndrewLamSingapore/authority-engine/actions/runs/48244073755'));
  assert.ok(latest.includes('76/76'));
  assert.match(latest,/not continuous availability or whole-product acceptance/);
  const trust=read('src/v2/components/PublicTrustCentre.jsx');
  for(const text of [centre,browser]){
    assert.ok(text.includes(r.revision));
    assert.ok(text.includes(r.run));
    assert.ok(text.includes(`${r.passed}/${r.total}`));
  }
  assert.ok(trust.includes(r.run));
  assert.ok(read('src/v2/pages/HomeV2.jsx').includes(r.revision.slice(0,7)));
  const genesis=JSON.parse(read('src/data/repository-profiles.json')).find(x=>x.slug==='sky-tablet');
  assert.match(genesis.engine.ref,/^[a-f0-9]{40}$/);
  assert.match(genesis.displayDescription,/merged and tested in source/);
  assert.match(genesis.displayDescription,/website publication pending/);
  assert.match(genesis.engine.boundary,/not a recovered ancient code/);
});
