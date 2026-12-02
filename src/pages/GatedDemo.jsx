import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function GatedDemo() {
  return <><SEO title="Technical demonstration enquiries" description="Request a discussion about public evidence or a separately authorised technical demonstration." noindex />
  <section className="min-h-[65vh] bg-slate-950 text-slate-100 px-6 py-24">
    <div className="max-w-3xl mx-auto"><p className="text-emerald-300 font-semibold uppercase tracking-wider">Technical demonstration enquiries</p>
    <h1 className="mt-5 text-4xl font-bold">Explore the evidence first.</h1>
    <p className="mt-5 text-slate-300 leading-relaxed">This route does not host confidential material or collect recruiter details. The former client-side access simulation is retired; entering contact information did not authenticate a visitor. Any restricted demonstration requires a separately authorised environment.</p>
    <div className="mt-8 flex flex-wrap gap-4"><Link className="premium-button px-6 py-3 rounded-full font-semibold" to="/evidence">Inspect public evidence</Link><Link className="ghost-button px-6 py-3 rounded-full font-semibold" to="/demo">Try the synthetic simulator</Link><Link className="ghost-button px-6 py-3 rounded-full font-semibold" to="/contact?source=authority-engine&intent=role">Discuss a technical demonstration</Link></div>
    </div>
  </section></>;
}
