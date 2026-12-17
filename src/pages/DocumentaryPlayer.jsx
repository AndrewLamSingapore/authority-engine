import { useEffect, useRef, useState } from 'react';
import release from '../data/living-film-release.json';

const root='/cinematic-assets/living-frontier-20261210/';
const titles=['Opening','Maxwell','Learning','VELYQUA','ORQEVIA','The Portal','Living Worlds','Sky Tablet','Authority Engine','Closing'];
const selectedLanguage=el=>el?Array.from(el.textTracks).find(t=>['captions','subtitles'].includes(t.kind)&&t.mode==='showing')?.language??null:'en';
export default function DocumentaryPlayer(){
 const v=useRef(null), pending=useRef(null), playStart=useRef(null);
 function clearPlayStart(){
  if(playStart.current){clearTimeout(playStart.current.timer);playStart.current=null;}
 }
 const [playing,setPlaying]=useState(false);
 const [activated,setActivated]=useState(false);
 const playerDetails=useRef(null);
 function openPlayer(){if(playerDetails.current)playerDetails.current.open=true;setActivated(true);}
 const [quality,setQuality]=useState('480p'),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 const [unavailable,setUnavailable]=useState(false),[localUrl,setLocalUrl]=useState('');
 const recovery=useRef({controller:null,url:null});
 const file=quality==='720p'?'film.mp4':'film-mobile.mp4';
 useEffect(()=>{
  const r=recovery.current;
  return ()=>{clearPlayStart();r.controller?.abort();if(r.url)URL.revokeObjectURL(r.url);};
 },[]);
 function releaseLocal(){
  const r=recovery.current;
  if(r.url){URL.revokeObjectURL(r.url);r.url=null;}
  setLocalUrl('');
 }
 async function recover(){
  if(recovery.current.controller)return;
  clearPlayStart();
  const r=recovery.current, controller=new AbortController();
  r.controller=controller;
  const timer=setTimeout(()=>controller.abort(),45000);
  const el=v.current;
  el?.pause();
  pending.current={time:el?.currentTime||0,playing:false,previous:quality,captionLanguage:selectedLanguage(el)};
  setBusy(true);setMessage('Loading a verified local copy of the film…');
  try{
   const response=await fetch(root+file,{signal:controller.signal,cache:'no-store'});
   if(response.status!==200||!response.headers.get('content-type')?.startsWith('video/mp4'))throw new Error('Invalid media response');
   const bytes=await response.arrayBuffer();
   if(bytes.byteLength!==release.files[file].bytes)throw new Error('Incomplete media');
   const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
   if(hash!==release.files[file].sha256)throw new Error('Media verification failed');
   if(controller.signal.aborted)throw new Error('Timed out');
   releaseLocal();
   r.url=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}));
   setLocalUrl(r.url);setUnavailable(false);
   setMessage('Film loaded. Press play to watch.');
  }catch{
   if(r.controller===controller&&!controller.signal.aborted) setMessage('Could not load the film. Try again or open the direct video in Safari.');
   else if(r.controller===controller) setMessage('Film loading timed out. Try again or open the direct video in Safari.');
   pending.current=null;setBusy(false);setUnavailable(true);
  }finally{
   clearTimeout(timer);
   if(r.controller===controller)r.controller=null;
  }
 }
 function switchQuality(e){
  const q=e.target.value;if(q===quality||busy||!v.current)return;
  const el=v.current;
  clearPlayStart();
  pending.current={time:el.currentTime,playing:!el.paused,previous:quality,captionLanguage:selectedLanguage(el)};
  el.pause();releaseLocal();setUnavailable(false);setBusy(true);setQuality(q);setMessage('Changing video quality…');
 }
 function loaded(){
  const el=v.current;const p=pending.current;if(!p||!el)return;
  if(el.readyState>=1){el.currentTime=Math.min(p.time,el.duration||p.time);for(const t of el.textTracks)if(['captions','subtitles'].includes(t.kind))t.mode=t.language===p.captionLanguage?'showing':'disabled';}
  pending.current=null;setBusy(false);setUnavailable(false);setMessage(localUrl?'Film loaded. Press play to watch.':'');
  if(p.playing)el.play().catch(()=>setMessage('Press play to resume.'));
 }
 function seek(t){
  const el=v.current;
  if(!el){pending.current={time:t,playing:false,previous:quality,captionLanguage:'en'};openPlayer();return;}
  openPlayer();
  if(pending.current){pending.current.time=t;return;}
  if(unavailable){setMessage('Load the film using the recovery button before selecting a chapter.');return;}
  if(el.readyState>=1){el.currentTime=t;setMessage('');}
  else{pending.current={time:t,playing:false,previous:quality,captionLanguage:selectedLanguage(el)};el.load();}
 }
 function failed(){
  clearPlayStart();
  if(recovery.current.controller)return;
  v.current?.pause();setPlaying(false);
  const p=pending.current;if(p&&p.previous!==quality){releaseLocal();setQuality(p.previous);pending.current={...p,previous:p.previous};setMessage('Quality unavailable; restoring the previous version.');return;}
  pending.current=null;setBusy(false);setUnavailable(true);setMessage('Playback could not continue. Retry or open the MP4 directly.');
 }
 function requestPlay(){
  const el=v.current;
  if(!el||busy||unavailable)return;
  if(!el.paused){clearPlayStart();el.pause();return;}
  clearPlayStart();
  setMessage('');
  const start={timer:null};
  playStart.current=start;
  start.timer=setTimeout(()=>{
   if(playStart.current===start&&v.current===el)failed();
  },15000);
  const attempt=el.play();
  attempt.then(()=>{
   if(playStart.current===start)clearPlayStart();
  },error=>{
   if(playStart.current!==start||v.current!==el)return;
   clearPlayStart();
   if(error.name==='NotAllowedError')setMessage('Playback is blocked here. Use the video controls or open the MP4 directly.');
   else if(error.name!=='AbortError'||el.error)failed();
  });
 }
 function onPlay(){setPlaying(true);}
 function onPause(){clearPlayStart();setPlaying(false);}
 // Bound requested quality changes and verified-copy metadata, not idle viewing.
 useEffect(()=>{
  if(!busy||!pending.current||recovery.current.controller)return;
  const el=v.current;
  const deadline=setTimeout(()=>{
   if(v.current===el&&el?.readyState<1)failed();
  },20000);
  return ()=>clearTimeout(deadline);
 },[file,localUrl,busy]); // eslint-disable-line react-hooks/exhaustive-deps
 return <div className="living-film" aria-label="Beyond Boundaries documentary">
  <a className="living-film-watch" style={{display:'flex',alignItems:'center',justifyContent:'center',minHeight:48,padding:'12px 16px',boxSizing:'border-box',background:'#ddc292',color:'#171717',borderRadius:8,fontWeight:700,textDecoration:'none',textAlign:'center'}} href={root+'film-mobile.mp4'}>Watch film directly · 3.7 MB</a>
  <details ref={playerDetails} onToggle={e=>{if(e.currentTarget.open)setActivated(true);else {clearPlayStart();v.current?.pause();}}}><summary>Watch in this page</summary>
  <p>If embedded playback is unavailable, use the direct film link above.</p>
  <button type="button" onClick={unavailable?recover:requestPlay} disabled={busy||!activated}>{busy?'Loading film…':unavailable?'Retry playback · load '+(quality==='720p'?'7.5':'3.7')+' MB':playing?'Pause film':'Play film'}</button>
  {activated&&<video ref={v} key={localUrl||file} controls playsInline preload="metadata" poster={root+'poster.jpg'} width="1280" height="720" src={localUrl||root+file} onLoadedMetadata={loaded} onPlay={onPlay} onPause={onPause} onEnded={onPause} onWaiting={()=>setMessage('Buffering film…')} onPlaying={()=>{clearPlayStart();setMessage('');}} onError={failed} aria-label="Beyond Boundaries — The Living Intelligence Frontier">
   <track kind="captions" srcLang="en" label="English" src={root+'captions.vtt'} default />
   <track kind="subtitles" srcLang="zh-CN" label="简体中文" src={root+'captions.zh-CN.vtt'} />
  </video>}
  <p role="status" aria-live="polite">{message}</p>
  <div className="living-film-direct"><a href={root+'film-mobile.mp4'}>▶ Watch directly · 3.7 MB</a><a href="/watch-beyond-boundaries.html">Simple video page</a></div>
  </details>
  <details><summary>Chapters and transcript</summary><nav aria-label="Film chapters" className="living-film-chapters">{release.timeline.map((s,i)=><button key={s.scene} type="button" onClick={()=>seek(s.start)}>{Math.floor(s.start/60)}:{String(Math.floor(s.start%60)).padStart(2,'0')} · {titles[i]}</button>)}</nav>{release.timeline.map((s,i)=><section key={s.scene}><h3>{titles[i]}</h3><p>{s.sentences.join(' ')}</p></section>)}</details>
  <details onToggle={e=>{if(e.currentTarget.open)openPlayer();}}><summary>Playback options</summary>
  {!unavailable&&<button type="button" disabled={busy} onClick={recover}>{busy?'Loading film…':'Load verified local copy · '+(quality==='720p'?'7.5':'3.7')+' MB'}</button>}
  <div className="living-film-controls"><label>Video quality <select value={quality} onChange={switchQuality} disabled={busy}><option value="480p">480p · mobile compatible</option><option value="720p">720p · standard</option></select></label><a href={root+'film-mobile.mp4'} download>Download 480p</a><a href={root+'film.mp4'} download>Download 720p</a></div>
  </details>
  <details><summary>Footage credits and evidence boundaries</summary><p>Actual application demonstrations with invented or isolated test inputs. Third-party contextual footage is not Andrew's own operations or aquarium. Generic synthetic narration is not Andrew's voice. Original procedural soundtrack. Public preview; direct mobile playback has been tested on one physical iPhone. Embedded playback and independent audience acceptance remain unverified.</p>{release.credits.map(c=><p key={c.url}><a href={c.url}>{c.source}</a> — {c.author}. <a href={c.license}>Licence</a>. {c.changes}.</p>)}<a href={root+'receipt.json'}>Media provenance and hashes</a>{' · '}<a href={root+'mobile-receipt.json'}>Mobile encoding receipt</a>{' · '}<a href={root+'captions.zh-CN.vtt'}>Simplified Chinese subtitle file</a></details>
 </div>;
}
