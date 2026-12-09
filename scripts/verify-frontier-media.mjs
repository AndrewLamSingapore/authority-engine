import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const root=new URL('../public/cinematic-assets/',import.meta.url);
for(const name of ['frontier-full.mp4','frontier-iphone-light.mp4','frontier-compatible.webm','frontier-captions.vtt','frontier-media-receipt.json']) assert.equal(existsSync(new URL(name,root)),false,'Retired asset still present: '+name);
console.log('Retired film assets absent');
