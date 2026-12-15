import React from 'react';
import { Activity, ArrowRight, Database, ExternalLink, ShieldCheck, Waves } from 'lucide-react';
import { Link, useOutletContext } from 'react-router-dom';
const velyquaLogo = '/brands/identity-candidates/velyqua.svg';

const velyquaUrl = 'https://velyqua.vercel.app/';
const repositoryUrl = 'https://github.com/AndrewLamSingapore/velyqua';
const productWebsiteUrl = 'https://velyqua-website.vercel.app/';

const principles = [
  {
    Icon: Activity,
    title: 'Decision before dashboard',
    text: 'Bring manual water tests, observations and care actions into one useful record. Begin with the decision an owner needs to make.',
  },
  {
    Icon: ShieldCheck,
    title: 'Uncertainty stays visible',
    text: 'Observed facts, measurements, possible causes and unknowns remain separate. The system will not invent an all-clear.',
  },
  {
    Icon: Database,
    title: 'Memory that compounds',
    text: 'Review care history and follow up on outcomes. Guest records stay on the current device; account-based workflows are documented in the source.',
  },
];

export default function Velyqua() {
  const {lang}=useOutletContext();
  const zh=lang==='zh';
  const t=(en,cn)=>zh?cn:en;
  return (
    <div className="min-h-screen bg-[#050807] pt-28 pb-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="grid lg:grid-cols-[1.05fr_.95fr] gap-10 lg:gap-16 items-center">
          <div>
            <img
              src={velyquaLogo}
              alt={t("VELYQUA 维澜 logo","VELYQUA 维澜标志")}
              className="mb-7 h-24 w-24 rounded-[1.45rem] shadow-2xl shadow-cyan-950/50 ring-1 ring-cyan-200/20 sm:h-28 sm:w-28"
            />
            <div className="eyebrow">{t("Flagship project · VELYQUA 维澜 · In development","旗舰研发项目 · VELYQUA 维澜")}</div>
            <h1 className={zh?"mt-5 text-4xl sm:text-6xl font-bold leading-snug":"mt-5 text-5xl sm:text-7xl font-black tracking-[-0.055em] leading-[.92]"}>
              {t("Living water.","理解水环境，")}<br /><span className="text-gradient">{t("Clearer decisions.","让照护决策更清晰。")}</span>
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-slate-300">
              {t("One VELYQUA experience: a cinematic product introduction and a working freshwater aquarium app for manual water tests, observations, care history and private account sync. The research direction connects aquatic observations, environmental change, keeper interventions and measured outcomes.","维澜提供产品介绍与可运行的淡水水族应用，支持手动水质检测、观察、照护历史与私有账号同步。研究方向是关联水生观察、环境变化、人工干预及实际测量结果。")}
            </p>
            <p className="mt-4 text-base font-semibold tracking-wide text-emerald-300">洞察微澜，守护水境。</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={productWebsiteUrl} target="_blank" rel="noreferrer" className="ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">{t("Explore the product website","查看产品介绍")}</a>
              <a href={velyquaUrl} target="_blank" rel="noreferrer" className="premium-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">
                {t("Explore VELYQUA 维澜","体验 VELYQUA 维澜")} <ExternalLink className="w-4 h-4" />
              </a>
              <a href={repositoryUrl} target="_blank" rel="noreferrer" className="ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">
                {t("Inspect the source","查阅源码")} <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <p className="mt-5 text-base leading-relaxed text-slate-400"><a className="font-semibold text-emerald-300" href="https://github.com/AndrewLamSingapore/velyqua/blob/main/docs/ARCHITECTURE_DECISIONS.md" target="_blank" rel="noreferrer">{t("Architecture decisions","架构决策")}</a> · <a className="font-semibold text-emerald-300" href="https://github.com/AndrewLamSingapore/velyqua-website" target="_blank" rel="noreferrer">{t("Product website source","产品网站源码")}</a></p>
          </div>
          <div className="signal-card rounded-[2rem] p-7 sm:p-9">
            <div className="flex items-start justify-between gap-6">
              <div>
                <div className="text-sm tracking-[.2em] uppercase text-emerald-300">{t("Current stage","当前阶段")}</div>
                <h2 className="mt-3 text-2xl font-black">{t("Working software. A product hypothesis to test.","软件已可运行，产品假设仍需验证。")}</h2>
              </div>
              <Waves className="w-8 h-8 text-emerald-300" />
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
              {[
                [t('Live',"已上线"), t('Public browser build',"公开浏览器版本")],
                [t('Manual',"手动"), t('Water tests + observations',"水质检测与观察")],
                [t('History',"历史"), t('Care records + follow-up',"照护记录与跟进")],
                [t('Pilot',"试点"), t('Next validation goal',"下一阶段验证目标")],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/[0.07] bg-black/20 p-4">
                  <div className="text-xl font-black text-white">{value}</div>
                  <div className="mt-1 text-sm text-slate-500">{label}</div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-500">{t("AI monitoring, physical sensor performance, early-warning outcomes and commercial demand still require development and validation. The fictional walkthrough uses synthetic educational readings.","AI 监测、实体传感器性能、预警效果及商业需求仍需开发和验证。演示使用合成教学数据。")}</p>
          </div>
        </section>

        <section className="mt-16 rounded-[2rem] border border-white/[0.1] bg-white/[0.025] overflow-hidden shadow-2xl shadow-black/30" aria-label={t("Interactive VELYQUA preview","维澜互动预览")}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] px-5 sm:px-7 py-4">
            <div>
              <div className="text-sm font-bold text-white">{t("Interactive VELYQUA","维澜互动预览")}</div>
              <div className="mt-1 text-sm text-slate-500">{t("Explore the software. Guest records stay on this device; walkthrough readings are illustrative.","体验软件。访客记录保存在当前设备；演示读数仅供说明。")}</div>
            </div>
            <a href={velyquaUrl} target="_blank" rel="noreferrer" className="text-sm font-bold text-emerald-300 inline-flex items-center gap-2">
              {t("Open full screen","全屏打开")} <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <iframe
            src={velyquaUrl}
            title={t("Interactive VELYQUA aquarium prototype","维澜水族应用原型")}
            className="block w-full h-[760px] bg-[#f4f8f8]"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="clipboard-write"
          />
        </section>

        <section className="mt-14 grid md:grid-cols-3 gap-4">
          {principles.map(({Icon,title,text},i)=>({Icon,title:t(title,["先明确照护决策","明确不确定性","持续积累照护记录"][i]),text:t(text,["将手动水质检测、观察及照护操作汇入同一记录，从饲养者需要作出的决策出发。","区分观察事实、测量结果、可能原因与未知因素，不会凭空保证水环境安全。","回顾照护历史并跟踪结果。访客记录保存在当前设备；账号功能详见源码。"][i])})).map(({ Icon, title, text }) => (
            <div key={title} className="system-card rounded-3xl p-7">
              <Icon className="w-7 h-7 text-emerald-300" />
              <h2 className="mt-10 text-xl font-black">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{text}</p>
            </div>
          ))}
        </section>

        <section className="mt-16" aria-labelledby="velyqua-validation-title">
          <div className="eyebrow">{t("From prototype to a measurable pilot","从原型到可衡量的试点")}</div>
          <h2 id="velyqua-validation-title" className="mt-4 text-3xl sm:text-4xl font-bold">{t("Build the evidence for the next step.","以验证结果指导下一步。")}</h2>
          <p className="mt-4 text-slate-300">{t("A proposed 28-day manual-record pilot separates usability, data quality and keeper feedback from unvalidated sensor or predictive-AI claims. ","拟议的 28 天手动记录试点分别评估可用性、数据质量及饲养者反馈，不将其混同于尚未验证的传感器或 AI 预测能力。")}<a href="/velyqua-pilot-protocol.html" className="font-semibold text-emerald-300 underline">{t("Read the pilot protocol and acceptance metrics","查看试点方案与验收指标（英文）")}</a>.</p>
          <p className="mt-5 max-w-3xl text-slate-300">{t("The goal is to discover whether AI-assisted monitoring improves a useful operational outcome. Customer interviews and a bounded pilot should guide investment and product scope.","目标是验证 AI 辅助监测能否改善实际运营结果。通过用户访谈及限定范围的试点明确投资与产品范围。")}</p>
          <ol className="mt-8 grid md:grid-cols-2 gap-4">
            {[
              [t('Reliable data',"可靠数据"), t('Make ingestion, cloud monitoring and data quality dependable.',"确保数据接入、云监测及数据质量可靠。")],
              [t('Traceable recommendations',"可追溯建议"), t('Show the observations and uncertainty behind each suggestion.',"呈现建议依据的观察结果及不确定性。")],
              [t('Human intervention records',"人工干预记录"), t('Record what a person chose to do and why.',"记录人员采取的行动及原因。")],
              [t('Outcome measurement',"结果衡量"), t('Compare a meaningful baseline with follow-up results in a real pilot.',"在实际试点中比较有效基线与后续结果。")],
            ].map(([title, text], index) => <li key={title} className="system-card p-7"><p className="text-sm text-emerald-300">0{index + 1}{t(" / Development goal"," / 研发目标")}</p><h3 className="mt-4 text-xl">{title}</h3><p className="mt-3 text-sm text-slate-300">{text}</p></li>)}
          </ol>
        </section>

        <section className="mt-14 signal-card p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <div className="eyebrow">{t("Aquarium or aquaculture monitoring problem?","水族或水产养殖监测需求？")}</div>
            <h2 className="mt-4 text-2xl font-bold">{t("Help define a useful pilot.","共同制定可验证的试点。")}</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-300">{t("I welcome discovery conversations with owners and operators. We can start with the problem, available data and an outcome worth measuring. Expansion to other industrial applications will need its own customer and technical validation.","欢迎与饲养者及运营人员交流，从实际问题、可用数据及值得衡量的结果开始。拓展至其他工业应用仍需独立开展客户与技术验证。")}</p>
          </div>
          <Link to={"/contact?source=velyqua&intent=collaboration"+(zh?"&lang=zh-CN":"")} className="premium-button shrink-0 text-sm font-bold inline-flex items-center gap-2 px-6 py-3.5">
            {t("Discuss a potential pilot","讨论试点合作")} <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
