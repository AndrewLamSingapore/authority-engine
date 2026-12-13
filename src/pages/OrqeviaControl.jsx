import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BrainCircuit, FileSearch, Network, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import './orqevia-monochrome.css';
import OrqeviaCreationStudio from '../components/OrqeviaCreationStudio';
import { STUDIO_MODES as gatewayModes, createProjectBrief, serializeProjectBrief } from '../lib/orqevia-studio.mjs';

const CANONICAL_URL = '/data/orqevia-public-state.json';
const CONTACT_URL = '/contact?source=orqevia&intent=collaboration';
const scenarios = [
  { id: 'operations', label: 'An operating decision', question: 'The handover is unclear. What needs attention first?', context: 'A shift note mentions a late delivery. The plan still shows the original arrival time.', evidence: 'Compare the dated handover note with the latest carrier update. An old plan cannot confirm a new arrival time.', gap: 'The current arrival time and the person responsible for the next update are missing.', next: 'Confirm those two facts, then write a short handover with an owner and next checkpoint.', message: 'I explored the ORQEVIA handover example. I’d like to discuss an operating decision or handover challenge.' },
  { id: 'research', label: 'A research question', question: 'Two sources disagree. Which claim can you use?', context: 'A polished summary states a finding with certainty. The underlying source describes a limited experiment.', evidence: 'Follow the claim back to the original source. Compare its methods, date and stated limits.', gap: 'The result has not been shown to apply to your setting.', next: 'Keep the finding and its limits together. Identify what additional evidence would justify the decision.', message: 'I explored the ORQEVIA research example. I’d like to discuss evidence handling or a research collaboration.' },
  { id: 'build', label: 'A project idea', question: 'A useful idea. What would make it testable?', context: 'A team wants an AI assistant to reduce time spent preparing routine updates.', evidence: 'Map one real workflow, its inputs, who uses the output and how they judge whether it is useful.', gap: 'There is no measured baseline or agreed acceptance criterion yet.', next: 'Choose one bounded prototype. Measure the existing process and compare reviewed outputs before expanding.', message: 'I explored the ORQEVIA project example. I’d like to discuss a practical AI prototype or collaboration.' },
];
const principles = [
  [FileSearch, 'Evidence you can inspect', 'Follow a claim back to its source. Keep missing information visible.'],
  [BrainCircuit, 'Work shaped around the task', 'The intended architecture routes bounded work through deterministic, qualified local and cloud paths.'],
  [ShieldCheck, 'Actions with accountability', 'Keep permissions, task results and review evidence connected. Consequential actions retain specific controls.'],
];
const projects = [
  ['Authority Engine', 'Meet Andrew and inspect the operating evidence.', '/'],
  ['The Portal', 'Explore connections, sources and ideas.', '/portal'],
  ['VELYQUA', 'Explore evidence-led living-water software.', '/velyqua'],
  ['Living Worlds', 'Experience choices inside an interactive world.', '/living-worlds'],
  ['Sky Tablet', 'Explore an ancient city beneath a living sky.', '/sky-tablet'],
];

function downloadProjectBrief(brief) {
  const url = URL.createObjectURL(new Blob([serializeProjectBrief(brief)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'orqevia-project.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const experienceReleases = [
  ['v51', 'Objective-first Command Center', 828],
  ['v52', 'Mission draft safety and clear outcomes', 829],
  ['v53', 'Knowledge scope and accessible navigation', 831],
  ['v54', 'Live observations and efficient rendering', 832],
  ['v55', 'Responsive tables and readable identifiers', 833],
  ['v56', 'Map resource cleanup and recovery', 834],
];

function ExperienceEvidence() {
  return (
    <section id="experience-evidence" aria-labelledby="experience-title" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-12 sm:px-8 sm:py-16">
      <div className="eyebrow">Product experience · Engineering evidence</div>
      <h2 id="experience-title" className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">Designed for 10/10 UX and 10/10 UI.</h2>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-300">Our design target is exceptional usability and interface quality. Six consecutive improvements to the authenticated ORQEVIA workspace have merged with browser, quality and governance checks passing. These are source-level results, not a user rating or independent certification.</p>
      <div className="mt-7 grid gap-6 border-y border-white/20 py-6 sm:grid-cols-2">
        <div><h3 className="text-lg font-bold text-white">User experience</h3><p className="mt-2 text-sm leading-relaxed text-neutral-300">Review objectives before execution, preserve unfinished drafts, keep evidence scope explicit, and distinguish unsuccessful outcomes from completed work.</p></div>
        <div><h3 className="text-lg font-bold text-white">User interface</h3><p className="mt-2 text-sm leading-relaxed text-neutral-300">Objective-first layout, keyboard focus, stronger control contrast, responsive task records and updates that avoid unnecessary redraws.</p></div>
      </div>
      <details className="mt-5 rounded-xl border border-white/20 px-4 sm:px-5">
        <summary className="flex min-h-12 cursor-pointer items-center gap-2 py-3 text-sm font-semibold text-white">Inspect the six merged releases <span aria-hidden="true">↓</span></summary>
        <ul className="divide-y divide-white/10 pb-2">
          {experienceReleases.map(([version, title, pr]) => <li key={version}><a href={`https://github.com/AndrewLamSingapore/orqevia/pull/${pr}`} className="flex min-h-12 flex-wrap items-center justify-between gap-2 py-3 text-sm text-neutral-300 hover:text-white"><span><strong className="mr-2 text-white">{version}</strong>{title}</span><span className="inline-flex items-center gap-1">Merged PR #{pr}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /></span></a></li>)}
        </ul>
      </details>
      <p className="mt-5 text-sm leading-relaxed text-neutral-300">Evidence checked 13 December 2026. Authenticated production deployment, physical-device acceptance, measured performance and full accessibility conformance remain unverified. The public creation prototype and walkthrough are separate from the private workspace.</p>
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
        <a href="https://github.com/AndrewLamSingapore/orqevia/actions/runs/49112009452" className="inline-flex min-h-11 items-center gap-2 text-white">Latest browser and quality checks <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
        <a href="https://github.com/AndrewLamSingapore/orqevia/issues/773" className="inline-flex min-h-11 items-center gap-2 text-white">Remaining acceptance criteria <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
      </div>
    </section>
  );
}

function GatewayStudio() {
  const [mode, setMode] = useState(0);
  const [prompt, setPrompt] = useState('');
  const [brief, setBrief] = useState(null);
  const active = gatewayModes[mode];
  return (
    <section aria-labelledby="gateway-title" className="relative isolate overflow-hidden border-b border-white/10 bg-black pt-8 pb-16 sm:pt-12 sm:pb-20">
      <div className="relative mx-auto max-w-5xl px-4 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="oq-manifesto">
            <h1 id="gateway-title" className="text-4xl font-medium tracking-[.19em] text-white sm:text-6xl lg:text-7xl">ORQEVIA</h1>
            <p className="oq-manifesto-subtitle">Singaporean Innovation · Global Ambition</p>
            <div className="oq-manifesto-rule" aria-hidden="true" />
            <p className="oq-manifesto-statement">Nothing unnecessary.<br />Nothing misleading.</p>
            <div className="oq-manifesto-rule" aria-hidden="true" />
            <p className="oq-manifesto-action">Create. Validate. Execute. Publish.</p>
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">Explore the working keyless creation prototype and plan your next application. Live AI generation and hosted publication are development milestones.</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3"><a href="#creation-engine" className="premium-button inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-bold">Create a working app <ArrowRight className="h-4 w-4" /></a><a href="#project-planning" className="ghost-button inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold">Plan a project</a></div>
          <p className="mt-4 text-sm text-neutral-300">Three supported application types · No account or AI key required · Local browser prototype</p>
        </div>
        <div id="project-planning" className="mx-auto mt-10 max-w-3xl scroll-mt-28 rounded-3xl border border-white/25 bg-[#0b0b0b] p-4 shadow-none sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-semibold text-white">ORQEVIA Studio</span>
            <span className="text-xs font-semibold text-white">Interactive planning preview</span>
          </div>
          <div role="group" aria-label="Choose your objective" className="mt-5 flex flex-wrap gap-2">
            {gatewayModes.map((item, i) => <button key={item.name} type="button" aria-pressed={mode === i} onClick={() => {setMode(i); setBrief(null);}} className={`min-h-11 rounded-full border px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${mode === i ? 'border-white bg-white text-black' : 'border-white/20 text-neutral-300 hover:border-white'}`}>{item.name}</button>)}
          </div>
          <form className="mt-5" onSubmit={event => {event.preventDefault(); if (prompt.trim()) setBrief(createProjectBrief(active.id, prompt));}}>
            <label htmlFor="gateway-objective" className="text-sm font-semibold text-neutral-300">Describe your idea</label>
            <textarea id="gateway-objective" value={prompt} onChange={event => {setPrompt(event.target.value); setBrief(null);}} rows={4} maxLength={1200} required placeholder={active.sample} className="mt-2 w-full resize-y rounded-2xl border border-white/20 bg-[#0b0b0b] p-4 text-base text-white placeholder:text-neutral-300 focus-visible:outline-2 focus-visible:outline-white" />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <button type="button" onClick={() => {setPrompt(active.sample); setBrief(null);}} className="min-h-11 text-sm font-semibold text-white underline underline-offset-4">Use an example</button>
              <button type="submit" disabled={!prompt.trim()} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 font-bold text-black disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Preview project brief <ArrowRight className="h-4 w-4" /></button>
            </div>
          </form>
          <p className="mt-4 text-xs leading-relaxed text-neutral-300">This preview uses a local planning template, not a live AI model. The brief does not create or deploy software; the separate Creation Engine below assembles approved local applications. Your text stays in this page until you explicitly choose to discuss it. Avoid entering confidential information.</p>
          <div aria-live="polite" aria-atomic="true">
            {brief && <div className="mt-6 rounded-2xl border border-white/25 bg-[#0b0b0b] p-5">
              <div className="text-xs font-bold uppercase tracking-widest text-white">Draft · {brief.output}</div>
              <p className="mt-3 whitespace-pre-wrap break-words text-lg font-semibold text-white">{brief.objective}</p>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-neutral-300">{brief.steps.map(step => <li key={step}>{step}</li>)}</ol>
              <div className="mt-6 border-t border-white/10 pt-5">
                <h3 className="text-sm font-bold uppercase tracking-wide text-white">Suggested workspace structure</h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">{brief.screens.map((screen, index) => <div key={screen} className="rounded-xl border border-white/10 bg-white/[.03] p-3"><span className="text-xs text-neutral-300">0{index + 1}</span><p className="mt-2 font-semibold text-white">{screen}</p><span className="text-xs text-neutral-300">Proposed screen</span></div>)}</div>
                <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-white">Acceptance criteria</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-neutral-300">{brief.acceptance.map(check => <li key={check}>{check}</li>)}</ul>
                <button type="button" onClick={() => downloadProjectBrief(brief)} className="mt-5 inline-flex min-h-11 items-center rounded-full border border-white/40 px-4 font-semibold text-white focus-visible:outline-2 focus-visible:outline-white">Download project specification (JSON)</button>
              </div>
              <Link to={CONTACT_URL} state={{ inquiryType: 'ORQEVIA / Governed AI Conversation', message: 'I would like to discuss an ORQEVIA project. Objective: ' + brief.objective }} className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-white">Discuss this project <ArrowUpRight className="h-4 w-4" /></Link>
            </div>}
          </div>
        </div>
        <div className="mx-auto mt-7 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-neutral-300">
          <a href="#experience-evidence" className="min-h-11 inline-flex items-center gap-2 hover:text-white">UX and UI engineering evidence <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          <a href="#try-orqevia" className="min-h-11 inline-flex items-center gap-2 hover:text-white">Explore the decision walkthrough <ArrowRight className="h-4 w-4" /></a>
          <a href="https://github.com/AndrewLamSingapore/orqevia" className="min-h-11 inline-flex items-center gap-2 hover:text-white">Inspect the source <ArrowUpRight className="h-4 w-4" /></a>
        </div>
        <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-3">
          {[[ 'Provider choice', 'Target: qualified local and regional models, without a compulsory hosted AI provider.' ], [ 'Evidence by design', 'Review the sources, boundaries and records behind decisions.' ], [ 'Global ambition', 'Singaporean roots, with China and ASEAN as strategic markets.' ]].map(([title, description]) => <article key={title} className="rounded-2xl border border-white/10 bg-white/[.03] p-5"><h2 className="font-bold text-white">{title}</h2><p className="mt-2 text-sm leading-relaxed text-neutral-300">{description}</p></article>)}
        </div>
      </div>
    </section>
  );
}

export default function OrqeviaControl() {
  const [selected, setSelected] = useState('operations');
  const [showReasoning, setShowReasoning] = useState(false);
  const [evidenceMissing, setEvidenceMissing] = useState(false);
  const [systemSignal, setSystemSignal] = useState(null);
  const scenario = scenarios.find(item => item.id === selected);
  const receipt = evidenceMissing
    ? { state: 'Evidence incomplete', evidence: 'The supporting source is unavailable in this fictional example.', gap: 'Do not substitute a model guess for the missing source.', next: 'Request the original evidence. Keep the decision open until it can be reviewed.' }
    : { state: 'Next step proposed', evidence: scenario.evidence, gap: scenario.gap, next: scenario.next };
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/orqevia-status', { headers: { accept: 'application/json' }, signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(value => { if (!controller.signal.aborted) setSystemSignal(value); })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return <>
    <SEO title="ORQEVIA — Independent intelligence gateway" description="Explore ORQEVIA’s Singaporean vision for application creation, intelligence and automation. Preview a project brief, inspect the source and discuss collaboration." image="https://authority-engine-app.vercel.app/brands/orqevia/generated-original.png" favicon="/brands/orqevia/generated-original.png" />
    <div className="orqevia-public overflow-hidden">
      <GatewayStudio />
      <ExperienceEvidence />
      <OrqeviaCreationStudio />
      <section className="orqevia-hero relative py-12 sm:py-16">
        <div className="orqevia-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className="orqevia-orb orqevia-orb-one" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid xl:grid-cols-[.9fr_1.1fr] gap-12 xl:gap-16 items-center">
          <div>
            <div className="eyebrow">Evidence walkthrough · By Andrew Lam</div>
            <h2 className="mt-6 text-4xl sm:text-5xl font-black tracking-[-.055em] leading-tight text-white">How decisions stay accountable.</h2>
            <p className="mt-7 max-w-xl text-lg sm:text-xl leading-relaxed text-neutral-300">ORQEVIA connects objectives, useful tools and durable memory. Explore how a question becomes evidence, a next step and a recoverable record of work.</p>
            <p className="mt-5 text-sm text-neutral-300">Open public walkthrough. The operational workspace uses separate authenticated access.</p>
            <Link to="/orqevia/agents" className="mt-7 inline-flex items-center gap-2 text-sm text-white font-semibold"><Network className="w-4 h-4" /> Explore capabilities and reported evidence <ArrowUpRight className="w-4 h-4" /></Link>
          </div>
          <section id="try-orqevia" aria-label="Try an ORQEVIA decision walkthrough" className="scroll-mt-28 rounded-[2rem] border border-white/25 bg-[#0b0b0b] p-5 sm:p-8 shadow-none">
            <div className="flex justify-between gap-3 items-center"><span className="text-sm font-bold tracking-[.15em] text-white">QUESTION → EVIDENCE → NEXT STEP</span><BrainCircuit className="w-7 h-7 shrink-0 text-white" /></div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300">Illustrative walkthrough · Curated examples, not live AI output.</p>
            <div className="flex flex-wrap gap-2 mt-6" role="group" aria-label="Choose a decision example">
              {scenarios.map(item => <button type="button" key={item.id} aria-pressed={selected === item.id} onClick={() => { setSelected(item.id); setShowReasoning(false); setEvidenceMissing(false); }} className={`rounded-full border px-3 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${selected === item.id ? 'bg-white text-black border-white' : 'border-white/15 text-neutral-300 hover:border-white/60'}`}>{item.label}</button>)}
            </div>
            <div className="mt-7" aria-live="polite" aria-atomic="true">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{scenario.question}</h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-300">{scenario.context}</p>
            </div>
            <div className="mt-6 rounded-2xl border border-white/20 bg-[#0b0b0b] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-bold uppercase tracking-[.16em] text-white">Decision pathway</span><span className="text-xs text-neutral-300">Illustrative · no execution</span></div>
              <div className="relative mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2" aria-label="Decision pathway">
                {[["01", "Question", "Objective"], ["02", "Evidence", evidenceMissing ? "Unavailable" : "Example source"], ["03", "Next step", evidenceMissing ? "Review required" : "Proposed"]].map(([number, label, detail]) => <div key={number} className="rounded-xl border border-white/20 bg-[#0b0b0b] p-3"><span aria-hidden="true" className="text-xs font-mono text-white">{number}</span><p className="mt-2 font-bold text-white">{label}</p><p className="mt-1 text-xs text-neutral-300">{detail}</p></div>)}
              </div>
              <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 text-sm text-neutral-300"><input type="checkbox" checked={evidenceMissing} onChange={event => { setEvidenceMissing(event.target.checked); setShowReasoning(true); }} className="h-5 w-5 shrink-0 accent-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" /> Simulate an unavailable source</label>
              <p role="status" className="mt-2 text-sm font-semibold text-white">{receipt.state} · no action authorized</p>
            </div>
            <button type="button" aria-expanded={showReasoning} aria-controls="decision-reasoning" onClick={() => setShowReasoning(!showReasoning)} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{showReasoning ? 'Hide the reasoning' : 'See how to approach it'} <ArrowRight className={`w-4 h-4 transition-transform ${showReasoning ? 'rotate-90' : ''}`} /></button>
            <div id="decision-reasoning" hidden={!showReasoning} className="mt-3 space-y-4 border-t border-white/10 pt-5">
              {[["01 · Check the evidence", receipt.evidence], ["02 · Name what is missing", receipt.gap], ["03 · Define a next step", receipt.next]].map(([label, text]) => <div key={label}><h3 className="text-sm uppercase tracking-wide font-bold text-white">{label}</h3><p className="mt-2 text-sm leading-relaxed text-neutral-300">{text}</p></div>)}
              <Link to={CONTACT_URL} state={{ inquiryType: 'ORQEVIA / Governed AI Conversation', message: scenario.message }} className="inline-flex gap-2 items-center rounded-xl bg-white px-4 py-3 text-sm font-bold text-black">Explore a challenge like this with Andrew <ArrowUpRight className="w-4 h-4" /></Link>
              <p className="text-xs leading-relaxed text-neutral-300">Illustrative decision record only. No task is dispatched, no private record is read or written, and no permission is granted.</p>
            </div>
          </section>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl"><div className="eyebrow">The approach</div><h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-.04em] text-white">From a good question to work you can inspect.</h2><p className="mt-5 text-lg leading-relaxed text-neutral-300">My operations background shapes the questions: what changed, what can we trust, who owns the next step, and how will we know it helped?</p></div>
        <div className="mt-10 grid md:grid-cols-3 gap-4">{principles.map(([Icon, title, text]) => <article key={title} className="system-card rounded-3xl p-7"><Icon className="w-7 h-7 text-white" /><h3 className="mt-8 text-xl font-bold text-white">{title}</h3><p className="mt-3 text-sm leading-relaxed text-neutral-300">{text}</p></article>)}</div>
      </section>

      <section className="border-y border-white/10 bg-white/[.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-2 gap-12">
          <div><div className="eyebrow">One connected body of work</div><h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-.04em] text-white">One gateway.<br />Many possibilities.</h2><p className="mt-5 text-lg leading-relaxed text-neutral-300">Discover the connected portfolio through one entry point. ORQEVIA is the intended coordination layer; each app retains its own product purpose, data and release boundaries.</p><Link to={CONTACT_URL} className="mt-7 inline-flex items-center gap-2 font-bold text-white">Discuss a collaboration <ArrowRight className="w-4 h-4" /></Link></div>
          <nav aria-label="Explore Andrew’s connected work" className="divide-y divide-white/10">{projects.map(([name, text, to]) => <Link key={name} to={to} className="group flex justify-between gap-5 py-5 first:pt-0"><div><h3 className="font-bold text-xl text-white group-hover:text-white">{name}</h3><p className="mt-1 text-sm text-neutral-300">{text}</p></div><ArrowUpRight className="w-5 h-5 shrink-0 text-white" /></Link>)}</nav>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="rounded-3xl border border-white/10 p-6 sm:p-9">
          <div className="eyebrow">Inspect the evidence</div><h2 className="mt-4 text-3xl font-bold tracking-tight text-white">Follow the evidence behind the interface.</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-neutral-300">The current source uses direct capability handoffs, shared knowledge and recoverable execution records. A capability inventory describes responsibilities; it does not establish which workers or services are running.</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm"><span className="rounded-full border border-white/20 px-4 py-2 text-white">Keyless creation prototype</span><a href="https://github.com/AndrewLamSingapore/authority-engine/pull/226" className="rounded-full border border-white/20 px-4 py-2 text-neutral-300">Development PR and checks</a><a href="https://github.com/AndrewLamSingapore/orqevia/blob/main/ORQEVIA-CURRENT-STATE.md" className="rounded-full border border-white/20 px-4 py-2 text-neutral-300">Current source notes</a></div>
          <p className="mt-5 text-sm leading-relaxed text-neutral-300">The decision examples are curated illustrations; the keyless Creation Engine is a bounded interactive prototype. Private memory and task execution remain in the authenticated workspace. Public website response: Authority {systemSignal?.self?.state || 'not observed'} · Portal {systemSignal?.portal?.state || 'not observed'}.</p>
          <a href={CANONICAL_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white">Read the source record used here <ArrowUpRight className="w-4 h-4" /></a>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="rounded-[2rem] border border-white/20 bg-gradient-to-br from-white/[.03] to-transparent p-7 sm:p-12 text-center">
          <div className="eyebrow">Start with your question</div><h2 className="mt-5 text-4xl sm:text-5xl font-black tracking-[-.04em] text-white">Build with ORQEVIA.</h2><p className="mt-5 max-w-2xl mx-auto text-lg leading-relaxed text-neutral-300">Bring a product idea, operating challenge or research question. We welcome customer pilots, technology partnerships and strategic conversations that can accelerate the platform’s development.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to={CONTACT_URL} className="premium-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold">Talk with Andrew <ArrowRight className="w-4 h-4" /></Link><a href="https://www.linkedin.com/in/lam-teck-sing-andrew-79886719" target="_blank" rel="noopener noreferrer" className="ghost-button inline-flex items-center px-6 py-3.5 rounded-full font-bold">Connect on LinkedIn</a></div>
        </div>
      </section>

    </div>
  </>;
}
