// LF-005: one review-only voice track, independent speech modules and measured cue timing.
import { createHash } from 'node:crypto';
import { readFile,writeFile,mkdir,rm } from 'node:fs/promises';
import { resolve,join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { sceneIds } from './living-film-storyboard.mjs';
const lines=[
 'Every journey begins with a question worth exploring.',
 'Experience turns practical problems into questions we can examine.',
 'Learning becomes meaningful when we build and test.',
 'Living water invites closer observation and thoughtful care.',
 'Intelligence should be accountable, bounded, and open to examination.',
 'Curiosity leads to connections, questions, and competing hypotheses.',
 'Imagined worlds give us space to explore our choices.',
 'History and the cosmos invite us to keep questioning.',
 'Evidence connects these different paths into one evolving journey.',
 'Keep learning, keep exploring, and look beyond the boundaries.'
];
const sha=x=>createHash('sha256').update(x).digest('hex');
const hash=x=>sha(JSON.stringify(x));
function run(cmd,args,input){
 const p=spawnSync(cmd,args,{input,encoding:'utf8',timeout:120000,maxBuffer:4*1024*1024});
 if(p.error||p.status!==0)throw Error(cmd+' failed: '+(p.error?.message||p.stderr||'unknown').slice(-1200));
 return p.stdout;
}
export function planNarration(composition,voice){
 if(composition?.schema!==1||composition.publication_authorized!==false||composition.modules?.length!==sceneIds.length||composition.profile?.fps!==24||composition.total_frames!==1332)throw Error('Invalid review composition');
 if(!voice||!['espeak-timing-only','piper-neural-audition'].includes(voice.engine)||typeof voice.fingerprint!=='string'||!voice.fingerprint)throw Error('Invalid voice identity');
 return {schema:1,voice,total_frames:composition.total_frames,fps:24,sample_rate:48000,editorial_status:'thematic-draft-no-current-milestone-claims',publication_authorized:false,scenes:composition.modules.map((m,i)=>{
   const start=i*132, end=start+144;
   if(m.id!==sceneIds[i]||m.start_frame!==start||m.end_frame!==end)throw Error('Unexpected scene timeline');
   const text=lines[i];
   return {id:m.id,text,start_frame:start+6,deadline_frame:end-18,cache_key:hash({text,voice,sample_rate:48000,processing:'highpass-75-peak-guard-v1'}),source_dependency:m.source_dependency};
 })};
}
function seconds(path){
 const p=JSON.parse(run('ffprobe',['-v','error','-show_entries','stream=codec_name,codec_type,sample_rate,channels,duration','-of','json',path]));
 const s=p.streams?.[0];
 if(p.streams?.length!==1||s.codec_name!=='pcm_s16le'||s.sample_rate!=='48000'||s.channels!==1||!Number.isFinite(+s.duration)||+s.duration<=0)throw Error('Invalid speech PCM');
 return +s.duration;
}
export function timestamp(frame,fps=24){
 const ms=Math.round(frame*1000/fps), h=Math.floor(ms/3600000),m=Math.floor(ms/60000)%60,s=Math.floor(ms/1000)%60;
 return [h,m,s].map(x=>String(x).padStart(2,'0')).join(':')+'.'+String(ms%1000).padStart(3,'0');
}
export function captions(plan,receipts){
 if(receipts.length!==plan.scenes.length)throw Error('Missing speech receipt');
 let end=0;
 return 'WEBVTT\n\n'+plan.scenes.map((s,i)=>{
   const r=receipts[i],stop=s.start_frame+Math.ceil(r.seconds*plan.fps);
   if(r.id!==s.id||!Number.isFinite(r.seconds)||r.seconds<=0||s.start_frame<end||stop>s.deadline_frame)throw Error('Speech exceeds scene window: '+s.id);
   end=stop;
   return timestamp(s.start_frame)+' --> '+timestamp(stop)+'\n'+s.text+'\n';
 }).join('\n');
}
async function voiceIdentity(model,license){
 const renderer_sha256=sha(await readFile(new URL(import.meta.url)));
 const ffmpeg=run('ffmpeg',['-version']).split('\n')[0];
 if(!model)return {engine:'espeak-timing-only',fingerprint:run('espeak-ng',['--version']).trim(),voice:'en-gb',speed:165,renderer_sha256,ffmpeg};
 if(!license||!model.endsWith('.onnx'))throw Error('A local ONNX model and its license file are required');
 const version=run('python3',['-c','import importlib.metadata as m; print(m.version("piper-tts"))']).trim();
 return {engine:'piper-neural-audition',fingerprint:version,model_sha256:sha(await readFile(model)),config_sha256:sha(await readFile(model+'.json')),license_sha256:sha(await readFile(license)),renderer_sha256,ffmpeg};
}
async function main(){
 const [compositionFile,outputDir,priorDir,model,license]=process.argv.slice(2);
 if(!compositionFile||!outputDir)throw Error('Usage: node scripts/living-film-narration.mjs composition.json output-dir [prior-dir] [local-model.onnx license-file]');
 const voice=await voiceIdentity(model,license);
 const plan=planNarration(JSON.parse(await readFile(compositionFile,'utf8')),voice);
 const out=resolve(outputDir), clips=join(out,'speech');await mkdir(clips,{recursive:true});
 const receipts=[];
 for(const s of plan.scenes){
   const name=s.cache_key+'.wav',path=join(clips,name),raw=path+'.raw.wav';let reused=false;
   if(priorDir)try{
     const prior=join(resolve(priorDir),'speech',name),receipt=JSON.parse(await readFile(prior+'.json','utf8')),bytes=await readFile(prior);
     if(receipt.cache_key!==s.cache_key||receipt.sha256!==sha(bytes))throw Error('Cache mismatch');
     seconds(prior);if(prior!==path)await writeFile(path,bytes);reused=true;
   }catch{}
   if(!reused)try{
     if(model)run('python3',['-m','piper_tts','-m',resolve(model),'-f',raw,'--',s.text]);
     else run('espeak-ng',['-v','en-gb','-s','165','-w',raw,s.text]);
     run('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',raw,'-af','highpass=f=75,alimiter=limit=0.8:level=false','-ac','1','-ar','48000','-c:a','pcm_s16le',path]);
   }finally{await rm(raw,{force:true})}
   const duration=seconds(path);
   if(s.start_frame+Math.ceil(duration*24)>s.deadline_frame)throw Error('Retake or shorten speech; no hard truncation: '+s.id);
   const measurement=spawnSync('ffmpeg',['-hide_banner','-i',path,'-af','volumedetect','-f','null','-'],{encoding:'utf8',timeout:30000});
   const peak=Number(measurement.stderr?.match(/max_volume: (-?[\d.]+) dB/)?.[1]);
   if(measurement.status!==0||!Number.isFinite(peak)||peak< -45||peak> -0.5)throw Error('Silent or clipping speech: '+s.id);
   const receipt={id:s.id,cache_key:s.cache_key,asset:name,sha256:sha(await readFile(path)),seconds:duration,peak_dbfs:peak,reused};
   await writeFile(path+'.json',JSON.stringify(receipt,null,2)+'\n');receipts.push(receipt);
 }
 await writeFile(join(out,'captions.vtt'),captions(plan,receipts),{flag:'wx'});
 await writeFile(join(out,'narration.json'),JSON.stringify({...plan,receipts,rendered:receipts.filter(x=>!x.reused).length,reused:receipts.filter(x=>x.reused).length,human_listening_acceptance:'pending',voice_rights_acceptance:'pending'},null,2)+'\n',{flag:'wx'});
 console.log('Review-only narration: '+receipts.length+' clips, '+receipts.filter(x=>x.reused).length+' reused; human listening pending.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)main().catch(e=>{console.error(e.message);process.exitCode=1;});
