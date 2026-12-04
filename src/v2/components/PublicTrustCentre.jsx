import React from 'react';
import { Link } from 'react-router-dom';
import { receipts, reviewedOn, principles } from '../data/public-trust.js';
import { publicAcceptance } from '../data/public-acceptance.js';

export default function PublicTrustCentre() {
  return <section className="v2-section" id="trust" aria-labelledby="public-trust-title">
    <div className="v2-wrap">
      <p className="v2-kicker">Public Trust Centre</p>
      <h2 id="public-trust-title">Inspect the work. Challenge the claims.</h2>
      <p className="v2-lede">An operations professional learning and building in public. Trust is earned through evidence, openness to correction and respect for privacy, not promised by a badge.</p>
      <dl className="v2-defs">
        {principles.map(([title,copy,to,label])=><div key={title}><dt>{title}</dt><dd><p className="v2-prose">{copy}</p><Link className="v2-link" to={to}>{label}</Link></dd></div>)}
      </dl>
      <p><a className="v2-link" href="/verification-centre.html">Ecosystem Intelligence &amp; Verification Centre</a> · <a className="v2-link" href="/public-browser-evidence.html">Permanent public browser audit centre</a> · <a className="v2-link" href="https://github.com/AndrewLamSingapore/AndrewLamSingapore/tree/main/evidence/2026-12-04">Durable historical evidence archive</a></p><p className="v2-prose">Latest recorded production observation: <a className="v2-link" href="https://github.com/AndrewLamSingapore/authority-engine/actions/runs/47309559176">76/76 checks</a> on revision <code>fce8cba</code>, 4 December 2026 at 17:47–17:49 SGT. The <a className="v2-link" href="https://github.com/AndrewLamSingapore/AndrewLamSingapore/actions/runs/47247933791">eight-site homepage audit</a> passed 32/32. These are separate dated observations, not continuous uptime guarantees.</p>
      <section id="public-acceptance" aria-labelledby="acceptance-title">
        <h3 id="acceptance-title">Independent public browser acceptance</h3>
        <p className="v2-lede">{publicAcceptance.passed}/{publicAcceptance.total} checks passed · {publicAcceptance.observedOn}</p>
        <p className="v2-prose">{publicAcceptance.browser}</p>
        <p className="v2-note">{publicAcceptance.scope}</p>
        <dl className="v2-defs">
          {publicAcceptance.rows.map(([name,slug,url,revision,count])=><div key={slug}><dt>{name} — {count}/{count}</dt><dd><a className="v2-link" href={url}>Public destination</a>{revision&&<> · <a className="v2-link" href={'https://github.com/AndrewLamSingapore/'+slug+'/commit/'+revision}>Observed revision <code>{revision.slice(0,7)}</code></a></>}{!revision&&<p className="v2-note">Hosting revision not independently established.</p>}</dd></div>)}
        </dl>
        <p className="v2-prose">{publicAcceptance.correction}</p>
        <p className="v2-note">{publicAcceptance.revisionNote} {publicAcceptance.boundary}</p>
        <p><a className="v2-link" href={publicAcceptance.auditRun}>Inspect successful audit</a> · <a className="v2-link" href={publicAcceptance.auditSource}>Reproduce the audit</a> · <a className="v2-link" href={publicAcceptance.job}>Inspect job log</a></p>
      </section>
      <details><summary>Earlier production audits and release receipts</summary><h3>Live public browser evidence</h3><p className="v2-prose">The production audit at 08:30 SGT on 4 December 2026 passed all 40 checks for revision <code>9d3a26f</code>, including four cinematic playback checks. <a className="v2-link" href="/public-browser-evidence.html">Open the permanent public browser evidence centre</a> · <a className="v2-link" href="https://github.com/AndrewLamSingapore/authority-engine/actions/runs/47236642947">Inspect the dated successful audit</a>.</p><h3>Release evidence — 4 December 2026</h3><p className="v2-prose">Revision <code>858dec5</code> was observed READY in production. Its merged candidate passed 64 local browser route/viewport/theme combinations; the main revision passed 102 application tests and public production smoke checks including approved film integrity. These are dated release records, not continuous monitoring or physical-device acceptance.</p><p><a className="v2-link" href="https://github.com/AndrewLamSingapore/authority-engine/actions/runs/47232210344">Browser acceptance</a> · <a className="v2-link" href="https://github.com/AndrewLamSingapore/authority-engine/actions/runs/47232725647">Main release tests and production smoke</a> · <a className="v2-link" href="https://vercel.com/andrew-lam-singapore/authority-engine-app/S99uy1GHqf5MSNhC957d8qjmqpnM">Production receipt</a></p></details><h3>AI × Web3 evidence direction</h3><p><a className="v2-link" href="/ecosystem-architecture.html">Three architecture views and human governance</a> · <a className="v2-link" href="https://github.com/AndrewLamSingapore/AndrewLamSingapore/blob/main/presentations/Andrew_Lam_Unified_Ecosystem_Strategy.pptx">Executive presentation</a>.</p><p><a className="v2-link" href="/trust-fabric.html">Verify a synthetic receipt yourself</a> · <a className="v2-link" href="/ai-web3-briefing.html">Public engineering briefing</a></p>
      <p className="v2-prose">The five synthetic domain integrations are independently tested. The proposed operational Trust Fabric remains separate from these source-level demonstrations and observed deployments. <Link className="v2-link" to="/about#verifiable-intelligence">Inspect the evidence and limits</Link> · <a className="v2-link" href="https://github.com/AndrewLamSingapore/orqevia/pull/503">Read the proposed protocol</a>.</p>
      <h3>Outcome and reference verification</h3><p className="v2-prose">Customer references and measured improvements require their own authorized records. <a className="v2-link" href="/reference-and-outcome-policy.html">Read the publication and verification policy</a>.</p><h3>Reviewed engineering evidence</h3>
      <p className="v2-note">Dated snapshot: {reviewedOn}. These are specific historical CI receipts, not a live status dashboard. Check each owning repository for subsequent changes.</p>
      <div className="v2-repository-list">
        {receipts.map(r=>{
          const repo='https://github.com/AndrewLamSingapore/'+r.slug;
          return <article className="v2-repository-entry" key={r.slug}>
            <div><h4>{r.name}</h4><p className="v2-note">Reviewed revision: <code>{r.revision.slice(0,7)}</code></p></div>
            <div><p className="v2-prose">{r.boundary}</p>
              <details><summary>{r.runs.length} recorded successful workflows</summary><ul>{r.runs.map(([name,id])=><li key={id}><a className="v2-link" href={repo+'/actions/runs/'+id}>{name}</a></li>)}</ul></details>
              <div className="v2-repository-links"><a className="v2-link" href={repo+'/commit/'+r.revision}>Reviewed source</a><a className="v2-link" href={repo+'/pull/'+r.pr}>Change history</a>{r.mergedRevision&&<a className="v2-link" href={repo+'/commit/'+r.mergedRevision}>Merge receipt</a>}<a className="v2-link" href={repo+'/actions'}>Current CI history</a></div>
            </div>
          </article>;
        })}
      </div>
      <p className="v2-note">Public code and documented logic are inspectable. Personal data, credentials, private workspaces and operational secrets remain protected. No user tracking or additional data collection is introduced by this section.</p>
      <a className="v2-link" href="https://github.com/AndrewLamSingapore">All ten public repositories</a>
    </div>
  </section>;
}
