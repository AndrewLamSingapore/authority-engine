import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ContainerYard from '../components/ContainerYard';
import TalkSection from '../components/TalkSection';
import ProfessionalDirection from '../components/ProfessionalDirection';
import VelyquaFeature from '../components/VelyquaFeature';
import RepositoryDirectory from '../components/RepositoryDirectory';
import { buildItems, home, homeEvidence } from '../data/content';
import { scrollToTalk } from '../scroll-to-talk';
import { frameworks } from '../data/frameworks';

const projectArt = {
  portal: '/cinematic-assets/portal.webp',
  orqevia: '/cinematic-assets/orqevia.png',
  velyqua: '/cinematic-assets/velyqua.svg',
  'living-worlds': '/cinematic-assets/ashen.webp',
  'sky-tablet': '/cinematic-assets/sky.webp',
};

export default function HomeV2() {
  const navigate = useNavigate();

  return (
    <>
      <section className="v2-impact-hero" aria-labelledby="home-title">
        <img className="v2-impact-hero-art" src="/cinematic-assets/portal.webp" alt="" width="1600" height="900" fetchPriority="high" />
        <div className="v2-wrap v2-impact-hero-copy">
          <p className="v2-kicker">Andrew Lam · Singapore &amp; China</p>
          <h1 id="home-title">From experience<br/>to possibility.</h1>
          <p className="v2-impact-subtitle">20+ years in operations. A new chapter in applied AI, analytics and cloud engineering.</p>
          <div className="v2-hero-actions">
            <Link className="v2-btn v2-impact-primary" to="/cinematic"><span aria-hidden="true">▶</span> Watch the film</Link>
            <a className="v2-btn v2-impact-secondary" href="#builds">Explore the work <span aria-hidden="true">↓</span></a>
          </div>
          <p className="v2-impact-caption">Independent projects · Original concept artwork · Evidence you can inspect</p>
        </div>
      </section>
      <section className="v2-impact-proof" aria-label="Experience and public operating evidence">
        <div className="v2-wrap v2-impact-metrics">
          <div><strong>20+</strong><span>Years in operations</span></div>
          <div><strong>391</strong><span>Anonymised container jobs</span></div>
          <div><strong>S$75,720</strong><span>Recorded revenue</span></div>
          <div><strong>10</strong><span>Public repositories</span></div>
        </div>
        <div className="v2-wrap v2-impact-proof-note"><p>Operating dataset coverage, not claimed savings or profit.</p><Link to="/evidence?grade=real">Inspect the evidence →</Link></div>
      </section>
      <section className="v2-section v2-impact-audience" aria-labelledby="audience-title">
        <div className="v2-wrap">
          <p className="v2-kicker">Choose your direction</p>
          <h2 id="audience-title">What brings you here?</h2>
          <div className="v2-impact-paths">
            <Link to="/contact?source=authority-engine&intent=role"><span className="v2-kicker">01 / Careers</span><h3>Hire experience.</h3><p>Operations intelligence, applied analytics and cloud support.</p><span className="v2-link">Discuss a role →</span></Link>
            <a href="#builds"><span className="v2-kicker">02 / Exploration</span><h3>Discover the projects.</h3><p>Five distinct worlds of technology, curiosity and learning.</p><span className="v2-link">Explore the work →</span></a>
            <Link to="/about#trust"><span className="v2-kicker">03 / Trust</span><h3>Inspect the proof.</h3><p>Source code, credentials, tested releases and honest limits.</p><span className="v2-link">Public Trust Centre →</span></Link>
          </div>
        </div>
      </section>
      <section className="v2-section" id="builds" aria-labelledby="home-building-title">
        <div className="v2-wrap">
          <h2 id="home-building-title">Five worlds. One curiosity.</h2>
          <p className="v2-lede" style={{ marginTop: '16px' }}>
            Explore working prototypes, research and creative experiences. Each has its own purpose, source and evidence boundary.
          </p>
          <div className="v2-project-grid v2-impact-projects">
            {buildItems.map((item) => (
              <article className={`v2-project-card v2-project-${item.id}`} key={item.id}>
                <div className="v2-impact-project-art" data-project={item.id}><img src={projectArt[item.id]} alt="" loading="lazy" decoding="async" /></div><div className="v2-project-heading"><p className="v2-kicker">{item.category}</p></div>
                <h3><Link to={item.path}>{item.name} </Link></h3>
                <p className="v2-prose">{item.description}</p>
                <div className="v2-project-meta">
                  <p className="v2-row-status">
                    {item.status}
                  </p>
                  <p className="v2-note v2-build-boundary">{item.boundary}</p>
                </div>
                <div className="v2-project-links">
                  <p>
                    {item.external ? (
                      <a className="v2-link" href={item.href} target="_blank" rel="noreferrer">
                        {item.linkLabel}
                      </a>
                    ) : (
                      <Link className="v2-link" to={item.href}>
                        {item.linkLabel}
                      </Link>
                    )}
                  </p>
                  {item.external && <p><Link className="v2-link" to={item.path}>Project details</Link></p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="v2-band v2-section" aria-labelledby="home-evidence-title">
        <div className="v2-wrap v2-band-grid">
          <div>
            <h2 id="home-evidence-title">{homeEvidence.h2}</h2>
            <p className="v2-lede">{homeEvidence.lede}</p>
          </div>
          <div>
            <ul className="v2-figures">
              {homeEvidence.figures.map((figure) => (
                <li key={figure}>{figure}</li>
              ))}
            </ul>
            <p className="v2-note" style={{ marginTop: '20px' }}>
              {homeEvidence.sentence}
            </p>
            <p style={{ marginTop: '18px' }}>
              <Link className="v2-link" to="/evidence?grade=real">
                {homeEvidence.link}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="v2-section v2-impact-profile" aria-labelledby="home-profile-title"><div className="v2-wrap v2-impact-profile-grid"><div><p className="v2-kicker">The person behind the work</p><h2 id="home-profile-title">{home.h1}</h2><p className="v2-lede">{home.lede}</p><p className="v2-note">{home.meta}</p><p className="v2-note">{home.credential} · <Link className="v2-link" to="/about#credentials">View credentials</Link></p><button className="v2-hero-conversation" type="button" onClick={() => scrollToTalk(navigate)}>Discuss an opportunity</button></div><div className="v2-evidence-display"><div className="v2-display-heading"><span>Operations · Analytics · Applied AI</span></div><ContainerYard /></div></div></section>
      <VelyquaFeature />

      <ProfessionalDirection id="home-direction-title" />

      <section className="v2-section v2-tint" aria-labelledby="home-framework-title">
        <div className="v2-wrap">
          <p className="v2-kicker">How I approach a problem</p>
          <h2 id="home-framework-title">The insight starts with a better question.</h2>
          <p className="v2-lede" style={{ marginTop: '20px' }}>Find the constraint. Challenge the assumption. Test the smallest useful change.</p>
          <div className="v2-framework-preview">
            {frameworks.slice(0, 3).map((item) => (
              <Link className="v2-framework-teaser" to={`/frameworks?model=${item.id}`} key={item.id}>
                <span className="v2-kicker">{item.model}</span>
                <h3>{item.name}</h3>
                <p>{item.insight}</p>
                <span className="v2-link">Try this framework </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <RepositoryDirectory />
      <TalkSection />
    </>
  );
}
