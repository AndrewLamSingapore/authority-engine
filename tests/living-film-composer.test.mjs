import test from 'node:test';
import assert from 'node:assert/strict';
import {planComposition,profile} from '../scripts/living-film-composer.mjs';
import {buildStoryboard} from '../scripts/living-film-storyboard.mjs';

const names=['authority-engine','AndrewLamSingapore','maxwell-operations-toolkit','lam-flask-portfolio','velyqua','velyqua-website','orqevia','the-portal','living-worlds','sky-tablet'];
const snapshot=(changed='')=>({schema:1,owner:'AndrewLamSingapore',repositories:names.map(repository=>({repository,branch:'main',sha:(repository===changed?'b':'a').repeat(40),archived:false}))});
const env={font_sha256:'a'.repeat(64),renderer_sha256:'b'.repeat(64),ffmpeg:'test version'};
test('one contiguous planned timeline with exact frame overlaps',()=>{
 const p=planComposition(buildStoryboard(snapshot()),env);
 assert.equal(p.modules.length,10);
 assert.equal(p.transitions.length,9);
 assert.equal(p.modules[0].start_frame,0);
 assert.equal(p.total_frames,10*profile.scene_frames-9*profile.transition_frames);
 for(let i=1;i<p.modules.length;i++){
   assert.equal(p.modules[i-1].end_frame-p.modules[i].start_frame,profile.transition_frames);
   assert.equal(p.transitions[i-1].start_frame,p.modules[i].start_frame);
 }
 assert.equal(p.publication_authorized,false);
 assert.ok(p.modules.every(m=>m.audio===null));
});
test('a single repository change invalidates only its scene; toolchain changes invalidate all',()=>{
 const a=planComposition(buildStoryboard(snapshot()),env);
 const b=planComposition(buildStoryboard(snapshot('velyqua-website'),snapshot()),env);
 assert.deepEqual(b.modules.filter((m,i)=>m.cache_key!==a.modules[i].cache_key).map(m=>m.id),['living-water']);
 const c=planComposition(buildStoryboard(snapshot()),{...env,ffmpeg:'different version'});
 assert.ok(c.modules.every((m,i)=>m.cache_key!==a.modules[i].cache_key));
});
test('refuses unauthorized or reordered storyboard',()=>{
 const b=buildStoryboard(snapshot());
 assert.throws(()=>planComposition({...b,publication_authorized:true},env));
 assert.throws(()=>planComposition({...b,scenes:[...b.scenes].reverse()},env));
 assert.throws(()=>planComposition(b,{}));
 assert.throws(()=>planComposition({...b,scenes:b.scenes.map((s,i)=>i===0?{...s,narration:'unreviewed claim'}:s)},env));
});
