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
  assert.match(component,/<details>/);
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
