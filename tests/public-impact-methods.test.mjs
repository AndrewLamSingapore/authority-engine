import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('public methods are discoverable and explicit about evidence limits',()=>{
 const names=['operations-evidence-method.html','industrial-ai-validation.html','velyqua-pilot-protocol.html','reference-and-outcome-policy.html'];
 for(const name of names){
  const html=read('public/'+name);
  assert.ok(html.includes('rel="canonical" href="https://authority-engine-app.vercel.app/'+name+'"'));
  assert.ok(read('scripts/generate-sitemap.js').includes('/'+name));
  assert.ok(read('src/pages/Insights.jsx').includes('/'+name));
  assert.equal((html.match(/<h1>/g)||[]).length,1);
 }
 assert.match(read('public/velyqua-pilot-protocol.html'),/not completed pilot/);
 assert.match(read('public/reference-and-outcome-policy.html'),/No new reference/);
 assert.equal(read('public/pilot-observation-template.csv').trim().split('\n').length,1);
});
