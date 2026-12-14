import { useEffect, useRef, useState } from 'react';
import { MapPin, Send, ShieldCheck, CheckCircle2, Loader2, ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import SEO from '../components/SEO';
import { contactContext, inquiryTypesForSource } from '../lib/contact-context';
import { resolveContactFormId } from '../lib/contact-form-routing';
import { containerOperations, containerSizes, emptyContainerDetails, isMaxwellServiceRequest, prepareContainerDetails } from '../lib/maxwell-inquiry';

export default function Contact() {
  const location = useLocation();
  const context = contactContext(location.search, location.state);
  const isMaxwellInquiry = context.source === 'Maxwell Excel';
  return (
    <>
      <SEO
        title={isMaxwellInquiry ? 'Contact Maxwell Excel Service' : 'Contact Andrew Lam'}
        description={isMaxwellInquiry
          ? 'Contact Maxwell Excel Service Pte. Ltd. about 20ft and 40ft container stuffing and unstuffing in Singapore. Share the job details for a service quotation.'
          : 'Discuss employment opportunities in operations, analytics, applied AI and cloud support with Andrew Lam, or make a separate modular software enquiry.'}
        overridePage={isMaxwellInquiry}
        standaloneTitle={isMaxwellInquiry}
      />
      <ContactForm key={location.key} context={context} />
    </>
  );
}

function ContactForm({ context }) {
  const isMaxwellInquiry = context.source === 'Maxwell Excel';
  const [formData, setFormData] = useState(() => ({
    name: '',
    email: '',
    company: '',
    inquiryType: context.inquiryType,
    message: context.message,
  }));
  const [submitted, setSubmitted] = useState(false);
  const [containerDetails, setContainerDetails] = useState({ ...emptyContainerDetails });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const requestRef = useRef(null);
  const successRef = useRef(null);

  useEffect(() => () => requestRef.current?.abort(), []);
  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  const FORMSPREE_ID = resolveContactFormId(context.source, {
    authority: import.meta.env.VITE_FORMSPREE_ID,
    maxwell: import.meta.env.VITE_MAXWELL_FORMSPREE_ID,
  });
  const linkedinUrl = 'https://www.linkedin.com/in/lam-teck-sing-andrew-79886719';
  const companyLinkedinUrl = 'https://www.linkedin.com/company/144171349/';
  const serviceRequest = isMaxwellServiceRequest(context.source, formData.inquiryType);
  const contactLinkedinUrl = isMaxwellInquiry ? companyLinkedinUrl : linkedinUrl;

  const handleChange = (e) => setFormData((previous) => ({ ...previous, [e.target.name]: e.target.value }));
  const handleContainerChange = (e) => setContainerDetails((previous) => ({ ...previous, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (requestRef.current) return;
    if (!inquiryTypesForSource(context.source).includes(formData.inquiryType)) {
      setError('Please choose an enquiry type for this contact form.');
      return;
    }
    if (!formData.name.trim() || !formData.message.trim()) {
      setError('Please add your name and a message before sending.');
      return;
    }
    let serviceDetails = {};
    try {
      if (serviceRequest) serviceDetails = prepareContainerDetails(containerDetails);
    } catch (validationError) {
      setError(validationError.message);
      return;
    }
    const controller = new AbortController();
    requestRef.current = controller;
    let timedOut = false;
    const timeout = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 20000);
    setIsSubmitting(true);
    setError(null);
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({ ...formData, ...serviceDetails, name: formData.name.trim(), email: formData.email.trim(), message: formData.message.trim(), source: context.source, _subject: `${isMaxwellInquiry ? 'Maxwell Excel' : 'Authority Engine'}: ${formData.inquiryType}` })
      });
      if (!response.ok) {
        let message = response.status === 429 ? 'Too many enquiries were submitted. Please wait before trying again.' : 'Your message could not be sent. Please try again.';
        try {
          const data = await response.json();
          const details = Array.isArray(data?.errors) ? data.errors.map((item) => item?.message).filter((item) => typeof item === 'string').join(' ') : '';
          if (response.status !== 429) message = details || (typeof data?.error === 'string' ? data.error : message);
        } catch { /* keep safe fallback */ }
        throw new Error(message);
      }
      if (!controller.signal.aborted) {
        setSubmitted(true);
        setFormData({ name: '', email: '', company: '', inquiryType: context.inquiryType, message: '' });
        setContainerDetails({ ...emptyContainerDetails });
      }
    } catch (err) {
      if (timedOut) setError('Confirmation took too long. Your message may have arrived. You can also reach me on LinkedIn below.');
      else if (!controller.signal.aborted) setError(err instanceof TypeError ? 'The connection was interrupted. Your message may have arrived. Your draft is still here; check before resending or use the LinkedIn link.' : err.message || 'Your message could not be sent. Please try again.');
    } finally {
      clearTimeout(timeout);
      requestRef.current = null;
      if (!controller.signal.aborted || timedOut) setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#050807] text-slate-100 min-h-screen pt-28 pb-24 overflow-hidden">
      <div className="fixed inset-0 pointer-events-none"><div className="absolute top-24 right-[-12%] h-[520px] w-[520px] rounded-full bg-emerald-500/[0.07] blur-[130px]"/><div className="absolute bottom-0 left-[-10%] h-[420px] w-[420px] rounded-full bg-amber-400/[0.05] blur-[130px]"/></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[.85fr_1.15fr] gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-32">
            <div className="eyebrow">{isMaxwellInquiry ? 'Maxwell Excel Service · Singapore' : 'Start a conversation'}</div>
            <h1 className="mt-5 text-4xl sm:text-6xl font-black tracking-[-0.055em] leading-[.94] text-white">{isMaxwellInquiry ? <>Contact <span className="text-gradient">Maxwell Excel Service.</span></> : <>Let’s find a <span className="text-gradient">useful connection.</span></>}</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-400 max-w-xl">{isMaxwellInquiry ? 'For container services, share the operation, size, quantity, location, date and handling requirements. For an analytics conversation, describe the decision or planning problem. Development ideas are discussed separately from confirmed service capabilities.' : 'My primary focus is employment in Singapore-based operations intelligence, supply-chain analytics, AI-enabled operations and cloud support. Separately, I welcome scoped modular software evaluations, potential licensing discussions and VELYQUA pilot enquiries. Software distribution is subject to rights, readiness and agreed terms.'}</p>
            <div className="mt-9 hidden lg:grid gap-3">
              <div className="signal-card rounded-2xl p-5 flex gap-4"><MapPin className="w-5 h-5 text-amber-300 shrink-0 mt-0.5"/><div><div className="font-semibold text-white">Singapore</div><div className="text-sm text-slate-400 mt-1">{isMaxwellInquiry ? 'Service availability is confirmed against the job location and date' : 'On-site, hybrid and remote opportunities'}</div></div></div>
              <div className="signal-card rounded-2xl p-5 flex gap-4"><ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5"/><div><div className="font-semibold text-white">{isMaxwellInquiry ? 'Clear job accountability' : '20+ years in operations'}</div><div className="text-sm text-slate-400 mt-1">{isMaxwellInquiry ? 'Scope and operating conditions reviewed before confirmation' : 'Frontline experience combined with analytics and AI'}</div></div></div>
            </div>
            <a href={contactLinkedinUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 transition-colors">{isMaxwellInquiry ? 'View Maxwell on LinkedIn' : 'Connect on LinkedIn'} <ArrowUpRight className="w-4 h-4"/></a>
          </div>

          <div className="signal-card rounded-[2rem] p-6 sm:p-9 lg:p-10">
            {submitted ? (
              <div className="min-h-[480px] flex flex-col items-center justify-center text-center">
                <div className="h-16 w-16 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] flex items-center justify-center"><CheckCircle2 className="w-8 h-8 text-emerald-300"/></div>
                <h2 ref={successRef} tabIndex="-1" className="mt-7 text-3xl font-black text-white">Message submitted.</h2>
                <p className="mt-3 text-slate-400 max-w-md">Thank you for reaching out. The enquiry service accepted your submission. This does not confirm that the recipient has read it. We can continue the conversation by email, or connect on LinkedIn.</p>
                <a href={contactLinkedinUrl} target="_blank" rel="noopener noreferrer" className="premium-button mt-6 px-6 py-3 rounded-full font-semibold">{isMaxwellInquiry ? 'View Maxwell on LinkedIn' : 'Connect on LinkedIn'}</a>
                <button onClick={() => setSubmitted(false)} className="ghost-button mt-8 px-6 py-3 rounded-full font-semibold">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} aria-busy={isSubmitting} className="space-y-6">
                <div><div className="text-sm uppercase tracking-[.18em] text-slate-400">{context.source} · Direct inquiry</div><h2 className="mt-2 text-3xl font-black text-white">{serviceRequest ? 'Request a container service quotation' : 'What would you like to discuss?'}</h2><p className="mt-2 text-sm leading-relaxed text-slate-400">{serviceRequest ? 'Tell us the job details so Maxwell can review the scope and respond. This is an enquiry, not a confirmed booking or automated price.' : 'Just your name, email and a few lines. Your topic is already selected; you can change it below.'}</p></div>
                <div><label htmlFor="name" className="block text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">Full name *</label><input disabled={isSubmitting} type="text" id="name" name="name" autoComplete="name" required value={formData.name} onChange={handleChange} className="w-full bg-[#080F0E] border border-slate-500 rounded-xl px-4 py-3.5 text-white focus:border-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300" placeholder="Your name"/></div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label htmlFor="email" className="block text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">Email *</label><input disabled={isSubmitting} type="email" id="email" name="email" autoComplete="email" required value={formData.email} onChange={handleChange} className="w-full bg-[#080F0E] border border-slate-500 rounded-xl px-4 py-3.5 text-white focus:border-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300" placeholder="name@company.com"/></div>
                  <div><label htmlFor="company" className="block text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">Company (optional)</label><input disabled={isSubmitting} type="text" id="company" name="company" autoComplete="organization" value={formData.company} onChange={handleChange} className="w-full bg-[#080F0E] border border-slate-500 rounded-xl px-4 py-3.5 text-white focus:border-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300" placeholder="Organisation"/></div>
                </div>
                <div><label htmlFor="inquiryType" className="block text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">Inquiry</label><select disabled={isSubmitting} id="inquiryType" name="inquiryType" value={formData.inquiryType} onChange={handleChange} className="w-full bg-[#080F0E] border border-slate-500 rounded-xl px-4 py-3.5 text-white focus:border-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300">{inquiryTypesForSource(context.source).map(type => <option key={type}>{type}</option>)}</select><p className="mt-2 text-sm text-slate-400">{isMaxwellInquiry ? <Link to="/contact?source=authority-engine" className="underline">Other professional or product enquiries</Link> : <Link to="/contact?source=maxwell-excel" className="underline">Request a Maxwell container quotation instead</Link>}</p></div>
                {serviceRequest && (
                  <fieldset className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.03] p-4 sm:p-5 space-y-4">
                    <legend className="px-2 text-sm font-bold uppercase tracking-wider text-amber-200">Container job details</legend>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div><label htmlFor="operation" className="block text-sm font-semibold text-slate-300 mb-2">Operation *</label><select disabled={isSubmitting} id="operation" name="operation" required value={containerDetails.operation} onChange={handleContainerChange} className="w-full bg-[#080F0E] border border-slate-500 rounded-xl px-4 py-3.5 text-white focus:border-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"><option value="">Select operation</option>{containerOperations.map(operation => <option key={operation} value={operation}>{operation}</option>)}</select></div>
                      <div><label htmlFor="containerSize" className="block text-sm font-semibold text-slate-300 mb-2">Container size *</label><select disabled={isSubmitting} id="containerSize" name="containerSize" required value={containerDetails.containerSize} onChange={handleContainerChange} className="w-full bg-[#080F0E] border border-slate-500 rounded-xl px-4 py-3.5 text-white focus:border-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"><option value="">Select size</option>{containerSizes.map(size => <option key={size} value={size}>{size}</option>)}</select></div>
                      <div><label htmlFor="quantity" className="block text-sm font-semibold text-slate-300 mb-2">Number of containers *</label><input disabled={isSubmitting} id="quantity" name="quantity" type="number" inputMode="numeric" min="1" max="999" step="1" required value={containerDetails.quantity} onChange={handleContainerChange} className="w-full bg-[#080F0E] border border-slate-500 rounded-xl px-4 py-3.5 text-white focus:border-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"/></div>
                      <div><label htmlFor="preferredDate" className="block text-sm font-semibold text-slate-300 mb-2">Required date (if known)</label><input disabled={isSubmitting} id="preferredDate" name="preferredDate" type="date" value={containerDetails.preferredDate} onChange={handleContainerChange} className="w-full bg-[#080F0E] border border-slate-500 rounded-xl px-4 py-3.5 text-white focus:border-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"/></div>
                    </div>
                    <div><label htmlFor="jobLocation" className="block text-sm font-semibold text-slate-300 mb-2">Singapore job location / area *</label><input disabled={isSubmitting} id="jobLocation" name="jobLocation" type="text" maxLength="200" required value={containerDetails.jobLocation} onChange={handleContainerChange} className="w-full bg-[#080F0E] border border-slate-500 rounded-xl px-4 py-3.5 text-white focus:border-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300" placeholder="e.g. Tuas or Jurong"/></div>
                    <div><label htmlFor="handlingRequirements" className="block text-sm font-semibold text-slate-300 mb-2">Cargo and handling conditions (optional)</label><textarea disabled={isSubmitting} id="handlingRequirements" name="handlingRequirements" rows="3" maxLength="1500" value={containerDetails.handlingRequirements} onChange={handleContainerChange} className="w-full bg-[#080F0E] border border-slate-500 rounded-xl px-4 py-3.5 text-white focus:border-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 resize-y" placeholder="Cargo type, access, equipment, timing or special handling requirements"/></div>
                    <p className="text-sm leading-relaxed text-slate-400">Share only what is necessary to scope the work. Please do not include container serial numbers, customer records or confidential shipment documents.</p>
                  </fieldset>
                )}
                <div><label htmlFor="message" className="block text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">Message *</label><textarea disabled={isSubmitting} id="message" name="message" required rows="5" maxLength="4000" value={formData.message} onChange={handleChange} className="w-full bg-[#080F0E] border border-slate-500 rounded-xl px-4 py-3.5 text-white focus:border-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 resize-y" placeholder="The situation, challenge, opportunity or decision you are working through..."/></div>
                {error && <div role="alert" className="text-rose-300 text-sm bg-rose-950/30 p-4 rounded-xl border border-rose-900/60">{error}</div>}
                <button type="submit" disabled={isSubmitting} className="premium-button w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50">{isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin"/> Sending…</> : <><Send className="w-4 h-4"/> {isMaxwellInquiry ? 'Contact Maxwell Excel Service' : 'Start the conversation'}</>}</button>
                <p className="text-center text-sm text-slate-400">This form uses Formspree to deliver your enquiry. Your details are used to respond and continue this conversation; this does not subscribe you to marketing.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
