import React from 'react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';

const live = 'https://living-worlds-andrew-lam-singapore.vercel.app/';
const repo = 'https://github.com/AndrewLamSingapore/living-worlds';
const releaseRecord = `${repo}/blob/main/docs/PRODUCTION_DEPLOYMENT_STATUS_20261129.md`;

const boundaries = [
  ['Evidence boundary', 'Implemented software and deployed infrastructure are evidenced. Narrative quality, market demand, retention and commercial viability are not yet validated.'],
  ['Authority boundary', 'The model proposes bounded narrative. Living Worlds retains authority for its campaign state, rules, permissions, verification, events and audit records.'],
  ['Isolation boundary', 'Living Worlds owns its GitHub repository, Supabase database and Vercel deployment. Authority Engine publishes evidence and navigation only; it does not control player data or game actions.'],
];

export default function LivingWorlds() {
  return <>
    <SEO
      title="Living Worlds — Persistent AI Storytelling"
      description="Explore the live narrative guest preview, read-only tabletop board, and playable browser-only tabletop practice. Saved tabletop sessions remain in staged development."
    />
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="eyebrow">BUILD · E2 WORKING PROTOTYPE</div>
      <h1 className="mt-5 text-5xl md:text-7xl font-black text-white">Enter a world that remembers.</h1>
      <p className="mt-6 max-w-3xl text-xl text-slate-300">
        Choose an original story opening and explore a persistent guest campaign. No email or password is required;
        guest access stays with your browser. Living Worlds is independently deployed and owns its game authority.
      </p>

      <figure className="mt-10 overflow-hidden rounded-3xl border border-white/15"><img src="/cinematic-assets/ashen.webp" alt="Illustrated fantasy adventurers in the world of the Ashen Gate" className="w-full aspect-video object-cover" decoding="async"/><figcaption className="px-5 py-3 text-sm text-slate-300">The Ashen Gate · Concept illustration, not gameplay footage.</figcaption></figure>
      <div className="mt-10 grid md:grid-cols-3 gap-5">
        {boundaries.map(([heading, description]) => <article key={heading} className="p-6 rounded-2xl border border-white/10 bg-white/[.03]">
          <h2 className="font-bold text-white">{heading}</h2>
          <p className="mt-3 text-slate-400">{description}</p>
        </article>)}
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-white">What is available today</h2>
        <div className="mt-5 grid md:grid-cols-2 gap-5">
          <article className="p-6 rounded-2xl border border-emerald-300/20 bg-emerald-300/[.04]">
            <div className="eyebrow">Live · Public guest preview</div>
            <h3 className="mt-3 text-xl font-bold text-white">Narrative Living Worlds</h3>
            <p className="mt-3 text-slate-300">Three original story openings, persistent campaign architecture, governed GM reasoning and deterministic rule checks. Guest continuity is browser-bound.</p>
            <a className="mt-4 inline-block text-emerald-200 underline underline-offset-4" href={live} target="_blank" rel="noopener noreferrer">Explore the narrative experience</a>
          </article>
          <article className="p-6 rounded-2xl border border-amber-300/20 bg-amber-300/[.04]">
            <div className="eyebrow">Live · Read-only board + playable local practice</div>
            <h3 className="mt-3 text-xl font-bold text-white">The Broken Seal tabletop</h3>
            <p className="mt-3 text-slate-300">Inspect the original six-region board and rule-verified sample moments, then play a separate browser-only practice adventure with moves and skill cards. Practice has no login, network game actions or saves; reloading resets progress.</p>
            <div className="mt-4 flex flex-wrap gap-4"><a className="inline-block text-amber-200 underline underline-offset-4" href={`${live}tabletop/practice`} target="_blank" rel="noopener noreferrer">Play free browser practice</a><a className="inline-block text-amber-200 underline underline-offset-4" href={`${live}tabletop/`} target="_blank" rel="noopener noreferrer">Inspect the read-only board</a></div>
          </article>
        </div>
        <p className="mt-5 max-w-4xl text-slate-400">
          Server-authoritative tabletop turns, private saved state and real guest recovery have passed isolated development tests,
          but the new tabletop SQL and Edge Function have not been deployed to production. Hosted staging and release acceptance are still required.
        </p>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-white">What the current evidence supports</h2>
        <ul className="mt-5 space-y-3 text-slate-300">
          <li>✓ Persistent campaign, character, quest, faction and world-state architecture</li>
          <li>✓ Governed GM Reasoner with deterministic authority and safe fallback</li>
          <li>✓ Multiplayer OWNER / GM / PLAYER / SPECTATOR role separation in the narrative system</li>
          <li>✓ Server-authoritative inventory, equipment, rulesets and deterministic combat</li>
          <li>✓ JWT-protected narrative action functions, tenant-aware RLS, Event Bus and Audit Trail</li>
          <li>✓ Separate GitHub, database and deployment ownership</li>
        </ul>
      </div>

      <div className="mt-12 p-6 rounded-2xl border border-amber-400/20 bg-amber-400/[.04]">
        <div className="eyebrow">Evidence status · 29 November 2026</div>
        <p className="mt-3 text-slate-300">
          <strong className="text-white">E2 — working prototype.</strong> The canonical public site and tabletop inspection page were observed serving HTTP 200,
          and the configuration-only health response matched the deployed main revision. These observations do not establish full guest gameplay acceptance,
          working hosted tabletop sessions, retention, commercial value or multi-user outcomes.
          <a className="ml-2 text-amber-200 underline underline-offset-4" href={releaseRecord} target="_blank" rel="noopener noreferrer">Read the dated production record</a>.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <a className="premium-button px-6 py-3 rounded-full font-semibold" href={live} target="_blank" rel="noopener noreferrer">Explore Living Worlds</a>
        <a className="px-6 py-3 rounded-full border border-white/15 text-slate-200" href={`${live}product-previews.html`} target="_blank" rel="noopener noreferrer">Explore worlds & previews</a>
        <a className="px-6 py-3 rounded-full border border-white/15 text-slate-200" href={repo} target="_blank" rel="noopener noreferrer">Inspect the source</a>
        <Link className="px-6 py-3 rounded-full border border-white/15 text-slate-200" to="/contact?source=living-worlds&intent=collaboration">Discuss creative collaboration</Link>
      </div>
    </section>
  </>;
}
