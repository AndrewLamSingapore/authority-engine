import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Container, Handshake, ClipboardCheck, ArrowRight } from 'lucide-react';

const prospectiveRelationships = [
  { Icon: Building2, title: 'Warehouses and distribution centres', text: 'Discuss container loading or unloading at your facility, with site access, cargo and timing agreed in advance.' },
  { Icon: Container, title: 'Freight forwarders and logistics providers', text: 'Discuss job-scoped container handling that fits your transport and customer schedules.' },
  { Icon: Handshake, title: 'Importers, exporters and businesses', text: 'Discuss 20ft or 40ft container requirements, quantities and SKU complexity before quotation.' },
];

export default function MaxwellClientsPartners() {
  return (
    <section id="maxwell-clients-partners" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 scroll-mt-28 border-t border-white/[0.07]" aria-labelledby="maxwell-clients-title">
      <div className="eyebrow">Our clients &amp; partners</div>
      <h2 id="maxwell-clients-title" className="mt-4 text-4xl sm:text-5xl font-black tracking-tight text-white">Good working relationships begin with clear expectations.</h2>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">We welcome enquiries from businesses and logistics partners seeking container stuffing and unstuffing in Singapore. We review the job together, agree its scope and coordinate the assignment against the confirmed requirements.</p>
      <h3 className="mt-12 text-2xl font-bold text-white">Who we welcome enquiries from</h3>
      <p className="mt-3 text-sm text-slate-300">Prospective client and partner categories — not a list of existing customers or endorsements.</p>
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        {prospectiveRelationships.map(({ Icon, title, text }) => (
          <article key={title} className="system-card rounded-3xl p-7">
            <Icon className="w-8 h-8 text-emerald-300" aria-hidden="true" />
            <h4 className="mt-5 text-xl font-bold text-white">{title}</h4>
            <p className="mt-3 leading-relaxed text-slate-300">{text}</p>
          </article>
        ))}
      </div>
      <div className="mt-12 signal-card rounded-3xl p-7 sm:p-9">
        <ClipboardCheck className="w-8 h-8 text-emerald-300" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-bold text-white">Operating experience you can inspect</h3>
        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div><dt className="text-sm text-slate-300">Anonymised container jobs</dt><dd className="mt-2 text-4xl font-black text-white">391</dd></div>
          <div><dt className="text-sm text-slate-300">Reporting periods</dt><dd className="mt-2 text-4xl font-black text-white">7</dd></div>
          <div><dt className="text-sm text-slate-300">Container sizes</dt><dd className="mt-2 text-4xl font-black text-white">20ft / 40ft</dd></div>
        </dl>
        <p className="mt-6 text-sm leading-relaxed text-slate-300">These figures describe the published anonymised operating dataset and service scope, not customer count, satisfaction, capacity or delivery performance.</p>
        <Link to="/evidence?grade=real" className="mt-5 inline-flex items-center gap-2 font-semibold text-emerald-300 underline underline-offset-4">Inspect operating evidence <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
      </div>
      <div className="mt-10 grid lg:grid-cols-2 gap-5">
        <article className="system-card rounded-3xl p-7">
          <h3 className="text-2xl font-bold text-white">Client references and testimonials</h3>
          <p className="mt-4 leading-relaxed text-slate-300">Named clients, partner logos and attributed testimonials are not published here without documented permission. We welcome feedback and references that clients choose to share through our business contact channel.</p>
          <a href="mailto:maxwell1008acc@gmail.com" className="mt-5 inline-block font-semibold text-emerald-300 underline underline-offset-4">Contact Maxwell about a reference</a>
        </article>
        <article className="system-card rounded-3xl p-7">
          <h3 className="text-2xl font-bold text-white">Let's discuss your container job</h3>
          <p className="mt-4 leading-relaxed text-slate-300">Tell us the container size, quantity, location, date and handling requirements. We will review the requested scope before confirming a quotation.</p>
          <Link to="/contact?source=maxwell-excel" className="mt-5 premium-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">Request a quote <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          <p className="mt-4 text-sm text-slate-300">Or call <a href="tel:+6594452260" className="text-emerald-200 underline underline-offset-4">+65 9445 2260</a>.</p>
        </article>
      </div>
    </section>
  );
}
