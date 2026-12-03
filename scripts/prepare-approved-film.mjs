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
