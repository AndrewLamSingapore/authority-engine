import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { chapters, invitations } from '../data/cinematic-journey.js';
import { growthTracks } from '../data/growth-programme.js';
import narration from '../data/frontier-narration.json';
import './cinematic-showcase.css';
const root='/cinematic-assets/';
const worlds=[{art:'ashen.webp',name:'The Ashen Gate',alt:'Four characters in a dark fantasy city'},{art:'neon.webp',name:'Neon After Midnight',alt:'Characters at a rain-soaked railway platform'},{art:'expedition.webp',name:'The Last Expedition',alt:'Expedition members in an underwater observatory'}];
const mobileFilm=root+'frontier-iphone-light.mp4';
const fullFilm=root+'frontier-full.mp4';
const filmChapters=[
 [0,'The beginning'],[14,'Operations evidence'],[28,'Learning and engineering'],
 [40,'Decision simulation'],[52,'VELYQUA'],[64,'ORQEVIA'],[74,'THE PORTAL'],
 [86,'Living Worlds'],[98,'Sky Tablet'],[111,'Project Genesis'],[135,'The wider journey'],[146,'Authority Engine']
];
function formatFilmTime(seconds){return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');}
function Premiere(){
 const videoRef=useRef(null),pendingSeek=useRef(null),playRequest=useRef(0);
 const [error,setError]=useState(false),[playing,setPlaying]=useState(false),[loading,setLoading]=useState(false),[ended,setEnded]=useState(false);
 function fail(){pendingSeek.current=null;setLoading(false);setPlaying(false);setError(true);}
 function applySeek(){const video=videoRef.current;if(video&&pendingSeek.current!==null){video.currentTime=pendingSeek.current;pendingSeek.current=null;}}
 function watch(seconds){
  const video=videoRef.current;if(!video)return;
  const request=++playRequest.current;
  setError(false);setEnded(false);setLoading(true);
  if(typeof seconds==='number'){pendingSeek.current=seconds;if(video.readyState>=1)applySeek();video.scrollIntoView({block:'center',behavior:'instant'});video.focus({preventScroll:true});}
  if(video.error)video.load();
  video.play().catch(()=>{if(request===playRequest.current)fail();});
 }
 function close(){++playRequest.current;pendingSeek.current=null;videoRef.current?.pause();setLoading(false);}
 return <section className="cine-premiere" id="cine-title" aria-labelledby="cine-premiere-title" data-open={true}>
  <div className="cine-premiere-under cine-premiere-heading">
   <p className="cine-kicker">Andrew Lam · Singapore & China</p>
   <h1 id="cine-premiere-title">Beyond Boundaries.</h1>
   <p>The Intelligence Frontier · 2 minutes 36 seconds</p>
   <p>From practical operations to the wider world of research. Recorded public interfaces, disclosed conceptual imagery, synthetic documentary narration and an original composed score.</p>
   <div className="cine-premiere-actions"><button type="button" className="cine-watch" onClick={()=>playing||loading?close():watch(ended?0:undefined)}>{playing?'Pause film':loading?'Cancel loading':ended?'Replay film':'Watch the film'} <small>2:36</small></button><a href="#film-chapters">Explore film chapters</a></div>
  </div>
  <div className="cine-premiere-stage" style={{paddingTop:0}}>
   <video ref={videoRef} className="cine-premiere-video" controls playsInline preload="none" tabIndex={0} width="640" height="360" poster={root+'frontier-poster.png'} aria-label="Beyond Boundaries — The Intelligence Frontier" aria-describedby="film-playback-help" onLoadedMetadata={applySeek} onPlaying={()=>{setPlaying(true);setLoading(false);setEnded(false);setError(false);}} onWaiting={()=>{if(!videoRef.current?.paused)setLoading(true);}} onPause={()=>{setPlaying(false);setLoading(false);}} onEnded={()=>{setPlaying(false);setLoading(false);setEnded(true);}} onError={fail}>
    <source src={mobileFilm} type="video/mp4"/>
    <source src={root+'frontier-compatible.webm'} type="video/webm"/>
    <track kind="captions" src={root+'frontier-captions.vtt'} srcLang="en" label="English"/>
    <a href={mobileFilm}>Open light MP4 directly</a>
   </video>
  </div>
  <div className="cine-premiere-under cine-film-tools">
   <p id="film-playback-help">One film, two playback qualities. The lightweight edition is the default. Use the player controls for sound, captions, seeking and fullscreen where supported.</p>
   <p className="cine-film-status" role="status">{error?'Playback could not start. Try again or use an alternate player.':loading?'Loading the film…':ended?'Film complete. Replay or explore the chapters below.':''}</p>
   <div className="cine-film-alternatives" aria-label="Alternate playback">
    <a href={mobileFilm}>iPhone Light MP4</a><a href={fullFilm}>Higher quality MP4</a><a href="/cinematic-mobile.html">Simple mobile player</a>
   </div>
   <details id="film-chapters" className="cine-film-chapters" open><summary>Jump to a film chapter</summary>
    <div className="cine-film-chapter-grid">{filmChapters.map(([seconds,label])=><button type="button" key={seconds} onClick={()=>watch(seconds)}><span>{label}</span><small>{formatFilmTime(seconds)}</small></button>)}</div>
   </details>
   <details><summary>Read the film transcript</summary>{narration.scenes.map(([start,,line])=><p key={start}><strong>{formatFilmTime(start)}</strong> · {line}</p>)}</details>
   <p>Research illustrations and simulations do not establish an ancient code or independent performance validation.</p>
   <a href="#cine-projects">Explore the work ↓</a>{' · '}<Link to="/evidence">Inspect the evidence</Link>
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
