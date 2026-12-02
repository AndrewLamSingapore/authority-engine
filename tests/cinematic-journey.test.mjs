import test from 'node:test';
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
