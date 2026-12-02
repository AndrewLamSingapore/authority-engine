import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './cinematic-showcase.css';

const root='/cinematic-assets/';
const projects=[
 {name:'THE PORTAL',type:'Discovery intelligence',art:'portal.webp',alt:'Golden circular doorway surrounded by astronomical instruments and manuscripts',copy:'Follow an idea into unexpected connections. Enter an imagined archive of futures, questions and evidence.',route:'/portal',live:'https://the-portal-ten.vercel.app/',repo:'the-portal',credit:'Original archive key art'},
 {name:'ORQEVIA',type:'Intelligence workspace',art:'orqevia.png',alt:'Official ORQEVIA symbol',brand:true,copy:'Coordinate bounded work, inspect decisions and preserve the evidence. The public walkthrough is separate from the protected workspace.',route:'/orqevia',live:'https://authority-engine-app.vercel.app/orqevia',repo:'orqevia',credit:'Official brand symbol'},
 {name:'VELYQUA',type:'Intelligence for living water',art:'velyqua.svg',alt:'Official VELYQUA water-intelligence symbol',brand:true,copy:'Observe, compare, respond and learn. Explore the aquarium prototype and research direction without confusing illustration with sensor evidence.',route:'/velyqua',live:'https://velyqua-website.vercel.app/',repo:'velyqua',credit:'Official brand symbol'},
 {name:'Living Worlds',type:'Interactive story worlds',art:'ashen.webp',alt:'Four illustrated characters outside a monumental gate beneath a fiery sky',copy:'Enter illustrated story openings where choices shape a persistent campaign. Discover the world, characters and consequences.',route:'/living-worlds',live:'https://living-worlds-andrew-lam-singapore.vercel.app/',repo:'living-worlds',credit:'Original Ashen Gate cast art'},
 {name:'Sky Tablet',type:'Curated commerce · in development',art:'sky.webp',alt:'Heritage illustration of an ancient city beneath a star-filled sky',copy:'The art of choosing well: thoughtful product discovery, practical design and transparent selection. The original cinematic experience survives as heritage; this artwork is not a product listing.',route:'/sky-tablet',live:'https://sky-tablet.vercel.app/heritage.html',repo:'sky-tablet',credit:'Original cinematic heritage artwork'}
];
const worlds=[
 {art:'ashen.webp',name:'The Ashen Gate',alt:'Four characters in a dark fantasy city with a fiery sky'},
 {art:'neon.webp',name:'Neon After Midnight',alt:'Three characters at a rain-soaked futuristic railway platform'},
 {art:'expedition.webp',name:'The Last Expedition',alt:'Three expedition members in a damaged underwater observatory'}
];
export default function CinematicShowcase(){
 const [selected,setSelected]=useState(0);
 const [motion,setMotion]=useState(false);
 const world=worlds[selected];
 return <div className="cine-showcase" data-motion={motion?'on':'off'}>
  <section className="cine-hero" aria-labelledby="cine-title">
   <img className="cine-hero-art" src={root+'portal.webp'} alt="" width="1600" height="900" fetchPriority="high"/>
   <div className="cine-hero-copy">
    <p className="cine-kicker">Authority Engine · Visual experiences</p>
    <h1 id="cine-title">Beyond the interface.</h1>
    <p>Five independent projects. A shared belief that thoughtful imagery and storytelling can make complex ideas tangible.</p>
    <div className="cine-actions"><a href="#cine-projects">Explore the five projects ↓</a><Link to="/contact?intent=collaboration">Discuss a collaboration ↗</Link></div>
   </div>
  </section>
  <section className="cine-section" id="cine-projects" aria-labelledby="cine-project-title">
   <div className="cine-heading"><div><p className="cine-kicker">The collection</p><h2 id="cine-project-title">Five distinct identities.</h2></div><button type="button" aria-pressed={motion} onClick={()=>setMotion(v=>!v)}>{motion?'Pause visual motion':'Enable visual motion'}</button></div>
   <p>Original repository artwork and official brand symbols. Visual quality does not change a project's evidence level.</p>
   <div className="cine-grid">{projects.map((p,i)=><article key={p.repo} className={'cine-card'+(p.brand?' cine-brand':'')}>
    <div className="cine-art"><img src={root+p.art} alt={p.alt} loading="lazy" decoding="async"/><span className="cine-number">0{i+1}</span></div>
    <div className="cine-card-copy"><p className="cine-kicker">{p.type}</p><h3>{p.name}</h3><p>{p.copy}</p><small>{p.credit}</small>
     <div className="cine-actions"><a href={p.live}>Open experience ↗</a><Link to={p.route}>Project & evidence</Link><a href={'https://github.com/AndrewLamSingapore/'+p.repo}>Source</a></div></div>
   </article>)}</div>
  </section>
  <section className="cine-section" aria-labelledby="cine-world-title"><p className="cine-kicker">Living Worlds · Art direction</p><h2 id="cine-world-title">Three worlds, one visual language.</h2>
   <div className="cine-world"><img key={world.art} src={root+world.art} alt={world.alt} width="1600" height="900" loading="lazy" decoding="async"/><p aria-live="polite">{world.name}</p></div>
   <div className="cine-world-controls" role="group" aria-label="Choose a world">{worlds.map((w,i)=><button type="button" key={w.art} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{w.name}</button>)}</div>
   <p>These are prepared illustrations, not dynamically rendered 3D environments. The original Living Worlds experience uses the artwork for stable character portraits and browser-driven cinematic sequences.</p>
  </section>
  <section className="cine-section cine-end"><p className="cine-kicker">From art to useful experiences</p><h2>Build with purpose.</h2><p>Image-led, responsive, accessible and evidence-aware. No WebGL or image-generation service is required by this showcase.</p><div className="cine-actions"><Link to="/evidence">Inspect the operating evidence</Link><a href="https://github.com/AndrewLamSingapore/authority-engine/blob/main/docs/CINEMATIC-STANDARD.md">Cinematic design standard ↗</a><Link to="/contact?intent=collaboration">Start a conversation</Link></div></section>
 </div>;
}
