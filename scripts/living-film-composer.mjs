// LF-004: modular visual composer. Technical review only; no publication.
import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir, rename, rm } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { sceneIds } from './living-film-storyboard.mjs';

const digest=x=>createHash('sha256').update(x).digest('hex');
const hash=x=>digest(JSON.stringify(x));
const HEX=/^[a-f0-9]{64}$/;
const FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';
const recipes=[
 ['opening','Beyond Boundaries','A journey of observation and learning','0x203a51'],
 ['operations','Practical operations','Questions grounded in experience','0x2f4450'],
 ['learning','Learning by building','Engineering through practice','0x35495d'],
 ['living-water','VELYQUA','Intelligence for living water','0x14504f'],
 ['accountable-intelligence','ORQEVIA','Accountability and governed intelligence','0x39465c'],
 ['discovery','THE PORTAL','Questions and competing hypotheses','0x51485e'],
 ['imagined-worlds','Living Worlds','Stories shaped by choices','0x4a3d5a'],
 ['genesis','Project Genesis','History, research and curiosity','0x594739'],
 ['continuity','Authority Engine','Connecting work and evidence','0x2b4759'],
 ['closing','The Living Intelligence Frontier','Keep learning. Keep exploring.','0x203a51']
];
export const profile=Object.freeze({version:1,width:640,height:360,fps:24,scene_frames:144,transition_frames:12,codec:'h264',audio:'not-yet-integrated'});
export function planComposition(board,environment){
 if(board?.schema!==1||board.publication_authorized!==false||!Array.isArray(board.scenes)||!Array.isArray(board.unmapped)||board.scenes.length!==sceneIds.length)throw Error('Invalid or unauthorized storyboard');
 if(!environment||!HEX.test(environment.font_sha256)||!HEX.test(environment.renderer_sha256)||typeof environment.ffmpeg!=='string'||!environment.ffmpeg)throw Error('Unpinned rendering environment');
 const modules=board.scenes.map((scene,i)=>{
   const [id,title,subtitle,color]=recipes[i];
   if(scene.id!==id||id!==sceneIds[i]||!HEX.test(scene.dependency_hash)||scene.publication_authorized!==false||scene.narration!==null)throw Error('Invalid storyboard scene: '+id);
   const recipe={id,title,subtitle,color,profile};
   const cache_key=hash({recipe,environment,source_dependency:scene.dependency_hash});
   const start_frame=i*(profile.scene_frames-profile.transition_frames);
   return {id,recipe,source_dependency:scene.dependency_hash,cache_key,start_frame,end_frame:start_frame+profile.scene_frames,asset:cache_key+'.mp4',audio:null};
 });
 const transitions=modules.slice(1).map((m,i)=>({from:modules[i].id,to:m.id,start_frame:m.start_frame,frames:profile.transition_frames,type:'crossfade-planned'}));
 return {schema:1,title:'Beyond Boundaries — The Living Intelligence Frontier',purpose:'abstract technical visual rehearsal, not the final documentary',profile,environment,modules,transitions,total_frames:modules.at(-1).end_frame,unmapped_count:board.unmapped.length,publication_authorized:false};
}

function run(command,args){
 const r=spawnSync(command,args,{encoding:'utf8',timeout:120000,maxBuffer:4*1024*1024});
 if(r.error||r.status!==0)throw Error(command+' failed: '+(r.error?.message||r.stderr||'unknown').slice(-1800));
 return r.stdout;
}
async function environment(){
 return {ffmpeg:run('ffmpeg',['-version']).split('\n')[0],font_sha256:digest(await readFile(FONT)),renderer_sha256:digest(await readFile(new URL(import.meta.url)))};
}
function inspect(path){
 const data=JSON.parse(run('ffprobe',['-v','error','-show_entries','stream=codec_name,codec_type,width,height,r_frame_rate,nb_frames:format=duration','-of','json',path]));
 const v=data.streams?.[0];
 if(data.streams?.length!==1||v.codec_type!=='video'||v.codec_name!==profile.codec||v.width!==profile.width||v.height!==profile.height||v.r_frame_rate!==profile.fps+'/1'||Number(v.nb_frames)!==profile.scene_frames||Math.abs(Number(data.format.duration)-profile.scene_frames/profile.fps)>.05)throw Error('Scene media contract failed');
 return {frames:Number(v.nb_frames),duration_seconds:Number(data.format.duration),width:v.width,height:v.height,codec:v.codec_name};
}
async function checkCached(path,receiptPath,module){
 const receipt=JSON.parse(await readFile(receiptPath,'utf8'));
 if(receipt.cache_key!==module.cache_key||receipt.sha256!==digest(await readFile(path)))throw Error('Cache integrity mismatch');
 return inspect(path);
}
export async function renderModules(board,outDir,priorDir=null){
 const env=await environment();
 const plan=planComposition(board,env);
 const dir=resolve(outDir);
 await mkdir(join(dir,'clips'),{recursive:true});
 const receipts=[];
 for(const module of plan.modules){
   const name=module.asset;
   const path=join(dir,'clips',name);
   const receiptPath=path+'.json';
   const {title,subtitle,color}=module.recipe;
   let reused=false;
   try{
     const source=join(resolve(priorDir||dir),'clips',name);
     await checkCached(source,source+'.json',module);
     if(source!==path)await writeFile(path,await readFile(source));
     reused=true;
   }catch{
     const temporary=path+'.tmp.mp4';
     const filter=[
       'drawtext=fontfile='+FONT+':text=\''+title+'\':expansion=none:fontsize=28:fontcolor=white:x=(w-tw)/2:y=(h-th)/2-18',
       'drawtext=fontfile='+FONT+':text=\''+subtitle+'\':expansion=none:fontsize=15:fontcolor=0xd3e1e8:x=(w-tw)/2:y=h/2+30',
       'format=yuv420p'
     ].join(',');
     try{
       run('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','lavfi','-i','gradients=s=640x360:r=24:c0=0x07131e:c1='+color+':x0=0:y0=0:x1=640:y1=360:seed=1:speed=0.02:d=6','-vf',filter,'-frames:v',String(profile.scene_frames),'-an','-c:v','libx264','-preset','fast','-crf','23','-threads','2','-movflags','+faststart',temporary]);
       inspect(temporary);await rename(temporary,path);
     }finally{await rm(temporary,{force:true});}
   }
   const media=inspect(path);
   const receipt={cache_key:module.cache_key,sha256:digest(await readFile(path)),media,publication_authorized:false};
   await writeFile(receiptPath,JSON.stringify(receipt,null,2)+'\n');
   receipts.push({id:module.id,asset:name,reused,...receipt});
 }
 const result={...plan,receipts,rendered:receipts.filter(x=>!x.reused).length,reused:receipts.filter(x=>x.reused).length};
 await writeFile(join(dir,'composition.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});
 return result;
}
async function main(){
 const [boardFile,outDir,priorDir]=process.argv.slice(2);
 if(!boardFile||!outDir)throw Error('Usage: node scripts/living-film-composer.mjs <storyboard.json> <output-directory> [prior-artifact-directory]');
 const result=await renderModules(JSON.parse(await readFile(boardFile,'utf8')),outDir,priorDir);
 console.log('Review modules: '+result.rendered+' rendered, '+result.reused+' reused. No publication.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)main().catch(e=>{console.error(e.message);process.exitCode=1;});
