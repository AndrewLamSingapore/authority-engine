import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const base='public/cinematic-assets/living-frontier-20261210/';
function cues(name){
 const text=read(base+name).trim();
 assert.ok(text.startsWith('WEBVTT\n'));
 return text.split(/\r?\n\r?\n/).slice(1).map(block=>{
  const [timing,...lines]=block.split(/\r?\n/);
  assert.match(timing,/^\d\d:\d\d:\d\d\.\d{3} --> \d\d:\d\d:\d\d\.\d{3}$/);
  assert.ok(lines.join('').trim());
  return {timing,text:lines.join(' ')};
 });
}
test('Chinese subtitles preserve every original cue and timing',()=>{
 const en=cues('captions.vtt'), zh=cues('captions.zh-CN.vtt');
 assert.equal(en.length,16);
 assert.deepEqual(zh.map(c=>c.timing),en.map(c=>c.timing));
 for(const c of zh)assert.match(c.text,/\p{Script=Han}/u);
});
test('both playback paths expose the new subtitle track without changing the master receipt',()=>{
 const player=read('src/pages/DocumentaryPlayer.jsx'), fallback=read('public/watch-beyond-boundaries.html');
 assert.match(player,/kind="subtitles" srcLang="zh-CN"/);
 assert.match(fallback,/kind="subtitles" srclang="zh-CN"/);
 for(const file of [player,fallback])assert.ok(file.includes('captions.zh-CN.vtt'));
 const receipt=JSON.parse(read(base+'receipt.json'));
 assert.equal(receipt.frames,2087);
 assert.equal(receipt.files['film.mp4'].sha256,'837520e4a12e54b03c1659104c39fcf86c654d35c3efd433a5d1da37c13aac78');
 assert.equal(receipt.files['captions.vtt'].sha256,'94e1579291679416d0200b5011f64866031c35babd1b61932dbc360b73dfd3d6');
});
