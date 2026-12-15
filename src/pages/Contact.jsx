import { useEffect, useRef, useState } from 'react';
import { MapPin, Send, ShieldCheck, CheckCircle2, Loader2, ArrowUpRight } from 'lucide-react';
import { Link, useLocation, useOutletContext } from 'react-router-dom';
import SEO from '../components/SEO';
import { contactContext, inquiryTypesForSource } from '../lib/contact-context';
import { resolveContactFormId } from '../lib/contact-form-routing';
import { containerOperations, containerSizes, emptyContainerDetails, isMaxwellServiceRequest, prepareContainerDetails } from '../lib/maxwell-inquiry';

const zhContact = {
  "Contact Maxwell Excel Service": "联系 Maxwell Excel Service",
  "Contact Andrew Lam": "联系 Andrew Lam",
  "Start a conversation": "联系与合作",
  "Maxwell Excel Service · Singapore": "Maxwell Excel Service · 新加坡",
  "For container services, share the operation, size, quantity, location, date and handling requirements. For an analytics conversation, describe the decision or planning problem. Development ideas are discussed separately from confirmed service capabilities.": "集装箱作业咨询请注明作业类型、尺寸、数量、地点、日期和装卸要求。数据分析合作请说明决策或规划问题。研发设想与现有服务能力分开讨论。",
  "My primary focus is employment in Singapore-based operations intelligence, supply-chain analytics, AI-enabled operations and cloud support. Separately, I welcome scoped modular software evaluations, potential licensing discussions and VELYQUA pilot enquiries. Software distribution is subject to rights, readiness and agreed terms.": "我主要关注新加坡的运营智能、供应链数据分析、AI 辅助运营及云技术岗位。同时欢迎讨论模块化软件评估、潜在授权和 VELYQUA 试点。软件分发须确认权利、成熟度及合作条款。",
  "Singapore": "新加坡",
  "Service availability is confirmed against the job location and date": "根据作业地点和日期确认服务可行性",
  "On-site, hybrid and remote opportunities": "现场、混合及远程工作机会",
  "Clear job accountability": "明确作业责任",
  "20+ years in operations": "二十余年运营经验",
  "Scope and operating conditions reviewed before confirmation": "确认前评估作业范围与条件",
  "Frontline experience combined with analytics and AI": "结合一线经验、数据分析与人工智能",
  "View Maxwell on LinkedIn": "查看 Maxwell 的 LinkedIn 主页",
  "Connect on LinkedIn": "通过 LinkedIn 联系",
  "Message submitted.": "咨询已提交。",
  "Thank you for reaching out. The enquiry service accepted your submission. This does not confirm that the recipient has read it. We can continue the conversation by email, or connect on LinkedIn.": "感谢您的联系。咨询系统已接收信息，但尚不能确认对方已阅读。您也可以通过 LinkedIn 联系。",
  "Send another message": "发送另一条消息",
  "Request a container service quotation": "申请集装箱作业报价",
  "What would you like to discuss?": "您希望讨论什么？",
  "Tell us the job details so Maxwell can review the scope and respond. This is an enquiry, not a confirmed booking or automated price.": "请提供作业详情，以便 Maxwell 评估并回复。这是咨询，不是已确认的预约或自动报价。",
  "Just your name, email and a few lines. Your topic is already selected; you can change it below.": "填写姓名、邮箱与简要说明即可。您可以修改下方预选的咨询类别。",
  "Full name *": "姓名 *",
  "Your name": "请输入姓名",
  "Email *": "电子邮箱 *",
  "Company (optional)": "公司（选填）",
  "Organisation": "公司或机构名称",
  "Inquiry": "咨询类别",
  "Other professional or product enquiries": "其他职业或产品咨询",
  "Request a Maxwell container quotation instead": "申请 Maxwell 集装箱作业报价",
  "Container job details": "集装箱作业详情",
  "Operation *": "作业类型 *",
  "Select operation": "请选择作业类型",
  "Container size *": "集装箱尺寸 *",
  "Select size": "请选择尺寸",
  "Number of containers *": "集装箱数量 *",
  "Required date (if known)": "所需日期（如已确定）",
  "Singapore job location / area *": "新加坡作业地点 *",
  "e.g. Tuas or Jurong": "例如：大士或裕廊",
  "Cargo and handling conditions (optional)": "货物及装卸条件（选填）",
  "Cargo type, access, equipment, timing or special handling requirements": "货物类型、进出条件、设备、时间或特殊装卸要求",
  "Share only what is necessary to scope the work. Please do not include container serial numbers, customer records or confidential shipment documents.": "请仅提供评估作业范围所需的信息，不要填写集装箱编号、客户记录或保密运输文件。",
  "Message *": "咨询内容 *",
  "The situation, challenge, opportunity or decision you are working through...": "请简述当前情况、问题或合作需求。",
  "Start the conversation": "提交咨询",
  "This form uses Formspree to deliver your enquiry. Your details are used to respond and continue this conversation; this does not subscribe you to marketing.": "本表单通过 Formspree 传递咨询信息。您的资料用于回复和沟通，不会自动订阅营销信息。",
  "Please choose an enquiry type for this contact form.": "请选择适用于本表单的咨询类别。",
  "Please add your name and a message before sending.": "请填写姓名和咨询内容后再发送。",
  "Too many enquiries were submitted. Please wait before trying again.": "提交过于频繁，请稍后再试。",
  "Your message could not be sent. Please try again.": "未能发送咨询，请重试。",
  "Confirmation took too long. Your message may have arrived. You can also reach me on LinkedIn below.": "确认超时，您的信息可能已送达。也可以通过下方 LinkedIn 联系。",
  "The connection was interrupted. Your message may have arrived. Your draft is still here; check before resending or use the LinkedIn link.": "网络连接中断，您的信息可能已送达。草稿仍在，请确认后再发送，或通过 LinkedIn 联系。",
  "Please choose stuffing or unstuffing.": "请选择装箱或拆箱。",
  "Please choose a 20ft or 40ft container.": "请选择 20 英尺或 40 英尺集装箱。",
  "Enter a container quantity between 1 and 999.": "请输入 1 至 999 之间的集装箱数量。",
  "Please enter the Singapore job location or area.": "请输入新加坡作业地点。",
  "Operations Intelligence or AI Opportunity": "运营智能或人工智能岗位",
  "Modular Software Technology / Licensing Enquiry": "模块化软件技术或授权咨询",
  "Operations Excellence Opportunity": "卓越运营岗位",
  "Supply Chain or Analytics Collaboration": "供应链或数据分析合作",
  "ORQEVIA / Governed AI Conversation": "ORQEVIA · 受控人工智能合作",
  "VELYQUA / Water Intelligence": "VELYQUA · 水生智能",
  "The Portal / Discovery Collaboration": "The Portal · 探索研究合作",
  "Living Worlds / Creative Collaboration": "Living Worlds · 创意合作",
  "Sky Tablet / Research Conversation": "Sky Tablet · 研究交流",
  "Professional Inquiry": "职业交流",
  "Maxwell Container Service": "Maxwell 集装箱作业服务",
  "Stuffing": "装箱",
  "Unstuffing": "拆箱",
  "20ft": "20 英尺",
  "40ft": "40 英尺"
};
const zhDrafts = {
  "Operations Intelligence or AI Opportunity": "我希望了解新加坡运营智能、数据分析或 AI 相关岗位。",
  "Modular Software Technology / Licensing Enquiry": "我希望讨论模块化软件评估、集成或潜在授权。具体需求：",
  "Supply Chain or Analytics Collaboration": "我希望讨论供应链或数据分析合作。具体需求：",
  "ORQEVIA / Governed AI Conversation": "我希望讨论 ORQEVIA 的实际应用场景。",
  "VELYQUA / Water Intelligence": "我希望讨论水生环境监测问题及 VELYQUA 试点。具体需求：",
  "The Portal / Discovery Collaboration": "我希望讨论 The Portal 研究合作。",
  "Living Worlds / Creative Collaboration": "我希望讨论 Living Worlds 或创意合作。",
  "Sky Tablet / Research Conversation": "我希望分享 Sky Tablet 相关研究问题、资料或合作想法。",
  "Professional Inquiry": "我希望进一步交流。",
  "Maxwell Container Service": "我希望咨询集装箱装卸作业需求。"
};

const fieldClassName = 'w-full bg-[#080F0E] border border-slate-500 rounded-xl px-4 py-3.5 text-white contact-field';

export default function Contact() {
  const location = useLocation();
  const { lang } = useOutletContext();
  const zh = lang === 'zh';
  const t = (value) => zh ? (zhContact[value] ?? value) : value;
  const context = contactContext(location.search, location.state);
  const isMaxwellInquiry = context.source === 'Maxwell Excel';
  return (
    <>
      <SEO
        title={isMaxwellInquiry ? t('Contact Maxwell Excel Service') : t('Contact Andrew Lam')}
        description={isMaxwellInquiry
          ? 'Contact Maxwell Excel Service Pte. Ltd. about 20ft and 40ft container stuffing and unstuffing in Singapore. Share the job details for a service quotation.'
          : 'Discuss employment opportunities in operations, analytics, applied AI and cloud support with Andrew Lam, or make a separate modular software enquiry.'}
        overridePage={isMaxwellInquiry}
        standaloneTitle={isMaxwellInquiry}
      />
      <ContactForm key={JSON.stringify([context.source, context.inquiryType, context.message])} context={context} zh={zh} hasCustomMessage={typeof location.state?.message === 'string'} />
    </>
  );
}

function ContactForm({ context, zh, hasCustomMessage }) {
  const t = (value) => zh ? (zhContact[value] ?? value) : value;
  const isMaxwellInquiry = context.source === 'Maxwell Excel';
  const [formData, setFormData] = useState(() => ({
    name: '',
    email: '',
    company: '',
    inquiryType: context.inquiryType,
    message: zh && !hasCustomMessage && context.message ? (zhDrafts[context.inquiryType] ?? context.message) : context.message,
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
      setError(t('Please choose an enquiry type for this contact form.'));
      return;
    }
    if (!formData.name.trim() || !formData.message.trim()) {
      setError(t('Please add your name and a message before sending.'));
      return;
    }
    let serviceDetails = {};
    try {
      if (serviceRequest) serviceDetails = prepareContainerDetails(containerDetails);
    } catch (validationError) {
      setError(t(validationError.message));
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
        let message = response.status === 429 ? t('Too many enquiries were submitted. Please wait before trying again.') : t('Your message could not be sent. Please try again.');
        try {
          const data = await response.json();
          const details = Array.isArray(data?.errors) ? data.errors.map((item) => item?.message).filter((item) => typeof item === 'string').join(' ') : '';
          if (!zh && response.status !== 429) message = details || (typeof data?.error === 'string' ? data.error : message);
        } catch { /* keep safe fallback */ }
        throw new Error(message);
      }
      if (!controller.signal.aborted) {
        setSubmitted(true);
        setFormData({ name: '', email: '', company: '', inquiryType: context.inquiryType, message: '' });
        setContainerDetails({ ...emptyContainerDetails });
      }
    } catch (err) {
      if (timedOut) setError(t('Confirmation took too long. Your message may have arrived. You can also reach me on LinkedIn below.'));
      else if (!controller.signal.aborted) setError(err instanceof TypeError ? t('The connection was interrupted. Your message may have arrived. Your draft is still here; check before resending or use the LinkedIn link.') : err.message || t('Your message could not be sent. Please try again.'));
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
            <div className="eyebrow">{isMaxwellInquiry ? t('Maxwell Excel Service · Singapore') : t('Start a conversation')}</div>
            <h1 className={`mt-5 text-4xl sm:text-6xl font-black text-white ${zh ? "leading-snug tracking-normal" : "tracking-[-0.055em] leading-[.94]"}`}>{isMaxwellInquiry ? <>{zh ? '联系 ' : 'Contact '}<span className="text-gradient">Maxwell Excel Service.</span></> : <>{zh ? '从实际需求出发，' : 'Let’s find a '}<span className="text-gradient">{zh ? '一起寻找合作机会。' : 'useful connection.'}</span></>}</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-400 max-w-xl">{isMaxwellInquiry ? t('For container services, share the operation, size, quantity, location, date and handling requirements. For an analytics conversation, describe the decision or planning problem. Development ideas are discussed separately from confirmed service capabilities.') : t('My primary focus is employment in Singapore-based operations intelligence, supply-chain analytics, AI-enabled operations and cloud support. Separately, I welcome scoped modular software evaluations, potential licensing discussions and VELYQUA pilot enquiries. Software distribution is subject to rights, readiness and agreed terms.')}</p>
            <div className="mt-9 hidden lg:grid gap-3">
              <div className="signal-card rounded-2xl p-5 flex gap-4"><MapPin className="w-5 h-5 text-amber-300 shrink-0 mt-0.5"/><div><div className="font-semibold text-white">{t("Singapore")}</div><div className="text-sm text-slate-400 mt-1">{isMaxwellInquiry ? t('Service availability is confirmed against the job location and date') : t('On-site, hybrid and remote opportunities')}</div></div></div>
              <div className="signal-card rounded-2xl p-5 flex gap-4"><ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5"/><div><div className="font-semibold text-white">{isMaxwellInquiry ? t('Clear job accountability') : t('20+ years in operations')}</div><div className="text-sm text-slate-400 mt-1">{isMaxwellInquiry ? t('Scope and operating conditions reviewed before confirmation') : t('Frontline experience combined with analytics and AI')}</div></div></div>
            </div>
            <a href={contactLinkedinUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 transition-colors">{isMaxwellInquiry ? t('View Maxwell on LinkedIn') : t('Connect on LinkedIn')} <ArrowUpRight className="w-4 h-4"/></a>
          </div>

          <div className="signal-card rounded-[2rem] p-6 sm:p-9 lg:p-10">
            {submitted ? (
              <div className="min-h-[480px] flex flex-col items-center justify-center text-center">
                <div className="h-16 w-16 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] flex items-center justify-center"><CheckCircle2 className="w-8 h-8 text-emerald-300"/></div>
                <h2 ref={successRef} tabIndex="-1" className="mt-7 text-3xl font-black text-white">{t("Message submitted.")}</h2>
                <p className="mt-3 text-slate-400 max-w-md">{t("Thank you for reaching out. The enquiry service accepted your submission. This does not confirm that the recipient has read it. We can continue the conversation by email, or connect on LinkedIn.")}</p>
                <a href={contactLinkedinUrl} target="_blank" rel="noopener noreferrer" className="premium-button mt-6 px-6 py-3 rounded-full font-semibold">{isMaxwellInquiry ? t('View Maxwell on LinkedIn') : t('Connect on LinkedIn')}</a>
                <button onClick={() => setSubmitted(false)} className="ghost-button mt-8 px-6 py-3 rounded-full font-semibold">{t("Send another message")}</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} aria-busy={isSubmitting} className="space-y-6">
                <div><div className="text-sm uppercase tracking-[.18em] text-slate-400">{context.source} · {zh ? '直接咨询' : 'Direct inquiry'}</div><h2 className="mt-2 text-3xl font-black text-white">{serviceRequest ? t('Request a container service quotation') : t('What would you like to discuss?')}</h2><p className="mt-2 text-sm leading-relaxed text-slate-400">{serviceRequest ? t('Tell us the job details so Maxwell can review the scope and respond. This is an enquiry, not a confirmed booking or automated price.') : t('Just your name, email and a few lines. Your topic is already selected; you can change it below.')}</p></div>
                <div><label htmlFor="name" className="block text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">{t("Full name *")}</label><input disabled={isSubmitting} type="text" id="name" name="name" autoComplete="name" required value={formData.name} onChange={handleChange} className={fieldClassName} placeholder={t("Your name")}/></div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label htmlFor="email" className="block text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">{t("Email *")}</label><input disabled={isSubmitting} type="email" id="email" name="email" autoComplete="email" required value={formData.email} onChange={handleChange} className={fieldClassName} placeholder="name@company.com"/></div>
                  <div><label htmlFor="company" className="block text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">{t("Company (optional)")}</label><input disabled={isSubmitting} type="text" id="company" name="company" autoComplete="organization" value={formData.company} onChange={handleChange} className={fieldClassName} placeholder={t("Organisation")}/></div>
                </div>
                <div><label htmlFor="inquiryType" className="block text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">{t("Inquiry")}</label><select disabled={isSubmitting} id="inquiryType" name="inquiryType" value={formData.inquiryType} onChange={handleChange} className={fieldClassName}>{inquiryTypesForSource(context.source).map(type => <option key={type} value={type}>{t(type)}</option>)}</select><p className="mt-2 text-sm text-slate-400">{isMaxwellInquiry ? <Link to="/contact?source=authority-engine" className="underline">{t("Other professional or product enquiries")}</Link> : <Link to="/contact?source=maxwell-excel" className="underline">{t("Request a Maxwell container quotation instead")}</Link>}</p></div>
                {serviceRequest && (
                  <fieldset className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.03] p-4 sm:p-5 space-y-4">
                    <legend className="px-2 text-sm font-bold uppercase tracking-wider text-amber-200">{t("Container job details")}</legend>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div><label htmlFor="operation" className="block text-sm font-semibold text-slate-300 mb-2">{t("Operation *")}</label><select disabled={isSubmitting} id="operation" name="operation" required value={containerDetails.operation} onChange={handleContainerChange} className={fieldClassName}><option value="">{t("Select operation")}</option>{containerOperations.map(operation => <option key={operation} value={operation}>{t(operation)}</option>)}</select></div>
                      <div><label htmlFor="containerSize" className="block text-sm font-semibold text-slate-300 mb-2">{t("Container size *")}</label><select disabled={isSubmitting} id="containerSize" name="containerSize" required value={containerDetails.containerSize} onChange={handleContainerChange} className={fieldClassName}><option value="">{t("Select size")}</option>{containerSizes.map(size => <option key={size} value={size}>{t(size)}</option>)}</select></div>
                      <div><label htmlFor="quantity" className="block text-sm font-semibold text-slate-300 mb-2">{t("Number of containers *")}</label><input disabled={isSubmitting} id="quantity" name="quantity" type="number" inputMode="numeric" min="1" max="999" step="1" required value={containerDetails.quantity} onChange={handleContainerChange} className={fieldClassName}/></div>
                      <div><label htmlFor="preferredDate" className="block text-sm font-semibold text-slate-300 mb-2">{t("Required date (if known)")}</label><input disabled={isSubmitting} id="preferredDate" name="preferredDate" type="date" value={containerDetails.preferredDate} onChange={handleContainerChange} className={fieldClassName}/></div>
                    </div>
                    <div><label htmlFor="jobLocation" className="block text-sm font-semibold text-slate-300 mb-2">{t("Singapore job location / area *")}</label><input disabled={isSubmitting} id="jobLocation" name="jobLocation" type="text" maxLength="200" required value={containerDetails.jobLocation} onChange={handleContainerChange} className={fieldClassName} placeholder={t("e.g. Tuas or Jurong")}/></div>
                    <div><label htmlFor="handlingRequirements" className="block text-sm font-semibold text-slate-300 mb-2">{t("Cargo and handling conditions (optional)")}</label><textarea disabled={isSubmitting} id="handlingRequirements" name="handlingRequirements" rows="3" maxLength="1500" value={containerDetails.handlingRequirements} onChange={handleContainerChange} className={`${fieldClassName} resize-y`} placeholder={t("Cargo type, access, equipment, timing or special handling requirements")}/></div>
                    <p className="text-sm leading-relaxed text-slate-400">{t("Share only what is necessary to scope the work. Please do not include container serial numbers, customer records or confidential shipment documents.")}</p>
                  </fieldset>
                )}
                <div><label htmlFor="message" className="block text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">{t("Message *")}</label><textarea disabled={isSubmitting} id="message" name="message" required rows="5" maxLength="4000" value={formData.message} onChange={handleChange} className={`${fieldClassName} resize-y`} placeholder={t("The situation, challenge, opportunity or decision you are working through...")}/></div>
                {error && <div role="alert" className="text-rose-300 text-sm bg-rose-950/30 p-4 rounded-xl border border-rose-900/60">{error}</div>}
                <button type="submit" disabled={isSubmitting} className="premium-button w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50">{isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin"/> {zh ? '正在发送…' : 'Sending…'}</> : <><Send className="w-4 h-4"/> {isMaxwellInquiry ? t('Contact Maxwell Excel Service') : t('Start the conversation')}</>}</button>
                <p className="text-center text-sm text-slate-400">{t("This form uses Formspree to deliver your enquiry. Your details are used to respond and continue this conversation; this does not subscribe you to marketing.")}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
