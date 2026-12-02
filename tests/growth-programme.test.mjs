import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {growthTracks,growthPhases} from '../src/data/growth-programme.js';
import {chapters,invitations} from '../src/data/cinematic-journey.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('growth framework is planning, not private records',()=>{
 assert.deepEqual(growthTracks.map(x=>x.id),['career','commercial','innovation']);
 assert.deepEqual(growthPhases.map(x=>x.days),['1–30','31–60','61–90']);
 for(const t of growthTracks)assert.ok(t.weekly.length&&t.evidence);
});
test('work and study journey preserves credential status and evidence distinction',()=>{
 assert.match(chapters.find(x=>x.id==='study').status,/Completed training.*October 2026/);
 assert.match(chapters.find(x=>x.id==='cloud').status,/Training ongoing/);
 assert.match(chapters.find(x=>x.id==='applied').boundary,/synthetic/);
 assert.equal(invitations.length,5);
 const about=read('src/v2/pages/AboutV2.jsx');
 assert.ok(about.indexOf('aria-labelledby="about-band-title"')<about.indexOf('<ProfessionalDirection id='));
 assert.ok(about.indexOf('id="credentials"')<about.indexOf('<ProfessionalDirection id='));
});
test('legacy demonstration route is informational and noindex, not a client-side auth mechanism',()=>{
 const page=read('src/pages/GatedDemo.jsx');
 assert.match(page,/noindex/);
 assert.doesNotMatch(page,/<form|<input|isFormLocked|technicalArchitectureData/);
 assert.equal(JSON.parse(read('src/data/public-pages.json'))['/locked-demo'].noindex,true);
});
