import test from 'node:test';
import assert from 'node:assert/strict';
import {integrationPlan} from '../scripts/living-film-assembly.mjs';
import {sceneIds} from '../scripts/living-film-storyboard.mjs';
const fixture=()=>{const modules=sceneIds.map((id,i)=>({id,start_frame:132*i,end_frame:132*i+144,cache_key:String(i).repeat(64),asset:String(i).repeat(64)+'.mp4'}));return {schema:1,publication_authorized:false,unmapped_count:0,profile:{fps:24,width:640,height:360,scene_frames:144,transition_frames:12},modules,receipts:modules.map(m=>({...m,sha256:'a'.repeat(64),publication_authorized:false})),total_frames:132*(modules.length-1)+144}};
test('ten scenes produce one 55.5-second timeline with nine crossfades',()=>{const p=integrationPlan(fixture());assert.equal(p.totalFrames,1332);assert.equal(p.duration,55.5);assert.equal((p.filter.match(/xfade=/g)||[]).length,9);assert.equal(p.output,'x9')});
test('reject authorization, unmapped sources, mismatched digest or unsafe asset',()=>{for(const modify of [c=>c.publication_authorized=true,c=>c.unmapped_count=1,c=>c.receipts[0].sha256='bad',c=>c.modules[0].asset='../outside.mp4',c=>c.total_frames=1]){const c=fixture();modify(c);assert.throws(()=>integrationPlan(c))}});
