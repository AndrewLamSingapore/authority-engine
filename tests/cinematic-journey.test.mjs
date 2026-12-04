import test from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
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

test('only the owner-approved film is presented with native controls and captions',()=>{
 const page=readFileSync(new URL('../src/pages/CinematicShowcase.jsx',import.meta.url),'utf8');
 const css=readFileSync(new URL('../src/pages/cinematic-showcase.css',import.meta.url),'utf8');
 const manifest=JSON.parse(readFileSync(new URL('../src/data/approved-film.json',import.meta.url),'utf8'));
 assert.equal(manifest.durationSeconds,132);
 assert.equal(manifest.defaultPlayback,'beyond-boundaries-live-evidence-mobile.mp4');
 assert.equal(manifest.assets[0].bytes,6114965);
 assert.ok(page.includes('source src={mobileFilm}')&&page.includes('Full HD MP4'));
 assert.match(page,/controls playsInline preload="metadata"/);
 assert.doesNotMatch(page,/autoPlay|authority-film-v2|hls\/master|CinematicPlayer|39 seconds|34 seconds/);
 assert.ok(page.includes('beyond-boundaries-live-evidence')&&page.includes('2:12'));
 assert.ok(page.includes("type=\"video/mp4\"")&&page.includes("type=\"video/webm\"")&&page.includes('kind="captions"'));
 assert.ok(page.includes('video.play()')&&page.includes('videoRef.current?.pause()'));
 assert.ok(page.includes('Watch the film')&&page.includes('Pause film'));
 assert.match(css,/prefers-reduced-motion:reduce/);
 for(const asset of manifest.assets){assert.match(asset.sha256,/^[a-f0-9]{64}$/);assert.ok(asset.bytes>0)}
 const vtt=readFileSync(new URL('../public/cinematic-assets/beyond-boundaries-live-evidence.vtt',import.meta.url),'utf8');
 assert.match(vtt,/^WEBVTT/);assert.ok(vtt.includes('00:02:10.202'));
});

test('adaptive streaming is optional and retains the confirmed MP4',()=>{
 const page=readFileSync(new URL('../src/pages/CinematicShowcase.jsx',import.meta.url),'utf8');
 const m=JSON.parse(readFileSync(new URL('../src/data/approved-film.json',import.meta.url),'utf8'));
 assert.deepEqual(m.adaptive.heights,[360,540,720]);assert.equal(m.adaptive.segmentsPerLevel,33);assert.match(m.adaptive.sha256,/^[a-f0-9]{64}$/);
 assert.ok(page.includes('canPlayType')&&page.includes('chooseFast')&&page.includes('source src={mobileFilm}'));
});
