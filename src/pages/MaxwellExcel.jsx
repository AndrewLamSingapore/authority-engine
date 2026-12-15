import React from 'react';
import { ArrowRight, BadgeCheck, BarChart3, Boxes, Building2, CheckCircle2, ClipboardCheck, Container, MapPin, ShieldCheck, TimerReset } from 'lucide-react';
import { Link, useOutletContext } from 'react-router-dom';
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

const zhCopy = {
  "Maxwell Excel Service — Singapore Container Stuffing & Unstuffing": "Maxwell Excel Service — 新加坡集装箱装卸服务",
  "Maxwell Excel Service Pte. Ltd. (UEN 202441264C): job-scoped 20ft and 40ft container stuffing and unstuffing in Singapore. Analytics and AI remain exploratory.": "Maxwell Excel Service Pte. Ltd.（UEN 202441264C）提供新加坡 20 英尺与 40 英尺集装箱装卸服务。数据分析与 AI 仍处于探索阶段。",
  "Maxwell company navigation": "Maxwell 公司导航",
  "Overview": "概览",
  "About us": "关于我们",
  "Our services": "服务项目",
  "Our clients &amp; partners": "客户与合作伙伴",
  "Our approach": "服务流程",
  "Company profile": "公司简介（英文）",
  "Request a quote": "申请报价",
  "Maxwell Excel company logo": "Maxwell Excel 公司标志",
  "Container handling.": "专业集装箱装卸，",
  "Built around your job.": "按实际作业需求安排。",
  "Singapore container stuffing and unstuffing, coordinated around your cargo, site and schedule. We review each 20ft or 40ft container assignment with you, from quantities and SKU complexity to timing and access, before confirming the scope.": "新加坡集装箱装卸服务，根据货物、场地及时间安排作业。在确认 20 英尺或 40 英尺集装箱服务范围之前，我们与您核实数量、SKU 复杂程度、作业时间及进出条件。",
  "Established work · Container operations": "现有业务 · 集装箱作业",
  "Development direction · Analytics & AI": "研发方向 · 数据分析与 AI",
  "Meet our operating leadership": "了解运营负责人",
  "View / print company profile": "查看或打印公司简介（英文）",
  "Maxwell on LinkedIn": "Maxwell 的 LinkedIn 主页",
  "Direct Maxwell business enquiries": "Maxwell 业务咨询",
  "VERIFIED OPERATING EVIDENCE": "已核实的运营记录",
  "anonymised job records": "匿名作业记录",
  "reporting periods": "报告周期",
  "container service": "集装箱服务",
  "Records are verified and anonymised. Customer identity, negotiated prices and worker information are not published.": "记录已核实并匿名化。不公开客户身份、议定价格或员工信息。",
  "Six views of containers with stacked cartons during Maxwell container handling operations; container identification numbers are concealed.": "Maxwell 集装箱作业的六张堆叠纸箱场景图，集装箱识别号码已遮盖。",
  "Composite based on operations photographs. Container and customer identifiers are concealed; some details have been adjusted in the image edit.": "根据作业照片制作的组合图。集装箱和客户标识已遮盖，部分图像细节经过调整。",
  "Singapore container operations": "新加坡集装箱作业",
  "See the work behind the service.": "了解实际作业。",
  "From tightly packed cartons to different load configurations, practical container handling starts with understanding the work on the ground.": "从紧密堆叠的纸箱到不同装载方式，集装箱装卸始于对现场作业条件的了解。",
  "Maxwell coordinates stuffing and unstuffing services for ": "Maxwell 在新加坡协调",
  "20ft and 40ft containers": "20 英尺和 40 英尺集装箱",
  " in Singapore. Job requirements, access, timing and handling complexity shape each quotation.": "装箱与拆箱服务。每次报价取决于作业要求、进出条件、时间和装卸复杂程度。",
  "20ft &amp; 40ft handling": "20 英尺与 40 英尺装卸",
  "Stuffing &amp; unstuffing": "装箱与拆箱",
  "Contact Maxwell Excel Service": "联系 Maxwell Excel Service",
  "Registered company particulars": "公司注册资料",
  "A named, registered Singapore entity.": "新加坡注册经营实体。",
  "These particulars identify the legal operating entity behind the service. The registered residential address is intentionally not republished here.": "以下资料用于识别提供服务的合法经营实体。此处不公开注册住宅地址。",
  "Live company": "现存注册公司",
  "Unique Entity Number (UEN)": "唯一实体编号（UEN）",
  "Registration date": "注册日期",
  "8 October 2024": "2024 年 10 月 8 日",
  "Legal entity type": "法律实体类型",
  "Exempt private company limited by shares": "豁免私人股份有限公司",
  "Primary business activity": "主要业务活动",
  "Courier activities other than national post activities": "非国家邮政的快递业务",
  "Secondary business activity": "次要业务活动",
  "Supporting services to land transport N.E.C.": "其他陆路运输辅助服务",
  "Jurisdiction": "注册司法管辖区",
  "Singapore": "新加坡",
  "Issuance agency": "登记机关",
  "Accounting and Corporate Regulatory Authority (ACRA)": "新加坡会计与企业管制局（ACRA）",
  "Company particulars reproduced from the registry record supplied for this Authority Engine entry.": "公司资料摘自为本 Authority Engine 项目提供的注册记录。",
  "The job defines the service.": "根据实际作业确定服务范围。",
  "The quotation begins with the real operating conditions so expectations are clear before deployment.": "报价以实际作业条件为依据，在安排人员之前明确双方预期。",
  "Job-based stuffing and unstuffing scoped around the container, load characteristics and required completion.": "根据集装箱、货物特点及完成时间安排装箱与拆箱。",
  "SKU-sensitive handling": "考虑 SKU 复杂程度",
  "Quotations account for service complexity rather than treating every container as identical work.": "报价考虑作业复杂程度，而非将所有集装箱视为相同工作量。",
  "Clear job accountability": "明确作业责任",
  "Each enquiry is defined by operation, location, timing and relevant handling conditions before confirmation.": "每项咨询均在确认前明确作业类型、地点、时间与装卸条件。",
  "From your enquiry to a clear work scope.": "从咨询到明确作业范围。",
  "Understand the job": "了解作业需求",
  "Share operation, container size, quantity, cargo and site requirements.": "提供作业类型、集装箱尺寸、数量、货物与场地要求。",
  "Review the scope": "评估作业范围",
  "Discuss SKU complexity, access, schedule and any special handling conditions.": "讨论 SKU 复杂程度、进出条件、时间及特殊装卸要求。",
  "Confirm quotation": "确认报价",
  "Agree the scope and commercial terms before scheduling work.": "安排作业前确认服务范围与商业条款。",
  "Coordinate the assignment": "协调作业安排",
  "Confirm operational arrangements and communicate any changes with the relevant parties.": "确认作业安排，并及时向相关方传达变更。",
  "Availability, terms and work arrangements are confirmed per assignment. This is a service enquiry process, not a guaranteed booking.": "服务可用性、条款及作业安排按具体任务确认。咨询不代表已成功预约。",
  "Operational intelligence · Development direction": "运营智能 · 研发方向",
  "From job records to better planning questions.": "用作业记录辅助规划。",
  "Real container operations create useful evidence about workload, job complexity and service variation. We are exploring how structured data, simple dashboards and AI-assisted analysis can support clearer future decisions.": "实际集装箱作业提供工作量、复杂程度及服务差异的有效记录。我们正在探索如何通过结构化数据、仪表板及 AI 辅助分析改善未来的决策。",
  "This is a development direction, not a claim that Maxwell currently delivers a commercial AI product or measured AI-driven performance gains.": "这是研发方向，并不表示 Maxwell 已提供商业 AI 产品或取得经衡量的 AI 绩效提升。",
  "REAL OPERATING EVIDENCE": "实际运营证据",
  "391 anonymised container jobs": "391 项匿名集装箱作业",
  "Seven reporting periods show how job volume, handling complexity and amendments can become traceable management information. Customer and worker details remain private.": "七个报告周期展示了如何将作业量、装卸复杂程度及变更转化为可追溯的管理信息。客户与员工资料保持私密。",
  "Explore the evidence": "查看证据",
  "ILLUSTRATIVE ANALYTICS WORK": "数据分析示例",
  "Complexity-aware manpower planning": "考虑复杂程度的人力规划",
  "A separate synthetic case study explores container complexity scoring and capacity planning. It is a portfolio demonstration—not a workplace deployment or a measured service result.": "独立合成案例研究探讨集装箱复杂度评分与产能规划，仅为作品集演示，不代表实际工作场所部署或经衡量的服务结果。",
  "Quotation inputs": "报价所需资料",
  "Tell us what the work actually requires.": "请提供实际作业需求。",
  "Complete information produces a faster, clearer quotation and reduces avoidable exceptions on the day of work.": "完整信息有助于更快、更清楚地报价，并减少作业当天可避免的问题。",
  "Stuffing or unstuffing operation": "装箱或拆箱",
  "20ft or 40ft container size": "20 英尺或 40 英尺集装箱",
  "Number of containers": "集装箱数量",
  "SKU count and handling complexity": "SKU 数量与装卸复杂程度",
  "Work location and required date": "作业地点及日期",
  "Waiting, access or special operating conditions": "等待、进出及特殊作业条件",
  "Evidence boundary": "证据范围",
  "No unverified profit, savings, productivity or expansion claim is presented.": "不作未经核实的利润、节约、生产力或扩张主张。",
  "Scope before confirmation": "确认前明确范围",
  "Timing, access and special conditions should be disclosed before the service is confirmed.": "确认服务前须说明时间、进出条件与特殊要求。",
  "Singapore operations": "新加坡作业",
  "Service availability depends on the requested location, date and operating requirements.": "服务可用性取决于所需地点、日期及作业要求。",
  "Request a quotation": "申请报价",
  "Start with the container job.": "从您的集装箱作业需求开始。",
  "Provide the operation, container size, quantity, location, required date and handling conditions.": "请提供作业类型、集装箱尺寸、数量、地点、所需日期及装卸条件。",
  "Or contact Maxwell directly: ": "或直接联系 Maxwell：",
  "Maxwell Excel Service Pte. Ltd. · Singapore UEN 202441264C": "Maxwell Excel Service Pte. Ltd. · 新加坡 UEN 202441264C",
  "Our clients & partners": "客户与合作伙伴",
  "20ft & 40ft handling": "20 英尺与 40 英尺装卸",
  "Stuffing & unstuffing": "装箱与拆箱"
};

export default function MaxwellExcel() {
  const { lang } = useOutletContext();
  const zh = lang === 'zh';
  const t = value => zh ? (zhCopy[value] ?? value) : value;
  const contactUrl = source => '/contact?source=' + source + (zh ? '&lang=zh-CN' : '');
  return (
    <div className="bg-[#050807] min-h-screen pt-28 pb-24 text-slate-100 overflow-hidden">
      <SEO
        title={t("Maxwell Excel Service — Singapore Container Stuffing & Unstuffing")}
        description={t("Maxwell Excel Service Pte. Ltd. (UEN 202441264C): job-scoped 20ft and 40ft container stuffing and unstuffing in Singapore. Analytics and AI remain exploratory.")}
      />
      <nav aria-label={t("Maxwell company navigation")} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-4 border-b border-white/10">
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-slate-200">
          <li><a href="#maxwell-home" className="hover:text-emerald-200">{t({t("Overview")})}</a></li>
          <li><a href="#maxwell-company" className="hover:text-emerald-200">{t({t("About us")})}</a></li>
          <li><a href="#maxwell-services" className="hover:text-emerald-200">{t({t("Our services")})}</a></li>
          <li><a href="#maxwell-clients-partners" className="hover:text-emerald-200">{t({t("Our clients & partners")})}</a></li>
          <li><a href="#maxwell-approach" className="hover:text-emerald-200">{t({t("Our approach")})}</a></li>
          <li><a href="/maxwell-capability.html" className="hover:text-emerald-200">{t({t("Company profile")})}</a></li>
          <li><Link to={contactUrl('maxwell-excel')} className="text-emerald-200 underline underline-offset-4">{t({t("Request a quote")})}</Link></li>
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
              alt={t("Maxwell Excel company logo")}
              className="mb-8 h-32 w-32 rounded-2xl bg-white object-contain shadow-2xl shadow-blue-950/30 ring-1 ring-white/15 sm:h-36 sm:w-36"
            />
            <div className="eyebrow">Maxwell Excel Service Pte. Ltd.</div>
            <h1 className={zh ? "mt-5 text-4xl sm:text-6xl font-bold leading-snug text-white" : "mt-5 text-5xl sm:text-7xl font-black tracking-[-0.06em] leading-[.9] text-white"}>{t({t("Container handling.")})}<br /><span className="text-gradient">{t({t("Built around your job.")})}</span></h1>
            <p className="mt-7 max-w-2xl text-lg sm:text-xl leading-relaxed text-slate-400">{t({t("Singapore container stuffing and unstuffing, coordinated around your cargo, site and schedule. We review each 20ft or 40ft container assignment with you, from quantities and SKU complexity to timing and access, before confirming the scope.")})}</p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold tracking-wide">
              <span className="rounded-full border border-emerald-300/25 bg-emerald-400/[0.08] px-3 py-2 text-emerald-200">{t({t("Established work · Container operations")})}</span>
              <span className="rounded-full border border-amber-300/25 bg-amber-400/[0.07] px-3 py-2 text-amber-200">{t({t("Development direction · Analytics & AI")})}</span>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to={contactUrl('maxwell-excel')} className="premium-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">{t({t("Request a quote")})} <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/about" className="ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">{t({t("Meet our operating leadership")})}</Link>
              <a href="/maxwell-capability.html" className="ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">{t({t("View / print company profile")})}</a>
              <a href="https://www.linkedin.com/company/maxwell-excel-service-pte-ltd/" target="_blank" rel="noopener noreferrer" className="ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">{t({t("Maxwell on LinkedIn")})} <ArrowRight className="w-4 h-4" /></a>
            </div>
            <address className="mt-7 not-italic text-sm leading-relaxed text-slate-300">
              <span className="block font-semibold text-emerald-200">{t({t("Direct Maxwell business enquiries")})}</span>
              <a className="mt-2 inline-block hover:text-white underline underline-offset-4" href="tel:+6594452260">+65 9445 2260</a>
              <span className="mx-3 text-slate-600" aria-hidden="true">·</span>
              <a className="inline-block hover:text-white underline underline-offset-4 break-all" href="mailto:maxwell1008acc@gmail.com">maxwell1008acc@gmail.com</a>
            </address>
          </div>
          <div className="signal-card rounded-[2rem] p-7 sm:p-9">
            <Building2 className="w-8 h-8 text-emerald-300" />
            <div className="mt-10 text-sm tracking-[.18em] text-amber-300 font-bold">{t({t("VERIFIED OPERATING EVIDENCE")})}</div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5"><div className="text-3xl font-black text-white">391</div><div className="mt-2 text-sm text-slate-500">{t({t("anonymised job records")})}</div></div>
              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5"><div className="text-3xl font-black text-white">7</div><div className="mt-2 text-sm text-slate-500">{t({t("reporting periods")})}</div></div>
              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5"><div className="text-3xl font-black text-white">20ft</div><div className="mt-2 text-sm text-slate-500">{t({t("container service")})}</div></div>
              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5"><div className="text-3xl font-black text-white">40ft</div><div className="mt-2 text-sm text-slate-500">{t({t("container service")})}</div></div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-600">{t({t("Records are verified and anonymised. Customer identity, negotiated prices and worker information are not published.")})}</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.07]" aria-labelledby="maxwell-operations-heading">
        <div className="grid lg:grid-cols-[1.08fr_.92fr] gap-10 lg:gap-16 items-center">
          <figure className="overflow-hidden rounded-[2rem] border border-white/[0.12] bg-[#111916] shadow-2xl shadow-black/40">
            <img
              src="/maxwell-container-operations-collage.webp"
              alt={t("Six views of containers with stacked cartons during Maxwell container handling operations; container identification numbers are concealed.")}
              width="1254"
              height="1254"
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
            <figcaption className="border-t border-white/[0.08] px-5 py-4 text-xs leading-relaxed text-slate-400">
              {t("Composite based on operations photographs. Container and customer identifiers are concealed; some details have been adjusted in the image edit.")}
            </figcaption>
          </figure>
          <div>
            <div className="eyebrow">{t({t("Singapore container operations")})}</div>
            <h2 id="maxwell-operations-heading" className="mt-4 text-4xl sm:text-5xl font-black tracking-[-0.04em] text-white">{t({t("See the work behind the service.")})}</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-400">{t({t("From tightly packed cartons to different load configurations, practical container handling starts with understanding the work on the ground.")})}</p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">{t({t("Maxwell coordinates stuffing and unstuffing services for ")})}<span className="font-semibold text-slate-100">{t({t("20ft and 40ft containers")})}</span>{t({t(" in Singapore. Job requirements, access, timing and handling complexity shape each quotation.")})}</p>
            <div className="mt-7 flex flex-wrap gap-2 text-sm font-semibold">
              <span className="rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-4 py-2 text-emerald-200">{t({t("20ft & 40ft handling")})}</span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-slate-300">{t({t("Stuffing & unstuffing")})}</span>
            </div>
            <Link to={contactUrl('maxwell-excel')} className="mt-9 premium-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">{t({t("Contact Maxwell Excel Service")})} <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.07]" id="maxwell-company" style={{ scrollMarginTop: "7rem" }} aria-labelledby="company-particulars-heading">
        <div className="grid lg:grid-cols-[.72fr_1.28fr] gap-10 lg:gap-16 items-start">
          <div>
            <BadgeCheck className="w-8 h-8 text-emerald-300" />
            <div className="mt-8 eyebrow">{t({t("Registered company particulars")})}</div>
            <h2 id="company-particulars-heading" className="mt-4 text-4xl sm:text-5xl font-black text-white">{t({t("A named, registered Singapore entity.")})}</h2>
            <p className="mt-5 text-base leading-relaxed text-slate-400">{t({t("These particulars identify the legal operating entity behind the service. The registered residential address is intentionally not republished here.")})}</p>
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-4 py-2 text-sm font-bold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
              {t('Live company')}
            </div>
          </div>
          <dl className="signal-card rounded-[2rem] divide-y divide-white/[0.07] px-6 sm:px-8">
            {companyParticulars.map(([label, value]) => (
              <div key={label} className="grid sm:grid-cols-[.78fr_1.22fr] gap-2 sm:gap-8 py-5 sm:py-6">
                <dt className="text-sm font-semibold text-slate-500">{t(label)}</dt>
                <dd className="text-base font-semibold leading-relaxed text-slate-100">{t(value)}</dd>
              </div>
            ))}
            <div className="grid sm:grid-cols-[.78fr_1.22fr] gap-2 sm:gap-8 py-5 sm:py-6">
              <dt className="text-sm font-semibold text-slate-500">{t({t("Issuance agency")})}</dt>
              <dd className="text-base font-semibold text-slate-100">{t({t("Accounting and Corporate Regulatory Authority (ACRA)")})}</dd>
            </div>
          </dl>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-slate-600">{t({t("Company particulars reproduced from the registry record supplied for this Authority Engine entry.")})}</p>
      </section>

      <section id="maxwell-services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 scroll-mt-28 border-t border-white/[0.07]" aria-labelledby="maxwell-service-title">
        <div className="max-w-3xl"><div className="eyebrow">{t({t("Our services")})}</div><h2 id="maxwell-service-title" className="mt-4 text-4xl sm:text-5xl font-black text-white">{t({t("The job defines the service.")})}</h2><p className="mt-5 text-lg text-slate-400">{t({t("The quotation begins with the real operating conditions so expectations are clear before deployment.")})}</p></div>
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {services.map(({ Icon, title, text }) => (
            <div key={title} className="system-card rounded-3xl p-7">
              <Icon className="w-7 h-7 text-emerald-300" />
              <h3 className="mt-12 text-2xl font-black text-white">{t(title)}</h3>
              <p className="mt-3 text-slate-400 leading-relaxed">{t(text)}</p>
            </div>
          ))}
        </div>
      </section>

      <MaxwellClientsPartners />

      <section id="maxwell-approach" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 scroll-mt-28 border-t border-white/[0.07]" aria-labelledby="maxwell-approach-title">
        <div className="eyebrow">{t({t("Our approach")})}</div>
        <h2 id="maxwell-approach-title" className="mt-4 text-4xl sm:text-5xl font-black text-white">{t({t("From your enquiry to a clear work scope.")})}</h2>
        <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ['01', t('Understand the job'), t('Share operation, container size, quantity, cargo and site requirements.')],
            ['02', t('Review the scope'), t('Discuss SKU complexity, access, schedule and any special handling conditions.')],
            ['03', t('Confirm quotation'), t('Agree the scope and commercial terms before scheduling work.')],
            ['04', t('Coordinate the assignment'), t('Confirm operational arrangements and communicate any changes with the relevant parties.')],
          ].map(([step,title,copy])=><li key={step} className="system-card rounded-3xl p-6"><span className="text-sm font-bold text-emerald-300">{step}</span><h3 className="mt-5 text-xl font-black text-white">{title}</h3><p className="mt-3 leading-relaxed text-slate-400">{t(copy)}</p></li>)}
        </ol>
        <p className="mt-6 text-sm text-slate-400">{t({t("Availability, terms and work arrangements are confirmed per assignment. This is a service enquiry process, not a guaranteed booking.")})}</p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.07]" aria-labelledby="intelligence-heading">
        <div className="grid lg:grid-cols-[.88fr_1.12fr] gap-10 lg:gap-16 items-start">
          <div>
            <BarChart3 className="w-8 h-8 text-amber-300" />
            <div className="mt-8 eyebrow">{t({t("Operational intelligence · Development direction")})}</div>
            <h2 id="intelligence-heading" className="mt-4 text-4xl sm:text-5xl font-black text-white">{t({t("From job records to better planning questions.")})}</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-400">{t({t("Real container operations create useful evidence about workload, job complexity and service variation. We are exploring how structured data, simple dashboards and AI-assisted analysis can support clearer future decisions.")})}</p>
            <p className="mt-4 text-sm leading-relaxed text-amber-200/80">{t({t("This is a development direction, not a claim that Maxwell currently delivers a commercial AI product or measured AI-driven performance gains.")})}</p>
            <Link to={contactUrl('maxwell-analytics')} className="mt-8 ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">{t({t("Contact Maxwell Excel Service")})} <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid gap-4">
            <div className="signal-card rounded-3xl p-7">
              <div className="text-xs font-bold tracking-[.16em] text-emerald-300">{t({t("REAL OPERATING EVIDENCE")})}</div>
              <h3 className="mt-3 text-2xl font-black text-white">{t({t("391 anonymised container jobs")})}</h3>
              <p className="mt-3 leading-relaxed text-slate-400">{t({t("Seven reporting periods show how job volume, handling complexity and amendments can become traceable management information. Customer and worker details remain private.")})}</p>
              <Link to="/evidence" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-emerald-200">{t({t("Explore the evidence")})} <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="signal-card rounded-3xl p-7">
              <div className="text-xs font-bold tracking-[.16em] text-amber-300">{t({t("ILLUSTRATIVE ANALYTICS WORK")})}</div>
              <h3 className="mt-3 text-2xl font-black text-white">{t({t("Complexity-aware manpower planning")})}</h3>
              <p className="mt-3 leading-relaxed text-slate-400">{t({t("A separate synthetic case study explores container complexity scoring and capacity planning. It is a portfolio demonstration—not a workplace deployment or a measured service result.")})}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-12 lg:gap-20 items-start">
          <div>
            <div className="eyebrow">{t({t("Quotation inputs")})}</div>
            <h2 className="mt-4 text-4xl sm:text-5xl font-black text-white">{t({t("Tell us what the work actually requires.")})}</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-400">{t({t("Complete information produces a faster, clearer quotation and reduces avoidable exceptions on the day of work.")})}</p>
          </div>
          <div className="signal-card rounded-[2rem] p-7 sm:p-9">
            <div className="grid sm:grid-cols-2 gap-4">
              {quoteDrivers.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-black/15 p-4">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed text-slate-300">{t(item)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="rounded-[2rem] border border-amber-300/15 bg-amber-300/[0.035] p-8 sm:p-12 grid md:grid-cols-3 gap-8">
          <div><ShieldCheck className="w-7 h-7 text-amber-300" /><h3 className="mt-6 text-xl font-black text-white">{t({t("Evidence boundary")})}</h3><p className="mt-3 text-sm leading-relaxed text-slate-400">{t({t("No unverified profit, savings, productivity or expansion claim is presented.")})}</p></div>
          <div><TimerReset className="w-7 h-7 text-amber-300" /><h3 className="mt-6 text-xl font-black text-white">{t({t("Scope before confirmation")})}</h3><p className="mt-3 text-sm leading-relaxed text-slate-400">{t({t("Timing, access and special conditions should be disclosed before the service is confirmed.")})}</p></div>
          <div><MapPin className="w-7 h-7 text-amber-300" /><h3 className="mt-6 text-xl font-black text-white">{t({t("Singapore operations")})}</h3><p className="mt-3 text-sm leading-relaxed text-slate-400">{t({t("Service availability depends on the requested location, date and operating requirements.")})}</p></div>
        </div>
      </section>

      <MaxwellToolkitDemo />

      <section className="px-4 sm:px-6 lg:px-8 pt-16">
        <div className="max-w-5xl mx-auto text-center rounded-[2.2rem] border border-white/[0.08] bg-gradient-to-br from-emerald-400/[0.08] to-white/[0.02] p-10 sm:p-16">
          <div className="eyebrow">{t({t("Request a quotation")})}</div>
          <h2 className="mt-5 text-4xl sm:text-6xl font-black tracking-[-0.05em] text-white">{t({t("Start with the container job.")})}</h2>
          <p className="mt-5 text-lg text-slate-400">{t({t("Provide the operation, container size, quantity, location, required date and handling conditions.")})}</p>
          <Link to={contactUrl('maxwell-excel')} className="mt-9 premium-button inline-flex items-center gap-2 px-7 py-4 rounded-full font-bold">{t({t("Contact Maxwell Excel Service")})} <ArrowRight className="w-4 h-4" /></Link>
          <p className="mt-6 text-sm text-slate-300">{t({t("Or contact Maxwell directly: ")})}<a href="tel:+6594452260" className="text-emerald-200 underline underline-offset-4">+65 9445 2260</a> · <a href="mailto:maxwell1008acc@gmail.com" className="text-emerald-200 underline underline-offset-4 break-all">maxwell1008acc@gmail.com</a></p>
          <div className="mt-8 text-sm text-slate-600">{t({t("Maxwell Excel Service Pte. Ltd. · Singapore UEN 202441264C")})}</div>
        </div>
      </section>
    </div>
  );
}
