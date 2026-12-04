import { readFile, writeFile, mkdir, rename, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const manifest=JSON.parse(await readFile(new URL('../src/data/approved-film.json',import.meta.url),'utf8'));
const dir=new URL('../public/cinematic-assets/',import.meta.url);
await mkdir(dir,{recursive:true});
for(const asset of manifest.assets){
 const target=new URL(asset.name,dir);
 const valid=bytes=>bytes.length===asset.bytes&&createHash('sha256').update(bytes).digest('hex')===asset.sha256;
 const existing=await readFile(target).catch(()=>null);
 if(existing&&valid(existing)){console.log('Verified cached approved film:',asset.name);continue;}
 const response=await fetch(asset.url,{signal:AbortSignal.timeout(90000),redirect:'error'});
 if(!response.ok)throw new Error('Approved film download failed: '+asset.name+' '+response.status);
 const bytes=Buffer.from(await response.arrayBuffer());
 if(!valid(bytes))throw new Error('Approved film integrity mismatch: '+asset.name);
 const temp=new URL(asset.name+'.tmp',dir);
 try{await writeFile(temp,bytes);await rename(temp,target)}finally{await rm(temp,{force:true})}
 console.log('Verified approved film:',asset.name);
}

// Verify the entire adaptive archive before extracting. Accept only the 103
// expected regular files, with no path traversal, symlinks or special entries.
const spec=manifest.adaptive;
const expected=new Set(['master.m3u8',...spec.heights.flatMap(h=>[h+'p.m3u8',...Array.from({length:spec.segmentsPerLevel},(_,i)=>h+'p_'+String(i).padStart(3,'0')+'.ts')])]);
const res=await fetch(spec.url,{signal:AbortSignal.timeout(90000),redirect:'error'});
if(!res.ok)throw new Error('Adaptive archive download failed: '+res.status);
const archive=Buffer.from(await res.arrayBuffer());
if(archive.length!==spec.archiveBytes||createHash('sha256').update(archive).digest('hex')!==spec.sha256)throw new Error('Adaptive archive integrity mismatch');
const target=new URL(spec.directory+'/',dir);
const entries=new Map();
for(let pos=0;pos+512<=archive.length;){
 const h=archive.subarray(pos,pos+512);
 if(h.every(n=>n===0))break;
 const name=h.subarray(0,100).toString('utf8').split('\0')[0];
 const sizeText=h.subarray(124,136).toString('ascii').replace(/\0/g,'').trim();
 const size=Number.parseInt(sizeText,8);
 if(!expected.has(name)||entries.has(name)||!['0','\0'].includes(String.fromCharCode(h[156]))||!Number.isSafeInteger(size)||size<1||pos+512+size>archive.length)throw new Error('Invalid adaptive archive entry '+name);
 entries.set(name,archive.subarray(pos+512,pos+512+size));
 pos+=512+Math.ceil(size/512)*512;
}
if(entries.size!==expected.size)throw new Error('Incomplete adaptive archive');
await rm(target,{recursive:true,force:true});await mkdir(target,{recursive:true});
for(const [name,bytes] of entries)await writeFile(new URL(name,target),bytes);
console.log('Verified adaptive archive:',entries.size,'files');
