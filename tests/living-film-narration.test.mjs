import test from 'node:test';
import assert from 'node:assert/strict';
import {planNarration,captions,timestamp} from '../scripts/living-film-narration.mjs';
import {sceneIds} from '../scripts/living-film-storyboard.mjs';
const comp={schema:1,publication_authorized:false,total_frames:1332,profile:{fps:24},modules:sceneIds.map((id,i)=>({id,start_frame:i*132,end_frame:i*132+144,source_dependency:'a'.repeat(64)}))};
const voice={engine:'espeak-timing-only',fingerprint:'fixture'};
test('one voice, ten bounded scenes and no authorization',()=>{
 const p=planNarration(comp,voice);
 assert.equal(p.scenes.length,10);assert.equal(p.publication_authorized,false);
 assert.ok(p.scenes.every((s,i)=>s.deadline_frame-s.start_frame===120&&s.id===sceneIds[i]));
 const receipts=p.scenes.map(s=>({id:s.id,seconds:3}));
 const vtt=captions(p,receipts);assert.ok(vtt.startsWith('WEBVTT'));assert.equal(vtt.split('-->').length-1,10);
 assert.equal(timestamp(6),'00:00:00.250');
});
test('rejects overlap, oversized narration and unauthorized compositions',()=>{
 const p=planNarration(comp,voice),r=p.scenes.map(s=>({id:s.id,seconds:3}));
 assert.throws(()=>captions(p,[{...r[0],seconds:5.1},...r.slice(1)]),/exceeds/);
 assert.throws(()=>planNarration({...comp,publication_authorized:true},voice));
 assert.throws(()=>planNarration({...comp,modules:[...comp.modules].reverse()},voice));
});
test('unchanged speech is reusable even when a source revision changes; different voice invalidates all',()=>{
 const p=planNarration(comp,voice);
 const changed=planNarration({...comp,modules:comp.modules.map((m,i)=>i===3?{...m,source_dependency:'b'.repeat(64)}:m)},voice);
 assert.deepEqual(changed.scenes.map(x=>x.cache_key),p.scenes.map(x=>x.cache_key));
 const different=planNarration(comp,{...voice,fingerprint:'new'});
 assert.ok(different.scenes.every((x,i)=>x.cache_key!==p.scenes[i].cache_key));
});
