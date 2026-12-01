// One-time release capture of the authenticated account's public GitHub avatar.
import fs from 'node:fs/promises';
import { createCanvas, loadImage } from 'canvas';
import { createHash } from 'node:crypto';
const url='https://avatars.githubusercontent.com/u/313231443?v=4&s=460';
const response=await fetch(url,{signal:AbortSignal.timeout(20000),redirect:'error'});
if(!response.ok||!response.headers.get('content-type')?.startsWith('image/')) throw new Error('Public GitHub avatar unavailable');
const bytes=Buffer.from(await response.arrayBuffer());
if(bytes.length<1000||bytes.length>2000000)throw new Error('Unexpected avatar size');
const source=await loadImage(bytes);
if(source.width<100||source.height<100)throw new Error('Unexpected avatar dimensions');
const canvas=createCanvas(460,460),ctx=canvas.getContext('2d'),side=Math.min(source.width,source.height);
ctx.drawImage(source,(source.width-side)/2,(source.height-side)/2,side,side,0,0,460,460);
const png=canvas.toBuffer('image/png');
await fs.writeFile('public/andrew-lam-profile.png',png);
const encoded=png.toString('base64');
console.log('PUBLIC_AVATAR_SHA256 '+createHash('sha256').update(png).digest('hex')+' '+png.length);
for(let i=0;i<encoded.length;i+=1200)console.log('PUBLIC_AVATAR_CHUNK '+String(i/1200).padStart(4,'0')+' '+encoded.slice(i,i+1200));
