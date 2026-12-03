import React from 'react';
import { ArrowLeft, ExternalLink, Orbit, Star, Languages } from 'lucide-react';
import { Link } from 'react-router-dom';

const liveUrl='https://sky-tablet.vercel.app/';
const repoUrl='https://github.com/AndrewLamSingapore/sky-tablet';

export default function SkyTablet(){
 return <div className="min-h-screen bg-[#050807] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8">
  <div className="max-w-6xl mx-auto">
   <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft className="w-4 h-4"/>Back to Authority Engine</Link>
   <figure className="mt-8 overflow-hidden rounded-3xl border border-white/15"><img src="/cinematic-assets/sky.webp" alt="Artistic interpretation of an ancient sky and Mesopotamian architecture" className="w-full aspect-[21/9] object-cover" decoding="async"/><figcaption className="px-5 py-3 text-sm text-slate-300">Genesis · Interpretive artwork, not a historical reconstruction.</figcaption></figure>
   <div className="mt-10 grid lg:grid-cols-[1.05fr_.95fr] gap-10 items-start">
    <div>
     <div className="eyebrow">PROJECT GENESIS · RESEARCH & EDUCATION</div>
     <h1 className="mt-4 text-5xl sm:text-7xl font-black tracking-[-0.055em] leading-[.94]">Sky Tablet — Project Genesis</h1>
     <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">The archaeology of civilisation. The architecture of reality. Explore independent research, cinematic education and mission-aligned learning collections in development. The original Mesopotamian experience remains part of Genesis.</p>
     <div className="mt-8 flex flex-wrap gap-3">
      <a href={liveUrl} target="_blank" rel="noreferrer" className="premium-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">Explore Project Genesis <ExternalLink className="w-4 h-4"/></a>
      <a href={repoUrl} target="_blank" rel="noreferrer" className="ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold"><ExternalLink className="w-4 h-4"/>Inspect source</a>
     </div>
    </div>
    <div className="rounded-[2rem] border border-white/[0.09] bg-white/[0.025] p-7 sm:p-9">
     <div className="text-sm font-bold tracking-[.18em] text-amber-300">WHAT IS INSPECTABLE</div>
     <div className="mt-7 space-y-6">
      <div className="flex gap-4"><Orbit className="w-6 h-6 shrink-0 text-emerald-300"/><div><h2 className="font-bold">A city you can explore</h2><p className="mt-1 text-sm text-slate-400">A guided cinematic journey through an interpreted Mesopotamian setting.</p></div></div>
      <div className="flex gap-4"><Star className="w-6 h-6 shrink-0 text-emerald-300"/><div><h2 className="font-bold">The night sky</h2><p className="mt-1 text-sm text-slate-400">A naturalistic star field and an educational Three Paths reveal. The sky is artistic, not a dated astronomical reconstruction.</p></div></div>
      <div className="flex gap-4"><Languages className="w-6 h-6 shrink-0 text-emerald-300"/><div><h2 className="font-bold">A tablet encounter</h2><p className="mt-1 text-sm text-slate-400">A spatial introduction to cuneiform, with interpretation and historical evidence clearly distinguished.</p></div></div>
     </div>
    </div>
   </div>
   <section className="mt-12 grid md:grid-cols-3 gap-4" aria-label="Genesis wings">
    {[
     ['Research','Explore the Earth–pyramid scaling experiment; numerical proximity does not establish ancient intent.','https://sky-tablet.vercel.app/#lab','Explore the experiment'],
     ['Experience','Explore the original cinematic journey, evidence lens and learning modules.','https://sky-tablet.vercel.app/heritage.html','Enter cinematic heritage'],
     ['Collections','Educational product concepts, subject to qualification. Nothing is available for purchase.','https://sky-tablet.vercel.app/#collections','Explore collection concepts']
    ].map(([title,copy,href,label])=><article className="system-card rounded-3xl p-6" key={title}><h2 className="text-xl font-bold">{title}</h2><p className="mt-3 text-slate-300">{copy}</p><a href={href} className="mt-5 inline-block text-emerald-300 underline">{label}</a></article>)}
   </section>
   <p className="mt-6 text-slate-300">Engineering learning: <a className="text-emerald-300 underline" href="https://github.com/AndrewLamSingapore/sky-tablet/blob/main/docs/CLOUD-ENGINEERING-LAB.md">Genesis Cloud Engineering Lab</a>. Local practical exercises; no cloud certification or migration claimed.</p>
   <section className="mt-12 rounded-[2rem] border border-amber-300/25 bg-amber-300/[0.04] p-7 sm:p-10">
    <div className="eyebrow">A conversation beyond the screen</div><h2 className="mt-3 text-3xl font-black">What would you like to bring to life?</h2><p className="mt-4 max-w-2xl text-slate-300 leading-relaxed">A research question, a learning experience or an idea for a useful tool. Tell me what caught your interest and what you have in mind.</p><Link to="/contact?source=sky-tablet&intent=research" className="premium-button mt-6 inline-flex rounded-full px-6 py-3 font-semibold">Discuss an idea with Andrew ↗</Link>
   </section>
   <section className="mt-16 rounded-[2rem] border border-emerald-300/15 bg-emerald-300/[0.035] p-7 sm:p-10">
    <div className="text-sm font-bold tracking-[.18em] text-amber-300">EVIDENCE BOUNDARY</div>
    <h2 className="mt-3 text-2xl sm:text-3xl font-black">A working interface is not automatically a scholarly source.</h2>
    <p className="mt-4 max-w-4xl text-slate-400 leading-relaxed">Genesis is merged in its owning repository. Scientific hypotheses, historical interpretation, commercial qualification and runtime acceptance remain separate. Historical and astronomical artwork is interpretive, not excavated evidence. No qualified catalogue or live checkout is claimed.</p>
   </section>
  </div>
 </div>
}
