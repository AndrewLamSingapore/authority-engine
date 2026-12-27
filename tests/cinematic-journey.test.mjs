import test from 'node:test';
import { readFileSync, existsSync } from 'node:fs';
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

test('retired film is absent while the journey remains accessible',()=>{
 const root=new URL('../public/cinematic-assets/',import.meta.url);
 for(const name of ['frontier-full.mp4','frontier-iphone-light.mp4','frontier-compatible.webm','frontier-captions.vtt','frontier-media-receipt.json']) assert.equal(existsSync(new URL(name,root)),false,name);
 const page=readFileSync(new URL('../src/pages/CinematicShowcase.jsx',import.meta.url),'utf8');
 assert.doesNotMatch(page,/<video|frontier-.*\\.(mp4|webm)/);
 assert.match(page,/Living Intelligence Frontier · 87-second evidence-led documentary preview/);
 assert.match(page,/<DocumentaryPlayer/);
 const player=readFileSync(new URL('../src/pages/DocumentaryPlayer.jsx',import.meta.url),'utf8');assert.match(player,/<video/);assert.match(player,/controls playsInline/);assert.doesNotMatch(player,/autoPlay/);
 for(const name of ['film.mp4','film-480p.mp4','captions.vtt','poster.jpg','receipt.json'])assert.ok(existsSync(new URL('living-frontier-20261210/'+name,root)),name);
 assert.match(readFileSync(new URL('../src/pages/cinematic-showcase.css',import.meta.url),'utf8'),/prefers-reduced-motion:reduce/);
});

test('cinematic brand marks use canonical shared assets',()=>{
 for(const c of chapters.filter(c=>c.art?.endsWith('.svg'))) assert.ok(existsSync(new URL('../public/brands/identity-candidates/'+c.art,import.meta.url)),c.art);
});
