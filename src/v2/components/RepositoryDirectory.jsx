import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import repositoryProfiles from '../../data/repository-profiles.json';

export default function RepositoryDirectory() {
  const { hash } = useLocation();
  const section = useRef(null);
  useEffect(() => {
    if (hash === '#repositories') section.current?.scrollIntoView();
  }, [hash]);

  return (
    <section ref={section} className="v2-section v2-tint" id="repositories" aria-labelledby="repository-directory-title">
      <div className="v2-wrap">
        <p className="v2-kicker">Public source · {repositoryProfiles.length} repositories</p>
        <h2 id="repository-directory-title">Explore the work. Inspect the source.</h2>
        <p className="v2-lede" style={{ marginTop: '20px' }}>
          Start with practical operations and cloud learning, then explore product engineering, governed intelligence, research and the portfolio itself. This is an explanatory order, not a project creation timeline.
        </p>
        <div className="v2-repository-list">
          {repositoryProfiles.map(({ slug, name, kind, description, displayDescription, repository, site, details, engine }) => (
            <article className="v2-repository-entry" key={slug}>
              <div>
                <p className="v2-kicker">{kind}</p>
                <h3>{name}</h3>
                <p className="v2-note v2-repository-slug">AndrewLamSingapore/{slug}</p>
              </div>
              <div>
                <p className="v2-prose">{displayDescription || description}</p>
                <details style={{ margin: '12px 0' }}>
                  <summary>Inspect the engine and decision logic</summary>
                  <p className="v2-prose">{engine.input}</p>
                  <p className="v2-prose"><strong>Processing:</strong> {engine.logic}</p>
                  <p className="v2-note"><strong>Output and limits:</strong> {engine.boundary}</p>
                  <div className="v2-repository-links">
                    <a className="v2-link" href={`${repository}/${engine.source==='src/domain'?'tree':'blob'}/${engine.ref}/${engine.source}`}>Inspect implementation</a>
                    <a className="v2-link" href={`${repository}/blob/${engine.ref}/${engine.guide}`}>Read technical guide</a>
                  </div>
                </details>
                <div className="v2-repository-links">
                  {site ? <a className="v2-link" href={site} target="_blank" rel="noreferrer">Open public experience</a> : <span className="v2-note">No public deployment</span>}
                  <a className="v2-link" href={repository} target="_blank" rel="noreferrer">Inspect GitHub source</a>
                  <a className="v2-link" href={`${repository}/actions`} target="_blank" rel="noreferrer">Inspect test history</a>
                  {details !== "/" && <Link className="v2-link" to={details}>Project context</Link>}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="v2-note" style={{ marginTop: '24px' }}>
          Repository directory refreshed 2 December 2026. Inspect each owning repository's README, source and public CI history. A source candidate, deployed runtime, independently verified outcome and research hypothesis are distinct evidence.
        </p>
      </div>
    </section>
  );
}
