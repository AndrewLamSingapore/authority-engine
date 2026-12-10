// LF-007 technical integration only. Never publishes to public/.
import {createHash} from 'node:crypto';
import {readFile,writeFile,realpath,rename,rm} from 'node:fs/promises';
import {resolve,join,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {sceneIds} from './living-film-storyboard.mjs';
const hash=b=>createHash('sha256').update(b).digest('hex');
const hex=/^[a-f0-9]{64}$/;
export function integrationPlan(c) {
 if(c?.schema!==1||c.publication_authorized!==false||c.unmapped_count!==0||c.profile?.fps!==24||c.profile?.width!==640||c.profile?.height!==360||c.profile?.scene_frames!==144||c.profile?.transition_frames!==12||c.modules?.length!==sceneIds.length||c.receipts?.length!==sceneIds.length)throw Error('Unqualified composition');
 const modules=c.modules.map((m,i)=>{
   const r=c.receipts[i];
   if(m.id!==sceneIds[i]||m.start_frame!==132*i||m.end_frame!==132*i+144||!hex.test(m.cache_key)||m.asset!==m.cache_key+'.mp4'||r.id!==m.id||r.asset!==m.asset||r.cache_key!==m.cache_key||!hex.test(r.sha256)||r.publication_authorized!==false)throw Error('Invalid module receipt');
   return {asset:m.asset,sha256:r.sha256};
 });
 const totalFrames=132*(modules.length-1)+144;
 if(c.total_frames!==totalFrames)throw Error('Timeline mismatch');
 const filters=modules.map((_,i)=>'['+i+':v]fps=24,format=yuv420p,settb=AVTB,setpts=PTS-STARTPTS[v'+i+']');
 for(let i=1;i<modules.length;i++) filters.push('['+(i===1?'v0':'x'+(i-1))+'][v'+i+']xfade=transition=fade:duration=0.5:offset='+((132*i)/24)+'[x'+i+']');
 return {modules,totalFrames,duration:totalFrames/24,filter:filters.join(';'),output:'x'+(modules.length-1)};
}
function run(command,args){
 const r=spawnSync(command,args,{encoding:'utf8',timeout:240000,maxBuffer:4*1024*1024});
 if(r.error||r.status!==0)throw Error(command+' failed: '+(r.error?.message||r.stderr||'unknown').slice(-2000));
 return r.stdout;
}
export async function assemble(directory){
 const dir=await realpath(resolve(directory));
 // Restrict output to the evidence directory, never the site's build or public assets.
 if(!['living-film-evidence','living-film-review'].includes(basename(dir)))throw Error('Use a designated review directory');
 const plan=integrationPlan(JSON.parse(await readFile(join(dir,'composition.json'),'utf8')));
 const inputs=[];
 for(const m of plan.modules){
   const expected=join(dir,'clips',m.asset),actual=await realpath(expected);
   if(actual!==expected||hash(await readFile(actual))!==m.sha256)throw Error('Module provenance mismatch');
   inputs.push('-i',actual);
 }
 const target=join(dir,'continuous-review.mp4'),tmp=join(dir,'continuous-review.tmp.mp4');
 try{
   run('ffmpeg',['-hide_banner','-loglevel','error','-y','-filter_complex_threads','1',...inputs,'-filter_complex',plan.filter,'-map','['+plan.output+']','-an','-r','24','-pix_fmt','yuv420p','-c:v','libx264','-threads','2','-preset','fast','-crf','23','-movflags','+faststart','-frames:v',String(plan.totalFrames),tmp]);
   const p=JSON.parse(run('ffprobe',['-v','error','-show_entries','stream=codec_type,codec_name,width,height,r_frame_rate,nb_frames:format=duration','-of','json',tmp]));
   const v=p.streams?.[0];
   if(p.streams?.length!==1||v.codec_type!=='video'||v.codec_name!=='h264'||v.width!==640||v.height!==360||v.r_frame_rate!=='24/1'||Number(v.nb_frames)!==plan.totalFrames||Math.abs(Number(p.format.duration)-plan.duration)>.05)throw Error('Integrated media contract failed');
   run('ffmpeg',['-v','error','-xerror','-i',tmp,'-f','null','-']);
   const receipt={schema:1,purpose:'silent abstract technical review cut; not the finished film',publication_authorized:false,audio:'absent',captions:'not integrated',frames:plan.totalFrames,duration_seconds:plan.duration,sha256:hash(await readFile(tmp)),full_decode:true,module_digests:plan.modules.map(m=>m.sha256)};
   await rename(tmp,target);
   await writeFile(join(dir,'continuous-review.json'),JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});
   console.log('Continuous review cut: '+receipt.duration_seconds+' seconds; silent; full decode passed; SHA-256 '+receipt.sha256);
   return receipt;
 }finally{await rm(tmp,{force:true});}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)assemble(process.argv[2]).catch(e=>{console.error(e.message);process.exitCode=1});
