import React from 'react';
import { ArrowRight, BadgeCheck, BarChart3, Boxes, Building2, CheckCircle2, ClipboardCheck, Container, MapPin, ShieldCheck, TimerReset } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import MaxwellToolkitDemo from '../components/MaxwellToolkitDemo';
import MaxwellClientsPartners from '../components/MaxwellClientsPartners';

const services = [
  {
    Icon: Container,
    title: '20ft and 40ft containers',
    text: 'Job-based stuffing and unstuffing scoped around the container, load characteristics and required completion.',
  },
  {
    Icon: Boxes,
    title: 'SKU-sensitive handling',
    text: 'Quotations account for service complexity rather than treating every container as identical work.',
  },
  {
    Icon: ClipboardCheck,
    title: 'Clear job accountability',
    text: 'Each enquiry is defined by operation, location, timing and relevant handling conditions before confirmation.',
  },
];

const quoteDrivers = [
  'Stuffing or unstuffing operation',
  '20ft or 40ft container size',
  'Number of containers',
  'SKU count and handling complexity',
  'Work location and required date',
  'Waiting, access or special operating conditions',
];

const companyParticulars = [
  ['Unique Entity Number (UEN)', '202441264C'],
  ['Registration date', '8 October 2024'],
  ['Legal entity type', 'Exempt private company limited by shares'],
  ['Primary business activity', 'Courier activities other than national post activities'],
  ['Secondary business activity', 'Supporting services to land transport N.E.C.'],
  ['Jurisdiction', 'Singapore'],
];

export default function MaxwellExcel() {
  return (
    <div className="bg-[#050807] min-h-screen pt-28 pb-24 text-slate-100 overflow-hidden">
      <SEO
        title="Maxwell Excel Service — Singapore Container Stuffing & Unstuffing"
        description="Maxwell Excel Service Pte. Ltd. (UEN 202441264C): job-scoped 20ft and 40ft container stuffing and unstuffing in Singapore. Analytics and AI remain exploratory."
      />
      <nav aria-label="Maxwell company navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-4 border-b border-white/10">
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-slate-200">
          <li><a href="#maxwell-home" className="hover:text-emerald-200">Overview</a></li>
          <li><a href="#maxwell-company" className="hover:text-emerald-200">About us</a></li>
          <li><a href="#maxwell-services" className="hover:text-emerald-200">Our services</a></li>
          <li><a href="#maxwell-clients-partners" className="hover:text-emerald-200">Our clients &amp; partners</a></li>
          <li><a href="#maxwell-approach" className="hover:text-emerald-200">Our approach</a></li>
          <li><a href="/maxwell-capability.html" className="hover:text-emerald-200">Company profile</a></li>
          <li><Link to="/contact?source=maxwell-excel" className="text-emerald-200 underline underline-offset-4">Request a quote</Link></li>
        </ul>
      </nav>
      <section id="maxwell-home" className="relative scroll-mt-28 px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-20%] right-[-12%] h-[520px] w-[520px] rounded-full bg-emerald-500/[0.08] blur-[130px]" />
          <div className="hero-grid absolute inset-0 opacity-25" />
        </div>
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1.15fr_.85fr] gap-12 items-center">
          <div>
            <img
              src="/maxwell-excel-logo.jpeg"
              alt="Maxwell Excel company logo"
              className="mb-8 h-32 w-32 rounded-2xl bg-white object-contain shadow-2xl shadow-blue-950/30 ring-1 ring-white/15 sm:h-36 sm:w-36"
            />
            <div className="eyebrow">Maxwell Excel Service Pte. Ltd.</div>
            <h1 className="mt-5 text-5xl sm:text-7xl font-black tracking-[-0.06em] leading-[.9] text-white">Container handling.<br /><span className="text-gradient">Built around your job.</span></h1>
            <p className="mt-7 max-w-2xl text-lg sm:text-xl leading-relaxed text-slate-400">Singapore container stuffing and unstuffing, coordinated around your cargo, site and schedule. We review each 20ft or 40ft container assignment with you, from quantities and SKU complexity to timing and access, before confirming the scope.</p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold tracking-wide">
              <span className="rounded-full border border-emerald-300/25 bg-emerald-400/[0.08] px-3 py-2 text-emerald-200">Established work · Container operations</span>
              <span className="rounded-full border border-amber-300/25 bg-amber-400/[0.07] px-3 py-2 text-amber-200">Development direction · Analytics & AI</span>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact?source=maxwell-excel" className="premium-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">Request a quote <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/about" className="ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">Meet our operating leadership</Link>
              <a href="/maxwell-capability.html" className="ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">View / print company profile</a>
              <a href="https://www.linkedin.com/company/maxwell-excel-service-pte-ltd/" target="_blank" rel="noopener noreferrer" className="ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">Maxwell on LinkedIn <ArrowRight className="w-4 h-4" /></a>
            </div>
            <address className="mt-7 not-italic text-sm leading-relaxed text-slate-300">
              <span className="block font-semibold text-emerald-200">Direct Maxwell business enquiries</span>
              <a className="mt-2 inline-block hover:text-white underline underline-offset-4" href="tel:+6594452260">+65 9445 2260</a>
              <span className="mx-3 text-slate-600" aria-hidden="true">·</span>
              <a className="inline-block hover:text-white underline underline-offset-4 break-all" href="mailto:maxwell1008acc@gmail.com">maxwell1008acc@gmail.com</a>
            </address>
          </div>
          <div className="signal-card rounded-[2rem] p-7 sm:p-9">
            <Building2 className="w-8 h-8 text-emerald-300" />
            <div className="mt-10 text-sm tracking-[.18em] text-amber-300 font-bold">VERIFIED OPERATING EVIDENCE</div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5"><div className="text-3xl font-black text-white">391</div><div className="mt-2 text-sm text-slate-500">anonymised job records</div></div>
              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5"><div className="text-3xl font-black text-white">7</div><div className="mt-2 text-sm text-slate-500">reporting periods</div></div>
              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5"><div className="text-3xl font-black text-white">20ft</div><div className="mt-2 text-sm text-slate-500">container service</div></div>
              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5"><div className="text-3xl font-black text-white">40ft</div><div className="mt-2 text-sm text-slate-500">container service</div></div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-600">Records are verified and anonymised. Customer identity, negotiated prices and worker information are not published.</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.07]" aria-labelledby="maxwell-operations-heading">
        <div className="grid lg:grid-cols-[1.08fr_.92fr] gap-10 lg:gap-16 items-center">
          <figure className="overflow-hidden rounded-[2rem] border border-white/[0.12] bg-[#111916] shadow-2xl shadow-black/40">
            <img
              src="/maxwell-container-operations-collage.webp"
              alt="Six views of containers with stacked cartons during Maxwell container handling operations; container identification numbers are concealed."
              width="1254"
              height="1254"
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
            <figcaption className="border-t border-white/[0.08] px-5 py-4 text-xs leading-relaxed text-slate-400">
              Composite based on operations photographs. Container and customer identifiers are concealed; some details have been adjusted in the image edit.
            </figcaption>
          </figure>
          <div>
            <div className="eyebrow">Singapore container operations</div>
            <h2 id="maxwell-operations-heading" className="mt-4 text-4xl sm:text-5xl font-black tracking-[-0.04em] text-white">See the work behind the service.</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-400">From tightly packed cartons to different load configurations, practical container handling starts with understanding the work on the ground.</p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">Maxwell coordinates stuffing and unstuffing services for <span className="font-semibold text-slate-100">20ft and 40ft containers</span> in Singapore. Job requirements, access, timing and handling complexity shape each quotation.</p>
            <div className="mt-7 flex flex-wrap gap-2 text-sm font-semibold">
              <span className="rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-4 py-2 text-emerald-200">20ft &amp; 40ft handling</span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-slate-300">Stuffing &amp; unstuffing</span>
            </div>
            <Link to="/contact?source=maxwell-excel" className="mt-9 premium-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">Contact Maxwell Excel Service <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.07]" id="maxwell-company" style={{ scrollMarginTop: "7rem" }} aria-labelledby="company-particulars-heading">
        <div className="grid lg:grid-cols-[.72fr_1.28fr] gap-10 lg:gap-16 items-start">
          <div>
            <BadgeCheck className="w-8 h-8 text-emerald-300" />
            <div className="mt-8 eyebrow">Registered company particulars</div>
            <h2 id="company-particulars-heading" className="mt-4 text-4xl sm:text-5xl font-black text-white">A named, registered Singapore entity.</h2>
            <p className="mt-5 text-base leading-relaxed text-slate-400">These particulars identify the legal operating entity behind the service. The registered residential address is intentionally not republished here.</p>
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-4 py-2 text-sm font-bold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
              Live company
            </div>
          </div>
          <dl className="signal-card rounded-[2rem] divide-y divide-white/[0.07] px-6 sm:px-8">
            {companyParticulars.map(([label, value]) => (
              <div key={label} className="grid sm:grid-cols-[.78fr_1.22fr] gap-2 sm:gap-8 py-5 sm:py-6">
                <dt className="text-sm font-semibold text-slate-500">{label}</dt>
                <dd className="text-base font-semibold leading-relaxed text-slate-100">{value}</dd>
              </div>
            ))}
            <div className="grid sm:grid-cols-[.78fr_1.22fr] gap-2 sm:gap-8 py-5 sm:py-6">
              <dt className="text-sm font-semibold text-slate-500">Issuance agency</dt>
              <dd className="text-base font-semibold text-slate-100">Accounting and Corporate Regulatory Authority (ACRA)</dd>
            </div>
          </dl>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-slate-600">Company particulars reproduced from the registry record supplied for this Authority Engine entry.</p>
      </section>

      <section id="maxwell-services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 scroll-mt-28 border-t border-white/[0.07]" aria-labelledby="maxwell-service-title">
        <div className="max-w-3xl"><div className="eyebrow">Our services</div><h2 id="maxwell-service-title" className="mt-4 text-4xl sm:text-5xl font-black text-white">The job defines the service.</h2><p className="mt-5 text-lg text-slate-400">The quotation begins with the real operating conditions so expectations are clear before deployment.</p></div>
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {services.map(({ Icon, title, text }) => (
            <div key={title} className="system-card rounded-3xl p-7">
              <Icon className="w-7 h-7 text-emerald-300" />
              <h3 className="mt-12 text-2xl font-black text-white">{title}</h3>
              <p className="mt-3 text-slate-400 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <MaxwellClientsPartners />

      <section id="maxwell-approach" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 scroll-mt-28 border-t border-white/[0.07]" aria-labelledby="maxwell-approach-title">
        <div className="eyebrow">Our approach</div>
        <h2 id="maxwell-approach-title" className="mt-4 text-4xl sm:text-5xl font-black text-white">From your enquiry to a clear work scope.</h2>
        <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ['01', 'Understand the job', 'Share operation, container size, quantity, cargo and site requirements.'],
            ['02', 'Review the scope', 'Discuss SKU complexity, access, schedule and any special handling conditions.'],
            ['03', 'Confirm quotation', 'Agree the scope and commercial terms before scheduling work.'],
            ['04', 'Coordinate the assignment', 'Confirm operational arrangements and communicate any changes with the relevant parties.'],
          ].map(([step,title,copy])=><li key={step} className="system-card rounded-3xl p-6"><span className="text-sm font-bold text-emerald-300">{step}</span><h3 className="mt-5 text-xl font-black text-white">{title}</h3><p className="mt-3 leading-relaxed text-slate-400">{copy}</p></li>)}
        </ol>
        <p className="mt-6 text-sm text-slate-400">Availability, terms and work arrangements are confirmed per assignment. This is a service enquiry process, not a guaranteed booking.</p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.07]" aria-labelledby="intelligence-heading">
        <div className="grid lg:grid-cols-[.88fr_1.12fr] gap-10 lg:gap-16 items-start">
          <div>
            <BarChart3 className="w-8 h-8 text-amber-300" />
            <div className="mt-8 eyebrow">Operational intelligence · Development direction</div>
            <h2 id="intelligence-heading" className="mt-4 text-4xl sm:text-5xl font-black text-white">From job records to better planning questions.</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-400">Real container operations create useful evidence about workload, job complexity and service variation. We are exploring how structured data, simple dashboards and AI-assisted analysis can support clearer future decisions.</p>
            <p className="mt-4 text-sm leading-relaxed text-amber-200/80">This is a development direction, not a claim that Maxwell currently delivers a commercial AI product or measured AI-driven performance gains.</p>
            <Link to="/contact?source=maxwell-analytics" className="mt-8 ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">Contact Maxwell Excel Service <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid gap-4">
            <div className="signal-card rounded-3xl p-7">
              <div className="text-xs font-bold tracking-[.16em] text-emerald-300">REAL OPERATING EVIDENCE</div>
              <h3 className="mt-3 text-2xl font-black text-white">391 anonymised container jobs</h3>
              <p className="mt-3 leading-relaxed text-slate-400">Seven reporting periods show how job volume, handling complexity and amendments can become traceable management information. Customer and worker details remain private.</p>
              <Link to="/evidence" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-emerald-200">Explore the evidence <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="signal-card rounded-3xl p-7">
              <div className="text-xs font-bold tracking-[.16em] text-amber-300">ILLUSTRATIVE ANALYTICS WORK</div>
              <h3 className="mt-3 text-2xl font-black text-white">Complexity-aware manpower planning</h3>
              <p className="mt-3 leading-relaxed text-slate-400">A separate synthetic case study explores container complexity scoring and capacity planning. It is a portfolio demonstration—not a workplace deployment or a measured service result.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-12 lg:gap-20 items-start">
          <div>
            <div className="eyebrow">Quotation inputs</div>
            <h2 className="mt-4 text-4xl sm:text-5xl font-black text-white">Tell us what the work actually requires.</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-400">Complete information produces a faster, clearer quotation and reduces avoidable exceptions on the day of work.</p>
          </div>
          <div className="signal-card rounded-[2rem] p-7 sm:p-9">
            <div className="grid sm:grid-cols-2 gap-4">
              {quoteDrivers.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-black/15 p-4">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="rounded-[2rem] border border-amber-300/15 bg-amber-300/[0.035] p-8 sm:p-12 grid md:grid-cols-3 gap-8">
          <div><ShieldCheck className="w-7 h-7 text-amber-300" /><h3 className="mt-6 text-xl font-black text-white">Evidence boundary</h3><p className="mt-3 text-sm leading-relaxed text-slate-400">No unverified profit, savings, productivity or expansion claim is presented.</p></div>
          <div><TimerReset className="w-7 h-7 text-amber-300" /><h3 className="mt-6 text-xl font-black text-white">Scope before confirmation</h3><p className="mt-3 text-sm leading-relaxed text-slate-400">Timing, access and special conditions should be disclosed before the service is confirmed.</p></div>
          <div><MapPin className="w-7 h-7 text-amber-300" /><h3 className="mt-6 text-xl font-black text-white">Singapore operations</h3><p className="mt-3 text-sm leading-relaxed text-slate-400">Service availability depends on the requested location, date and operating requirements.</p></div>
        </div>
      </section>

      <MaxwellToolkitDemo />

      <section className="px-4 sm:px-6 lg:px-8 pt-16">
        <div className="max-w-5xl mx-auto text-center rounded-[2.2rem] border border-white/[0.08] bg-gradient-to-br from-emerald-400/[0.08] to-white/[0.02] p-10 sm:p-16">
          <div className="eyebrow">Request a quotation</div>
          <h2 className="mt-5 text-4xl sm:text-6xl font-black tracking-[-0.05em] text-white">Start with the container job.</h2>
          <p className="mt-5 text-lg text-slate-400">Provide the operation, container size, quantity, location, required date and handling conditions.</p>
          <Link to="/contact?source=maxwell-excel" className="mt-9 premium-button inline-flex items-center gap-2 px-7 py-4 rounded-full font-bold">Contact Maxwell Excel Service <ArrowRight className="w-4 h-4" /></Link>
          <p className="mt-6 text-sm text-slate-300">Or contact Maxwell directly: <a href="tel:+6594452260" className="text-emerald-200 underline underline-offset-4">+65 9445 2260</a> · <a href="mailto:maxwell1008acc@gmail.com" className="text-emerald-200 underline underline-offset-4 break-all">maxwell1008acc@gmail.com</a></p>
          <div className="mt-8 text-sm text-slate-600">Maxwell Excel Service Pte. Ltd. · Singapore UEN 202441264C</div>
        </div>
      </section>
    </div>
  );
}
