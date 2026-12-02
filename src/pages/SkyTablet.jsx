import React from 'react';
import { ArrowLeft, ExternalLink, Package, Compass, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const liveUrl='https://sky-tablet.vercel.app/';
const repoUrl='https://github.com/AndrewLamSingapore/sky-tablet';

export default function SkyTablet(){
 return <div className="min-h-screen bg-[#050807] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8">
  <div className="max-w-6xl mx-auto">
   <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft className="w-4 h-4"/>Back to Authority Engine</Link>
   <div className="mt-10 grid lg:grid-cols-[1.05fr_.95fr] gap-10 items-start">
    <div>
     <div className="eyebrow">INDEPENDENT CURATED COMMERCE · IN DEVELOPMENT</div>
     <h1 className="mt-4 text-5xl sm:text-7xl font-black tracking-[-0.055em] leading-[.94]">Sky Tablet</h1>
     <h2 className="mt-6 text-3xl font-bold text-amber-200">The art of choosing well.</h2>
     <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">Less noise. Better objects. A considered approach to useful design, practical everyday essentials and objects that inspire curiosity.</p>
     <p className="mt-4 text-sm leading-relaxed text-slate-300">Public development preview · no products available for purchase.</p>
     <div className="mt-8 flex flex-wrap gap-3">
      <a href={liveUrl} target="_blank" rel="noreferrer" className="premium-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">Explore curated commerce <ExternalLink className="w-4 h-4"/></a>
      <a href={repoUrl} target="_blank" rel="noreferrer" className="ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">Inspect source</a>
     </div>
    </div>
    <div className="rounded-[2rem] border border-white/[0.09] bg-white/[0.025] p-7 sm:p-9">
     <div className="text-sm font-bold tracking-[.18em] text-amber-300">RESEARCH COLLECTIONS</div>
     <div className="mt-7 space-y-6">
      <div className="flex gap-4"><Package className="w-6 h-6 shrink-0 text-emerald-300"/><div><h2 className="font-bold">Workspace</h2><p className="mt-1 text-sm text-slate-300">Thoughtful desk accessories, organisation and passive device supports.</p></div></div>
      <div className="flex gap-4"><ShieldCheck className="w-6 h-6 shrink-0 text-emerald-300"/><div><h2 className="font-bold">Everyday Carry</h2><p className="mt-1 text-sm text-slate-300">Practical organisers and compact essentials for work and travel.</p></div></div>
      <div className="flex gap-4"><Compass className="w-6 h-6 shrink-0 text-emerald-300"/><div><h2 className="font-bold">Discovery</h2><p className="mt-1 text-sm text-slate-300">Curious objects at the intersection of design, science and craft.</p></div></div>
     </div>
    </div>
   </div>
   <section className="mt-12 rounded-[2rem] border border-amber-300/25 bg-amber-300/[0.04] p-7 sm:p-10">
    <div className="eyebrow">Selection standard</div><h2 className="mt-3 text-3xl font-black">Every object needs a reason to belong.</h2><p className="mt-4 max-w-2xl text-slate-300 leading-relaxed">Evaluate usefulness, construction, design, value and delivery reliability. Safety, lawful sourcing and accurate specifications are mandatory. Dropshipping is a potential fulfilment method, not a verified operating model.</p><a href={repoUrl+'/blob/main/docs/COMMERCE-PIVOT.md'} className="mt-6 inline-flex text-amber-200 underline">Read selection and launch gates</a>
    <p className="mt-5 text-sm text-slate-300">No qualified catalogue, verified supplier, live checkout or commercial performance is claimed.</p>
    <Link to="/contact?source=sky-tablet&intent=collaboration" className="premium-button mt-6 inline-flex rounded-full px-6 py-3 font-semibold">Discuss a commerce collaboration ↗</Link>
   </section>
   <section className="mt-12 rounded-[2rem] border border-emerald-300/15 bg-emerald-300/[0.035] p-7 sm:p-10">
    <div className="eyebrow">Preserved heritage</div>
    <h2 className="mt-3 text-2xl sm:text-3xl font-black">Where curiosity began.</h2>
    <p className="mt-4 max-w-4xl text-slate-300 leading-relaxed">The original Mesopotamian cinematic and learning experience remains separate from the commerce preview. Its historical and astronomical interpretations are educational, not scholarly reconstruction.</p>
    <a href={liveUrl+'heritage.html'} className="mt-6 inline-flex text-amber-200 underline">Explore the original cinematic experience ↗</a>
   </section>
  </div>
 </div>
}
