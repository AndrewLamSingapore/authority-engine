import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { chapters, invitations } from '../data/cinematic-journey.js';
import { growthTracks } from '../data/growth-programme.js';
import './cinematic-showcase.css';
const root='/cinematic-assets/';
const worlds=[{art:'ashen.webp',name:'The Ashen Gate',alt:'Four characters in a dark fantasy city'},{art:'neon.webp',name:'Neon After Midnight',alt:'Characters at a rain-soaked railway platform'},{art:'expedition.webp',name:'The Last Expedition',alt:'Expedition members in an underwater observatory'}];
const approvedFilm=root+'beyond-boundaries-live-evidence';
const mobileFilm=approvedFilm+'-mobile.mp4';
const adaptiveFilm=root+'adaptive-v1/master.m3u8';
function Premiere(){
 const videoRef=useRef(null);
 const [error,setError]=useState(false),[playing,setPlaying]=useState(false),[adaptive,setAdaptive]=useState(false);
 const [canAdapt,setCanAdapt]=useState(()=>typeof document!=='undefined'&&Boolean(document.createElement('video').canPlayType('application/vnd.apple.mpegurl')));
 function chooseAdaptive(){
  const video=videoRef.current;
  if(!video||!video.canPlayType('application/vnd.apple.mpegurl')){setCanAdapt(false);return;}
  video.pause();setError(false);setAdaptive(true);video.src=adaptiveFilm;video.muted=false;video.load();video.play().catch(()=>setError(true));
 }
 function chooseFast(){
  const video=videoRef.current;if(!video)return;
  video.pause();setError(false);setAdaptive(false);video.removeAttribute('src');video.load();video.muted=false;video.play().catch(()=>setError(true));
 }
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
   <h1 id="cine-premiere-title">Beyond Boundaries.</h1>
   <p>Live Evidence Edition · 2 minutes 12 seconds · Experience. Intelligence. Exploration.</p>
   <p>AI-generated concept opening, recorded public application interfaces, synthetic narration and original soundtrack. Demonstrations are not independent performance validation.</p>
   <div className="cine-premiere-actions"><button type="button" className="cine-watch" onClick={playing?close:watch}>{playing?'Pause film':'Watch the film'} <small>2:12</small></button><a href={mobileFilm}>Open fast MP4 (6.1 MB)</a><a href={approvedFilm+'.mp4'}>Full HD MP4 (14.4 MB)</a></div>
   <p>Fast playback is the default (540p, louder dual-channel audio). Full HD is optional for faster connections.</p><p><a href="/cinematic-mobile.html">Watch the new Intelligence Frontier film — iPhone Light Edition (2:36)</a></p>
   {canAdapt&&<div className="cine-premiere-actions"><button type="button" aria-pressed={adaptive} onClick={chooseAdaptive}>Adaptive stream (360p–720p)</button><button type="button" aria-pressed={!adaptive} onClick={chooseFast}>Fast MP4</button></div>}
   <p role="status">{adaptive?'Adaptive streaming: quality adjusts to connection speed.':'Fast MP4 mode.'}</p>
  </div>
  <div className="cine-premiere-stage" style={{paddingTop:0}}>
   <video ref={videoRef} className="cine-premiere-video" controls playsInline preload="metadata" aria-label="Beyond Boundaries — Live Evidence Edition" onPlaying={()=>{setPlaying(true);setError(false);}} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onError={()=>{setPlaying(false);setError(true);}}>
    <source src={mobileFilm} type="video/mp4"/>
    <source src={approvedFilm+'.webm'} type="video/webm"/>
    <track kind="captions" src={approvedFilm+'.vtt'} srcLang="en" label="English"/>
    <a href={mobileFilm}>Open fast MP4 directly</a>
   </video>
  </div>
  <div className="cine-premiere-under">
   {error&&<p role="status">Playback could not start. {adaptive&&<button type="button" onClick={chooseFast}>Return to fast MP4</button>} Try the <a href={mobileFilm}>fast direct MP4</a> or <a href={approvedFilm+'.webm'}>compatible WebM</a>.</p>}
   <details><summary>Read the film transcript</summary><p>Every movement begins with a decision. Two decades in logistics provide the foundation for data, artificial intelligence and exploration. Real operating records and completed applied AI training meet ongoing cloud study and synthetic risk demonstrations. VELYQUA explores aquatic care; ORQEVIA explores accountable intelligence; THE PORTAL explores hypotheses; Living Worlds explores choices; Sky Tablet Project Genesis connects history, research and education. Different frontiers. One curiosity. Observe, connect, anticipate, decide, act and learn. Authority Engine: explore the work, inspect the evidence, start a conversation.</p></details>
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
