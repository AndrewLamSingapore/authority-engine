import test from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { chapters, invitations } from '../src/data/cinematic-journey.js';
import { contactContext, inquiryTypes } from '../src/lib/contact-context.js';
test('journey connects work, completed study, applied evidence, ongoing learning and five flagships',()=>{
 assert.deepEqual(chapters.map(c=>c.id),['operations','study','applied','cloud','velyqua','orqevia','portal','living-worlds','genesis']);
 for(const c of chapters){assert.ok(c.title&&c.copy&&c.status&&c.boundary&&c.bridge);assert.ok(c.links.length>=2);for(const [href,label] of c.links){assert.ok(href.startsWith('/')||href.startsWith('https://'));assert.ok(label)}}
 assert.match(chapters.find(c=>c.id==='genesis').boundary,/not verified science or a trading store/);
 assert.match(chapters.find(c=>c.id==='cloud').boundary,/not cloud certification/);
});
test('conversion paths preserve distinct existing contact intents',()=>{
 assert.equal(invitations.length,5);
 const contexts=invitations.map(([, , to])=>contactContext(new URL(to,'https://example.test').search));
 assert.equal(new Set(contexts.map(c=>c.inquiryType)).size,5);
 for(const c of contexts){assert.ok(inquiryTypes.includes(c.inquiryType));assert.ok(c.message)}
 assert.equal(contexts[3].source,'Maxwell Excel');
 assert.equal(contexts[4].source,'The Sky Tablet');
});

test('one current cinematic, two playback qualities and compatible fallback',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url));
 const root='public/cinematic-assets/';
 const receipt=JSON.parse(read(root+'frontier-media-receipt.json'));
 assert.equal(receipt.source_run,47341766999);
 assert.equal(receipt.editorial_source_sha256,'694cd4258b99c8c72c6ecf9c3360ab257ae0babb9442391bfac72d2124fa41ad');
 assert.equal(receipt.editorial_shot_count,35);
 assert.equal(receipt.editorial_source_audio_preserved,true);
 assert.equal(receipt.new_ai_visuals,0);
 for(const [name,spec] of Object.entries(receipt.files)){
   const bytes=read(root+name);assert.equal(bytes.length,spec.bytes);
   assert.equal(createHash('sha256').update(bytes).digest('hex'),spec.sha256);
   assert.ok(Math.abs(spec.duration_seconds-156)<.25 && spec.decode_passed);
 }
 const page=read('src/pages/CinematicShowcase.jsx').toString();
 assert.match(page,/controls playsInline preload="none"/);
 assert.doesNotMatch(page,/autoPlay|adaptive-v1|beyond-boundaries-live-evidence/);
 assert.ok(page.includes('frontier-iphone-light.mp4')&&page.includes('frontier-full.mp4')&&page.includes('frontier-compatible.webm')&&page.includes('2:36'));
 assert.match(read('public/cinematic-mobile.html').toString(),/<video controls playsinline preload="none"/);
 assert.match(read(root+'frontier-captions.vtt').toString(),/^WEBVTT/);
 const n=JSON.parse(read('src/data/frontier-narration.json'));
 assert.equal(n.scenes.length,14);assert.equal(n.scenes[0][0],0);assert.equal(n.scenes.at(-1)[1],156);
 assert.ok(receipt.scene_speech_ranges.length===14 && receipt.max_between_scene_gap_seconds<4);
 assert.ok(receipt.files['frontier-iphone-light.mp4'].bytes<4500000);
 assert.match(read('src/pages/cinematic-showcase.css').toString(),/prefers-reduced-motion:reduce/);
});

test('film UX keeps one native player, explicit recovery and chapter navigation',()=>{
 const page=readFileSync(new URL('../src/pages/CinematicShowcase.jsx',import.meta.url),'utf8');
 assert.equal((page.match(/<video\b/g)||[]).length,1);
 assert.match(page,/Cancel loading/);assert.match(page,/Replay film/);
 assert.match(page,/role="status"/);assert.match(page,/Simple mobile player/);
 assert.match(page,/onLoadedMetadata=\{applySeek\}/);
 assert.match(page,/video\.currentTime=pendingSeek\.current/);
 assert.match(page,/filmChapters\.map/);
 assert.match(page,/\[64,'ORQEVIA'\]/);
 assert.match(page,/\[111,'Project Genesis'\]/);
 assert.match(page,/formatFilmTime\(start\)/);
});
