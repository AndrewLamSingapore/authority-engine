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

test('cinematic player is opt-in, navigable, captioned and protected from shared heading colours',()=>{
 const page=readFileSync(new URL('../src/pages/CinematicShowcase.jsx',import.meta.url),'utf8');
 const css=readFileSync(new URL('../src/pages/cinematic-showcase.css',import.meta.url),'utf8');
 assert.match(page,/\[playing,setPlaying\]=useState\(false\)/);
 for(const label of ['Play cinematic','Pause cinematic','Replay cinematic','Previous scene','Next scene','Read the scene transcript'])assert.ok(page.includes(label),label);
 assert.match(page,/clearTimeout\(timer\)/);
 assert.ok(page.includes('<CinematicPlayer />'));
 assert.ok(css.includes('.v2-root .cine-showcase :is(h1,h2,h3,h4){color:#f7f2e8}'));
 assert.match(css,/prefers-reduced-motion:reduce/);
});

test('premiere presents a locally served native film, captions and explicit visitor-controlled playback',()=>{
 const page=readFileSync(new URL('../src/pages/CinematicShowcase.jsx',import.meta.url),'utf8');
 assert.ok(page.indexOf('<Premiere />')<page.indexOf('<CinematicPlayer />'));
 assert.match(page,/controls playsInline preload="metadata"/);
 assert.doesNotMatch(page,/<div className="cine-premiere-cover">/);
 assert.doesNotMatch(page,/autoPlay/);
 assert.ok(page.includes("Open MP4 directly")&&page.includes("onPlaying=")&&page.includes("onError="));
 assert.match(page,/playsInline/);
 assert.ok(page.includes('authority-film-v2.mp4')&&page.includes('authority-film-v2.vtt'));
 assert.ok(page.includes('hls/master.m3u8')&&page.includes('application/vnd.apple.mpegurl'));
 assert.ok(page.includes('video.play()')&&page.includes('videoRef.current?.pause()'));
 assert.ok(page.includes('Watch the film')&&page.includes('Pause film'));
 const media=readFileSync(new URL('../public/cinematic-assets/authority-film-v2.mp4',import.meta.url));
 assert.equal(media.toString('ascii',4,8),'ftyp');
 assert.ok(media.length>100000&&media.length<12*1024*1024);
 const vtt=readFileSync(new URL('../public/cinematic-assets/authority-film-v2.vtt',import.meta.url),'utf8');
 assert.match(vtt,/^WEBVTT/);assert.ok(vtt.includes('00:00:34.000'));
});

test('premiere attempts MP4 recovery once and removes media listeners on cleanup',()=>{
 const page=readFileSync(new URL('../src/pages/CinematicShowcase.jsx',import.meta.url),'utf8');
 assert.match(page,/if\(disposed\|\|usingMp4\)return/);
 assert.match(page,/if\(d\?\.fatal\)fallbackToMp4\(\)/);
 assert.ok(page.includes("video.addEventListener('error',handleMediaError)")&&page.includes("video.removeEventListener('error',handleMediaError)"));
 assert.ok(page.includes('video.src=mp4Url')&&page.includes('video.load()'));
});

test('HLS loads only on the non-native playback path and handles import failure',()=>{
 const page=readFileSync(new URL('../src/pages/CinematicShowcase.jsx',import.meta.url),'utf8');
 assert.ok(page.includes("import('hls.js')"));
 assert.doesNotMatch(page,/import Hls from/);
 assert.ok(page.includes("if(disposed||usingMp4)return;"));
 assert.ok(page.includes(".catch(()=>fallbackToMp4())"));
});
