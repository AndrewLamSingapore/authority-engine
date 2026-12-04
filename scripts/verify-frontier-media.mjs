import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const root=new URL('../public/cinematic-assets/',import.meta.url);
const receipt=JSON.parse(await readFile(new URL('frontier-media-receipt.json',root),'utf8'));
assert.equal(receipt.source_run,47341766999);
assert.equal(receipt.editorial_source_sha256,'694cd4258b99c8c72c6ecf9c3360ab257ae0babb9442391bfac72d2124fa41ad');
assert.equal(receipt.editorial_shot_count,35);
 assert.equal(receipt.editorial_source_audio_preserved,true);
 assert.equal(receipt.new_ai_visuals,0);
assert.deepEqual(Object.keys(receipt.files).sort(),['frontier-compatible.webm','frontier-full.mp4','frontier-iphone-light.mp4']);
for(const [name,spec] of Object.entries(receipt.files)){
 const bytes=await readFile(new URL(name,root));
 assert.equal(bytes.length,spec.bytes);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),spec.sha256);
 assert.ok(spec.decode_passed&&Math.abs(spec.duration_seconds-156)<.25);
 if(name.endsWith('.mp4'))assert.ok(bytes.indexOf('moov')>0&&bytes.indexOf('moov')<bytes.indexOf('mdat'));
}
assert.ok(receipt.files['frontier-iphone-light.mp4'].bytes<4500000);
console.log('Current cinematic media integrity verified');
