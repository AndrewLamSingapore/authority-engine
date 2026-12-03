import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { chapters, invitations } from '../data/cinematic-journey.js';
import { growthTracks } from '../data/growth-programme.js';
import './cinematic-showcase.css';
const root='/cinematic-assets/';
const worlds=[{art:'ashen.webp',name:'The Ashen Gate',alt:'Four characters in a dark fantasy city'},{art:'neon.webp',name:'Neon After Midnight',alt:'Characters at a rain-soaked railway platform'},{art:'expedition.webp',name:'The Last Expedition',alt:'Expedition members in an underwater observatory'}];
const filmScenes=[
 {art:'portal.webp',title:'From experience to possibility',caption:'Operations, curiosity and a commitment to learning.'},
 {art:'velyqua.svg',brand:true,title:'VELYQUA',caption:'Observe living water. Explore better aquarium care.'},
 {art:'orqevia.png',brand:true,title:'ORQEVIA',caption:'Explore accountable, governed intelligence.'},
 {art:'portal.webp',title:'THE PORTAL',caption:'Connect ideas, questions and evidence.'},
 {art:'ashen.webp',title:'Living Worlds',caption:'Explore illustrated worlds shaped by choices.'},
 {art:'sky.webp',title:'Project Genesis',caption:'Explore research, education and our understanding of reality.'}
];
const sceneDuration=6500;
function CinematicPlayer(){
 const [index,setIndex]=useState(0),[playing,setPlaying]=useState(false);
 const scene=filmScenes[index];
 useEffect(()=>{
  if(!playing)return;
  const timer=window.setTimeout(()=>{
   if(index===filmScenes.length-1){setPlaying(false);return;}
   setIndex(index+1);
  },sceneDuration);
  return ()=>window.clearTimeout(timer);
 },[index,playing]);
 function select(next){setPlaying(false);setIndex(next);}
 function start(){if(index===filmScenes.length-1)setIndex(0);setPlaying(true);}
 return <section className="cine-section cine-player" id="cine-film" aria-labelledby="cine-film-title">
  <p className="cine-kicker">Six scenes · 39 seconds · illustrated motion story</p>
  <h2 id="cine-film-title">Explore the scenes.</h2>
  <p>A silent, interactive alternative to the film. Choose a chapter at your own pace. Illustrations and official symbols, not product footage.</p>
  <div className="cine-film-frame" data-playing={playing}>
   <img key={scene.art+'-'+index} className={scene.brand?'cine-film-brand':'cine-film-art'} src={root+scene.art} alt="" decoding="async"/>
   <div className="cine-film-caption" aria-live={playing?'off':'polite'}><span>Scene {index+1} of {filmScenes.length}</span><h3>{scene.title}</h3><p>{scene.caption}</p></div>
  </div>
  <div className="cine-film-progress" aria-hidden="true">{filmScenes.map((s,i)=><span key={s.title} data-current={i===index} data-complete={i<index}/>)}</div>
  <div className="cine-world-controls" role="group" aria-label="Cinematic playback">
   <button type="button" onClick={()=>select(Math.max(0,index-1))} disabled={index===0}>Previous scene</button>
   <button type="button" onClick={()=>playing?setPlaying(false):start()}>{playing?'Pause cinematic':index===filmScenes.length-1?'Replay cinematic':'Play cinematic'}</button>
   <button type="button" onClick={()=>select(Math.min(filmScenes.length-1,index+1))} disabled={index===filmScenes.length-1}>Next scene</button>
  </div>
  <div className="cine-world-controls" role="group" aria-label="Choose a cinematic scene">{filmScenes.map((s,i)=><button key={s.title} type="button" aria-pressed={index===i} onClick={()=>select(i)}>{i+1}. {s.title}</button>)}</div>
  <details className="cine-film-transcript"><summary>Read the scene transcript</summary><ol>{filmScenes.map(s=><li key={s.title}><strong>{s.title}:</strong> {s.caption}</li>)}</ol></details>
 </section>;
}
function Premiere(){
 const videoRef=useRef(null);
 const [error,setError]=useState(false),[playing,setPlaying]=useState(false);
 useEffect(()=>{
  const video=videoRef.current;
  if(!video)return;
  const hlsUrl=root+'hls/master.m3u8';
  const mp4Url=root+'authority-film-v2.mp4';
  let hls=null;
  let usingMp4=false;
  let usingWebm=false;
  let disposed=false;
  function fallbackToMp4(){
   if(disposed||usingMp4)return;
   usingMp4=true;
   const resume=!video.paused;
   if(hls){hls.destroy();hls=null;}
   setError(false);
   video.src=mp4Url;
   video.load();
   if(resume)video.play().catch(()=>setError(true));
  }
  function handleMediaError(){
   if(!usingMp4)fallbackToMp4();
   else if(!usingWebm){
    usingWebm=true;
    video.src=root+'authority-film-v2.webm';
    video.load();
   } else setError(true);
  }
  video.addEventListener('error',handleMediaError);
  if(video.canPlayType('application/vnd.apple.mpegurl')){
   video.src=hlsUrl;
  } else {
   import('hls.js').then(({default:Hls})=>{
    if(disposed||usingMp4)return;
    if(!Hls.isSupported()){fallbackToMp4();return;}
    hls=new Hls({capLevelToPlayerSize:true});
    hls.on(Hls.Events.ERROR,(_e,d)=>{if(d?.fatal)fallbackToMp4();});
    hls.loadSource(hlsUrl);
    hls.attachMedia(video);
   }).catch(()=>fallbackToMp4());
  }
  return ()=>{
   disposed=true;
   video.removeEventListener('error',handleMediaError);
   if(hls)hls.destroy();
  };
 },[]);
 function watch(){
  const video=videoRef.current;
  if(!video)return;
  setError(false);
  video.muted=false;
  video.play().catch(()=>setError(true));
 }
 function close(){videoRef.current?.pause();}
 return <section className="cine-premiere" id="cine-title" aria-labelledby="cine-premiere-title" data-open={true}>
  <div className="cine-premiere-under">
   <p className="cine-kicker">Andrew Lam · Singapore & China</p>
   <h1 id="cine-premiere-title">From experience to possibility.</h1>
   <p>Portfolio film · 34 seconds · Conceptual imagery and interpretive footage</p>
   <div className="cine-premiere-actions"><button type="button" className="cine-watch" onClick={playing?close:watch}>{playing?'Pause film':'Watch the film'} <small>0:34</small></button><a href={root+'authority-film-v2.mp4'}>Open MP4 directly</a></div>
  </div>
  <div className="cine-premiere-stage" style={{paddingTop:0}}>
   <video ref={videoRef} className="cine-premiere-video" controls playsInline preload="metadata" aria-label="From experience to possibility — portfolio film" onPlaying={()=>{setPlaying(true);setError(false);}} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onError={()=>{setPlaying(false);}}>
    <track kind="captions" src={root+'authority-film-v2.vtt'} srcLang="en" label="English"/>
   </video>
  </div>
  <div className="cine-premiere-under">
   {error&&<p role="status">Playback could not start. Try the direct MP4 link or <a href="#cine-film">explore the illustrated scenes</a>.</p>}
   <a href="#cine-film">Explore the illustrated scenes</a>{' · '}<a href="#cine-projects">Explore the work ↓</a>
  </div>
  <div className="cine-premiere-strip"><span>Operations & experience</span><span>Applied AI & analytics</span><span>Cloud engineering</span><span>Research & curiosity</span></div>
 </section>;
}
function JourneyLink({href,label}){return href.startsWith('/')?<Link to={href}>{label}</Link>:<a href={href}>{label}</a>}
export default function CinematicShowcase(){
 const [selected,setSelected]=useState(0),[motion,setMotion]=useState(false);
 const world=worlds[selected];
 return <div className="cine-showcase" data-motion={motion?'on':'off'}>
 <Premiere />
 <section className="cine-section cine-fast-start" aria-labelledby="cine-start-title"><p className="cine-kicker">Start with your purpose</p><h2 id="cine-start-title">Find the right connection.</h2><div className="cine-intent-grid">{invitations.map(([title,copy,to,label])=><article key={title}><h3>{title}</h3><p>{copy}</p><Link to={to}>{label} →</Link></article>)}</div><div className="cine-figures" aria-label="Anonymised operating evidence"><div><strong>391</strong><span>container jobs</span></div><div><strong>7</strong><span>reporting periods</span></div><div><strong>S$75,720</strong><span>recorded revenue</span></div></div><p className="cine-data-note">Real operating records; these figures do not establish profit or savings. <Link to="/evidence?grade=real">Inspect the evidence</Link>.</p><a className="cine-next" href="#cine-projects">Follow the full story ↓</a></section>
 <CinematicPlayer />
 <section className="cine-section cine-intro" aria-label="About the journey"><p>Andrew is living between Singapore and China, connecting practical experience with ongoing learning.</p><div className="cine-source-links"><Link to="/about">Meet Andrew</Link><Link to="/about#repositories">Inspect every engine</Link><Link to="/about#trust">Public Trust Centre</Link></div></section>
 <section className="cine-section cine-intro"><p className="cine-kicker">One story · Nine chapters</p><h2>Observe. Connect. Build. Learn.</h2><p>Follow the work-and-study narrative or go straight to what interests you. The order explains learning and application, not project creation dates or runtime dependencies. Each project retains its own evidence, source and release stage.</p><nav className="cine-chapter-nav" aria-label="Chapters">{chapters.map((c,i)=><a key={c.id} href={'#chapter-'+c.id}>{String(i+1).padStart(2,'0')} · {c.name}</a>)}</nav><button type="button" aria-pressed={motion} onClick={()=>setMotion(v=>!v)}>{motion?'Pause visual motion':'Enable visual motion'}</button></section>
 <section className="cine-section cine-journey" id="cine-projects" aria-label="Nine chapters">{chapters.map((c,i)=><article id={'chapter-'+c.id} key={c.id} className={'cine-card cine-chapter'+(['orqevia','velyqua'].includes(c.id)?' cine-brand':'')+(!c.art?' cine-text-chapter':'')}>
 {c.art&&<div className="cine-art"><img src={root+c.art} alt={c.alt} loading="lazy" decoding="async"/><span className="cine-number">{String(i+1).padStart(2,'0')}</span></div>}
 <div className="cine-card-copy"><p className="cine-kicker">Chapter {String(i+1).padStart(2,'0')} · {c.name}</p><h2>{c.title}</h2><p>{c.copy}</p><p className="cine-proof"><strong>{c.status}</strong><br/>{c.boundary}</p><div className="cine-actions">{c.links.slice(0,1).map(([href,label])=><JourneyLink key={href} href={href} label={label}/>)}</div><div className="cine-source-links" aria-label="Further exploration">{c.links.slice(1).map(([href,label])=><JourneyLink key={href} href={href} label={label}/>)}</div>
 {c.id==='living-worlds'&&<div className="cine-world-inline"><div className="cine-world"><img key={world.art} src={root+world.art} alt={world.alt} loading="lazy" decoding="async"/><p aria-live="polite">{world.name}</p></div><div className="cine-world-controls" role="group" aria-label="Choose a world">{worlds.map((w,j)=><button key={w.art} type="button" aria-pressed={selected===j} onClick={()=>setSelected(j)}>{w.name}</button>)}</div><small>Prepared illustrations, not live 3D environments.</small></div>}
 <p className="cine-bridge">{c.bridge}</p><a className="cine-next" href={i+1<chapters.length?'#chapter-'+chapters[i+1].id:'#cine-invitations'}>{i+1<chapters.length?'Next chapter ↓':'Find your next step ↓'}</a></div></article>)}</section>
 <section className="cine-section cine-growth" id="cine-growth" aria-labelledby="cine-growth-title"><p className="cine-kicker">Growth & opportunity intelligence</p><h2 id="cine-growth-title">Learning that turns into useful work.</h2><p>Three complementary priorities connect career development, commercial validation and research. This is a proposed operating programme, not a record of achieved outcomes.</p><div className="cine-intent-grid">{growthTracks.map(t=><article key={t.id}><h3>{t.name}</h3><p>{t.goal}</p><p><strong>Evidence:</strong> {t.evidence}</p></article>)}</div><p className="cine-data-note">Private opportunity records are not stored or displayed here.</p></section>
 <section className="cine-section cine-end" id="cine-invitations"><p className="cine-kicker">Your next chapter</p><h2>What would you like to make possible?</h2><p>Explore freely, or start with the outcome that matters to you. Enquiries do not commit you to a purchase or a pilot.</p><div className="cine-grid">{invitations.map(([title,copy,to,label])=><article className="cine-card" key={title}><div className="cine-card-copy"><h3>{title}</h3><p>{copy}</p><div className="cine-actions"><Link to={to}>{label}</Link></div></div></article>)}</div><div className="cine-actions"><Link to="/evidence">Inspect the evidence</Link><a href="https://github.com/AndrewLamSingapore">Explore GitHub</a><a href="https://www.linkedin.com/in/lam-teck-sing-andrew-79886719/">Connect on LinkedIn</a><a href="#cine-title">Return to the beginning ↑</a></div><p>AI-assisted development is part of the creative and engineering process. Source, tests, authorship and actual outcomes matter more than promotional imagery.</p></section></div>;
}
