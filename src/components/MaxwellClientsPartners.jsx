import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Building2, Container, Handshake, ClipboardCheck, ArrowRight } from 'lucide-react';

const prospectiveRelationships = [
  { Icon: Building2, title: 'Warehouses and distribution centres', text: 'Discuss container loading or unloading at your facility, with site access, cargo and timing agreed in advance.' },
  { Icon: Container, title: 'Freight forwarders and logistics providers', text: 'Discuss job-scoped container handling that fits your transport and customer schedules.' },
  { Icon: Handshake, title: 'Importers, exporters and businesses', text: 'Discuss 20ft or 40ft container requirements, quantities and SKU complexity before quotation.' },
];

const zhCopy = {
  "Our clients & partners": "客户与合作伙伴",
  "Good working relationships begin with clear expectations.": "明确需求，建立可靠的合作关系。",
  "We welcome enquiries from businesses and logistics partners seeking container stuffing and unstuffing in Singapore. We review the job together, agree its scope and coordinate the assignment against the confirmed requirements.": "欢迎需要新加坡集装箱装卸服务的企业与物流伙伴咨询。我们共同评估作业需求，确认服务范围，并按约定要求协调作业。",
  "Who we welcome enquiries from": "欢迎以下类型的业务咨询",
  "Prospective client and partner categories — not a list of existing customers or endorsements.": "潜在客户及合作伙伴类别，并非现有客户名单或背书。",
  "Warehouses and distribution centres": "仓库及配送中心",
  "Discuss container loading or unloading at your facility, with site access, cargo and timing agreed in advance.": "讨论在您的场地开展集装箱装卸，提前确认进出条件、货物与时间。",
  "Freight forwarders and logistics providers": "货运代理及物流服务商",
  "Discuss job-scoped container handling that fits your transport and customer schedules.": "讨论符合运输及客户时间安排的集装箱作业。",
  "Importers, exporters and businesses": "进出口商及企业",
  "Discuss 20ft or 40ft container requirements, quantities and SKU complexity before quotation.": "报价前讨论 20 英尺或 40 英尺集装箱需求、数量及 SKU 复杂程度。",
  "Operating experience you can inspect": "可核查的运营经验",
  "Anonymised container jobs": "匿名集装箱作业",
  "Reporting periods": "报告周期",
  "Container sizes": "集装箱尺寸",
  "20ft / 40ft": "20 英尺 / 40 英尺",
  "These figures describe the published anonymised operating dataset and service scope, not customer count, satisfaction, capacity or delivery performance.": "这些数字描述已公开的匿名运营数据集及服务范围，不代表客户数量、满意度、产能或交付绩效。",
  "Inspect operating evidence": "查看运营证据",
  "Client references and testimonials": "客户推荐与评价",
  "Named clients, partner logos and attributed testimonials are not published here without documented permission. We welcome feedback and references that clients choose to share through our business contact channel.": "未经书面许可，不在此公开客户名称、合作伙伴标志或署名评价。欢迎客户通过业务联系渠道自愿提供反馈与推荐。",
  "Contact Maxwell about a reference": "联系 Maxwell 咨询推荐资料",
  "Let's discuss your container job": "讨论您的集装箱作业需求",
  "Tell us the container size, quantity, location, date and handling requirements. We will review the requested scope before confirming a quotation.": "请提供集装箱尺寸、数量、地点、日期及装卸要求。我们将在确认报价前评估所需作业范围。",
  "Request a quote": "申请报价",
  "Or call ": "或致电 "
};

export default function MaxwellClientsPartners() {
  const {lang} = useOutletContext();
  const zh = lang === 'zh';
  const t = value => zh ? (zhCopy[value] ?? value) : value;
  return (
    <section id="maxwell-clients-partners" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 scroll-mt-28 border-t border-white/[0.07]" aria-labelledby="maxwell-clients-title">
      <div className="eyebrow">{t("Our clients & partners")}</div>
      <h2 id="maxwell-clients-title" className="mt-4 text-4xl sm:text-5xl font-black tracking-tight text-white">{t("Good working relationships begin with clear expectations.")}</h2>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">{t("We welcome enquiries from businesses and logistics partners seeking container stuffing and unstuffing in Singapore. We review the job together, agree its scope and coordinate the assignment against the confirmed requirements.")}</p>
      <h3 className="mt-12 text-2xl font-bold text-white">{t("Who we welcome enquiries from")}</h3>
      <p className="mt-3 text-sm text-slate-300">{t("Prospective client and partner categories — not a list of existing customers or endorsements.")}</p>
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        {prospectiveRelationships.map(({ Icon, title, text }) => (
          <article key={title} className="system-card rounded-3xl p-7">
            <Icon className="w-8 h-8 text-emerald-300" aria-hidden="true" />
            <h4 className="mt-5 text-xl font-bold text-white">{t(title)}</h4>
            <p className="mt-3 leading-relaxed text-slate-300">{t(text)}</p>
          </article>
        ))}
      </div>
      <div className="mt-12 signal-card rounded-3xl p-7 sm:p-9">
        <ClipboardCheck className="w-8 h-8 text-emerald-300" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-bold text-white">{t("Operating experience you can inspect")}</h3>
        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div><dt className="text-sm text-slate-300">{t("Anonymised container jobs")}</dt><dd className="mt-2 text-4xl font-black text-white">391</dd></div>
          <div><dt className="text-sm text-slate-300">{t("Reporting periods")}</dt><dd className="mt-2 text-4xl font-black text-white">7</dd></div>
          <div><dt className="text-sm text-slate-300">{t("Container sizes")}</dt><dd className="mt-2 text-4xl font-black text-white">{t("20ft / 40ft")}</dd></div>
        </dl>
        <p className="mt-6 text-sm leading-relaxed text-slate-300">{t("These figures describe the published anonymised operating dataset and service scope, not customer count, satisfaction, capacity or delivery performance.")}</p>
        <Link to={'/evidence?grade=real'+(zh?'&lang=zh-CN':'')} className="mt-5 inline-flex items-center gap-2 font-semibold text-emerald-300 underline underline-offset-4">{t("Inspect operating evidence")} <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
      </div>
      <div className="mt-10 grid lg:grid-cols-2 gap-5">
        <article className="system-card rounded-3xl p-7">
          <h3 className="text-2xl font-bold text-white">{t("Client references and testimonials")}</h3>
          <p className="mt-4 leading-relaxed text-slate-300">{t("Named clients, partner logos and attributed testimonials are not published here without documented permission. We welcome feedback and references that clients choose to share through our business contact channel.")}</p>
          <a href="mailto:maxwell1008acc@gmail.com" className="mt-5 inline-block font-semibold text-emerald-300 underline underline-offset-4">{t("Contact Maxwell about a reference")}</a>
        </article>
        <article className="system-card rounded-3xl p-7">
          <h3 className="text-2xl font-bold text-white">{t("Let's discuss your container job")}</h3>
          <p className="mt-4 leading-relaxed text-slate-300">{t("Tell us the container size, quantity, location, date and handling requirements. We will review the requested scope before confirming a quotation.")}</p>
          <Link to={'/contact?source=maxwell-excel'+(zh?'&lang=zh-CN':'')} className="mt-5 premium-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">{t("Request a quote")} <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          <p className="mt-4 text-sm text-slate-300">{t("Or call ")}<a href="tel:+6594452260" className="text-emerald-200 underline underline-offset-4">+65 9445 2260</a>.</p>
        </article>
      </div>
    </section>
  );
}
