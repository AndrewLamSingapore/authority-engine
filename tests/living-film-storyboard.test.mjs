import test from 'node:test';
import assert from 'node:assert/strict';
import {buildStoryboard,verifySource,sceneIds} from '../scripts/living-film-storyboard.mjs';
const names=['authority-engine','AndrewLamSingapore','maxwell-operations-toolkit','lam-flask-portfolio','velyqua','velyqua-website','orqevia','the-portal','living-worlds','sky-tablet'];
const snap=(changed='',extra=[])=>({schema:1,owner:'AndrewLamSingapore',repositories:[...names,...extra].map(repository=>({repository,branch:'main',sha:(repository===changed?'b':'a').repeat(40),archived:false}))});
test('all ten repositories mapped into one ordered film with fixed opening and ending',()=>{
 const b=buildStoryboard(snap());
 assert.deepEqual(b.scenes.map(s=>s.id),sceneIds);
 assert.equal(b.scenes[0].id,'opening');assert.equal(b.scenes.at(-1).id,'closing');
 assert.equal(b.scenes.flatMap(s=>s.sources).length,10);
 assert.equal(b.unmapped.length,0);
 assert.ok(b.scenes.every(s=>s.narration===null&&!s.publication_authorized));
});
test('only affected scene changes, never unrelated scenes',()=>{
 const prev=snap(),next=snap('velyqua-website');
 const first=buildStoryboard(prev), second=buildStoryboard(next,prev);
 assert.deepEqual(second.scenes.filter(s=>s.render_status==='review-required').map(s=>s.id),['living-water']);
 assert.deepEqual(second.scenes.filter((s,i)=>s.dependency_hash!==first.scenes[i].dependency_hash).map(s=>s.id),['living-water']);
 assert.equal(second.publication_authorized,false);
});
test('new repository requires editorial mapping rather than inventing claims',()=>{
 const b=buildStoryboard(snap('', ['new-repo']),snap());
 assert.deepEqual(b.unmapped.map(x=>x.repository),['new-repo']);
 assert.equal(b.publication_authorized,false);
});
test('exact revision CI observation is not publication approval',async()=>{
 const record=snap().repositories[0], good={head_sha:record.sha,event:'push',id:123,status:'completed',conclusion:'success'};
 const api=async p=>p.includes('/actions/runs')?{total_count:1,workflow_runs:[good]}:p.includes('/commits/')?{sha:record.sha}:{name:record.repository,private:false,owner:{login:'AndrewLamSingapore'}};
 const v=await verifySource(record,api);
 assert.equal(v.ci,'observed-success');assert.equal(v.publication_authorized,false);
 const b=buildStoryboard(snap(),null,[v]);
 assert.equal(b.scenes.find(s=>s.id==='continuity').sources[0].ci,'observed-success');
 assert.equal(b.scenes.find(s=>s.id==='continuity').narration,null);
});
test('private source, mismatched SHA and absent CI fail closed',async()=>{
 const record=snap().repositories[0];
 await assert.rejects(verifySource(record,async()=>({private:true})),/not verified public/);
 const meta={name:record.repository,private:false,owner:{login:'AndrewLamSingapore'}};
 await assert.rejects(verifySource(record,async p=>p.includes('/commits/')?{sha:'b'.repeat(40)}:meta),/mismatch/);
 const v=await verifySource(record,async p=>p.includes('/actions/runs')?{total_count:0,workflow_runs:[]}:p.includes('/commits/')?{sha:record.sha}:meta);
 assert.equal(v.ci,'unestablished');
});
