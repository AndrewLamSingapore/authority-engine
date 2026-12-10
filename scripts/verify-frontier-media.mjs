import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const root=new URL('../public/cinematic-assets/',import.meta.url);
for(const name of ['frontier-full.mp4','frontier-iphone-light.mp4','frontier-compatible.webm','frontier-captions.vtt','frontier-media-receipt.json']) assert.equal(existsSync(new URL(name,root)),false,'Retired asset still present: '+name);
console.log('Retired film assets absent');

import { createHash } from 'node:crypto';
const release=new URL('living-frontier-20261210/',root);const receipt=JSON.parse(readFileSync(new URL('receipt.json',release),'utf8'));assert.equal(receipt.frames,2087);for(const name of ['film.mp4','film-480p.mp4','captions.vtt','poster.jpg']){const data=readFileSync(new URL(name,release));assert.equal(data.length,receipt.files[name].bytes);assert.equal(createHash('sha256').update(data).digest('hex'),receipt.files[name].sha256);}
console.log('New documentary asset integrity verified; retired paths remain absent');
