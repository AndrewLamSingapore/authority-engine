import { useEffect, useRef, useState } from 'react';
import release from '../data/living-film-release.json';

const root='/cinematic-assets/living-frontier-20261210/';
const titles=['Opening','Maxwell','Learning','VELYQUA','ORQEVIA','The Portal','Living Worlds','Sky Tablet','Authority Engine','Closing'];
export default function DocumentaryPlayer(){
 const v=useRef(null), pending=useRef(null);
 const [quality,setQuality]=useState('480p'),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 const [recovery,setRecovery]=useState(false),[localSource,setLocalSource]=useState('');
 const downloadController=useRef(null);
 const file=quality==='720p'?'film.mp4':'film-480p.mp4';
 useEffect(()=>()=>{downloadController.current?.abort();},[]);
 useEffect(()=>()=>{if(localSource)URL.revokeObjectURL(localSource);},[localSource]);
 function retry(){
  const el=v.current;if(!el||busy)return;
  setMessage('Retrying playback…');el.load();
  el.play().catch(()=>{setRecovery(true);setMessage('Press play again or load the complete video below.');});
 }
 async function loadFullVideo(){
  if(busy||!v.current)return;
  const el=v.current,controller=new AbortController();
  const position={time:Number.isFinite(el.currentTime)?el.currentTime:0,playing:false,previous:quality,caption:Array.from(el.textTracks).some(t=>t.kind==='captions'&&t.mode==='showing')};
  downloadController.current=controller;setBusy(true);setMessage('Loading the complete video…');
  let timedOut=false;
  const timeout=setTimeout(()=>{timedOut=true;controller.abort();},30000);
  try{
   const response=await fetch(root+file,{signal:controller.signal,cache:'no-store'});
   const expected=quality==='720p'?7485393:3804105;
   if(!response.ok||!/^video\\/mp4(?:;|$)/i.test(response.headers.get('content-type')||''))throw new Error('Invalid video response');
   const blob=await response.blob();
   if(blob.size!==expected)throw new Error('Incomplete video');
   if(controller.signal.aborted)return;
   pending.current=position;
   setLocalSource(URL.createObjectURL(blob));
   setBusy(false);setMessage('Video loaded. Press play to start.');
  }catch{
   if(!controller.signal.aborted||timedOut){setBusy(false);setRecovery(true);setMessage('The complete video could not load. Try the direct MP4 in Safari or download it.');}
  }finally{
   clearTimeout(timeout);
   if(downloadController.current===controller)downloadController.current=null;
  }
 }
 function switchQuality(e){
  const q=e.target.value;if(q===quality||busy||!v.current)return;
  const el=v.current;
  pending.current={time:el.currentTime,playing:!el.paused,previous:quality,caption:Array.from(el.textTracks).find(t=>t.kind==='captions'&&t.mode==='showing')!==undefined};
  el.pause();setLocalSource('');setRecovery(false);setBusy(true);setQuality(q);setMessage('Changing video quality…');
 }
 function loaded(){
  const el=v.current;const p=pending.current;if(!p||!el)return;
  if(el.readyState>=1){el.currentTime=Math.min(p.time,el.duration||p.time);for(const t of el.textTracks)if(t.kind==='captions')t.mode=p.caption?'showing':'disabled';}
  pending.current=null;setBusy(false);setMessage(localSource?'Video loaded. Press play to start.':'');
  if(p.playing)el.play().catch(()=>setMessage('Press play to resume.'));
 }
 function seek(t){
  const el=v.current;if(!el)return;
  if(pending.current){pending.current.time=t;return;}
  if(el.readyState>=1){el.currentTime=t;setMessage('');}
  else{pending.current={time:t,playing:false,previous:quality,caption:true};el.load();}
 }
 function failed(){
  if(downloadController.current)return;
  const p=pending.current;if(p&&p.previous!==quality){setQuality(p.previous);pending.current={...p,previous:p.previous};setMessage('Quality unavailable; restoring the previous version.');return;}
  pending.current=null;setBusy(false);setRecovery(true);setMessage('Playback did not start. Retry or load the complete video without streaming.');
 }
 return <div className="living-film" aria-label="Beyond Boundaries documentary">
  <div className="living-film-direct"><a className="living-film-watch" href={root+'film-480p.mp4'}>▶ Watch directly · 3.8 MB</a><a href="/watch-beyond-boundaries.html">Simple video page</a><p>On iPhone or if the player stays on its poster, use Watch directly to open the MP4 in your browser. English captions are available in the player below.</p></div>
  <video ref={v} key={file} controls playsInline preload="metadata" poster={root+'poster.jpg'} width="1280" height="720" src={localSource||root+file} onLoadedMetadata={loaded} onPlaying={()=>{setRecovery(false);setMessage('');}} onStalled={()=>{if(!busy)setRecovery(true);}} onError={failed} aria-label="Beyond Boundaries — The Living Intelligence Frontier">
   <track kind="captions" srcLang="en" label="English" src={root+'captions.vtt'} default />
  </video>
  <div className="living-film-controls"><label>Video quality <select value={quality} onChange={switchQuality} disabled={busy}><option value="480p">480p · lower bandwidth</option><option value="720p">720p · standard</option></select></label><a href={root+'film-480p.mp4'} download>Download 480p</a><a href={root+'film.mp4'} download>Download 720p</a></div>
  {recovery&&<div className="living-film-controls" aria-label="Playback recovery"><button type="button" disabled={busy} onClick={retry}>Retry playback</button><button type="button" disabled={busy} onClick={loadFullVideo}>Load complete video · {quality==='720p'?'7.5':'3.8'} MB</button><p>Alternatively, open this page in Safari using your in-app browser menu.</p></div>}
  <p role="status" aria-live="polite">{message}</p>
  <details><summary>Chapters and transcript</summary><nav aria-label="Film chapters" className="living-film-chapters">{release.timeline.map((s,i)=><button key={s.scene} type="button" onClick={()=>seek(s.start)}>{Math.floor(s.start/60)}:{String(Math.floor(s.start%60)).padStart(2,'0')} · {titles[i]}</button>)}</nav>{release.timeline.map((s,i)=><section key={s.scene}><h3>{titles[i]}</h3><p>{s.sentences.join(' ')}</p></section>)}</details>
  <details><summary>Footage credits and evidence boundaries</summary><p>Actual application demonstrations with invented or isolated test inputs. Third-party contextual footage is not Andrew's own operations or aquarium. Generic synthetic narration is not Andrew's voice. Original procedural soundtrack. Public preview; independent viewer and physical-device acceptance remain outstanding.</p>{release.credits.map(c=><p key={c.url}><a href={c.url}>{c.source}</a> — {c.author}. <a href={c.license}>Licence</a>. {c.changes}.</p>)}<a href={root+'receipt.json'}>Media provenance and hashes</a></details>
 </div>;
}
