import React from 'react';
import { Link } from 'react-router-dom';

const sources = [
  { title: 'ORQEVIA · Evidence receipts', status: 'Source-inspectable', description: 'Portable action envelopes, SHA-256 artifact digests and evidence classification. Integrity checks do not establish external truth.', href: 'https://github.com/AndrewLamSingapore/orqevia/blob/main/app/evidence_product.py' },
  { title: 'ORQEVIA · Cryptographic verification', status: 'Source-inspectable', description: 'Ed25519 certification-record verification. Current trusted-key provisioning and live signing require separate evidence.', href: 'https://github.com/AndrewLamSingapore/orqevia/blob/main/app/agent_cert_ed25519.py' },
  { title: 'THE PORTAL · Ethereum evidence', status: 'Source-inspectable', description: 'Read-only Sepolia transaction verification. No new transaction, financial authority or blockchain anchoring is demonstrated here.', href: 'https://github.com/AndrewLamSingapore/the-portal/blob/main/lib/ethereum-evidence.js' },
];

export default function VerifiableIntelligence({ id = 'verifiable-intelligence', personal = false }) {
  return (
    <section className="v2-section v2-tint" id={id} aria-labelledby={id + '-title'}>
      <div className="v2-wrap">
        <p className="v2-kicker">Engineering direction · AI × Web3</p>
        <h2 id={id + '-title'}>Verifiable agentic intelligence.</h2>
        <p className="v2-lede"><strong>AI that reasons. Agents that act. Evidence that can be independently verified.</strong></p>
        <p className="v2-prose">{personal
          ? 'My direction is to combine operational experience, applied AI and cloud engineering with accountable automation. I build in public, distinguish evidence from ambition, and use cryptography where it makes verification stronger.'
          : 'ORQEVIA coordinates governed AI work; Authority Engine presents public evidence; the proposed Trust Fabric connects independently owned projects through portable receipts and cryptographic verification.'}</p>
        <p><a className="v2-link" href="/verification-centre.html">Ecosystem Intelligence &amp; Verification Centre — five synthetic demonstrations</a> · <a className="v2-link" href="/ecosystem-architecture.html">Explore the unified ecosystem architecture</a> · <a className="v2-link" href="https://github.com/AndrewLamSingapore/AndrewLamSingapore/blob/main/presentations/Andrew_Lam_Unified_Ecosystem_Strategy.pptx">Unified executive PowerPoint</a> · <a className="v2-link" href="/trust-fabric.html">Try the synthetic verification lab</a> · <a className="v2-link" href="https://github.com/AndrewLamSingapore/AndrewLamSingapore/blob/main/presentations/ORQEVIA_Verifiable_Agentic_Intelligence.pptx">Download the original 10-slide PowerPoint</a> · <a className="v2-link" href="/ai-web3-briefing.html">Read the briefing</a></p>
        <details className="v2-compact-more"><summary>Inspect architecture, source evidence and limitations</summary>
        <dl className="v2-defs">
          {sources.map(source => <div key={source.title}>
            <dt>{source.title}</dt>
            <dd><p className="v2-kicker">{source.status}</p><p className="v2-prose">{source.description}</p><a className="v2-link" href={source.href}>Inspect source</a></dd>
          </div>)}
          <div><dt>Trust Fabric · verification lab</dt><dd><p className="v2-kicker">Synthetic demonstration</p><p className="v2-prose">Verify a signed synthetic action receipt, change the artifact and inspect failure results. Five bounded cross-product source-level demos are independently tested; production signing, live runtime interoperability and blockchain anchoring remain proposed.</p><p><a className="v2-link" href="/trust-fabric.html">Try the public verification lab</a> · <a className="v2-link" href="/ai-web3-briefing.html">Read the 10-part briefing</a></p><a className="v2-link" href="https://github.com/AndrewLamSingapore/orqevia/pull/503">Inspect proposal and release gates</a></dd></div>
        </dl>
        </details>
        <p className="v2-note">JARVIS PRIME is retired. ORQEVIA is the successor. Source, test results, observed deployment and independent outcomes remain distinct. No new wallet authority, token issuance, private records or credentials are exposed.</p>
        <div className="v2-value-trust"><Link className="v2-link" to="/orqevia">Explore ORQEVIA</Link><Link className="v2-link" to="/about#trust">Public Trust Centre</Link><a className="v2-link" href="https://github.com/AndrewLamSingapore">GitHub portfolio</a></div>
      </div>
    </section>
  );
}
