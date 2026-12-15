import React, { useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, ExternalLink, Network, Search, Sparkles } from 'lucide-react';

const portalUrl = 'https://the-portal-ten.vercel.app/';
const evidenceLabUrl = new URL('evidence-lab', portalUrl).href;

const nodes = [
  { id: 'operations', label: 'Operations', x: 50, y: 47, color: 'emerald', note: 'The operating reality: people, process, constraints and decisions.' },
  { id: 'evidence', label: 'Evidence', x: 22, y: 24, color: 'amber', note: 'What can be verified, traced and responsibly claimed.' },
  { id: 'analytics', label: 'Analytics', x: 78, y: 24, color: 'emerald', note: 'Signals translated into decision support—not decoration.' },
  { id: 'ai', label: 'Applied AI', x: 80, y: 74, color: 'amber', note: 'Controlled experiments that extend human judgement.' },
  { id: 'memory', label: 'Memory', x: 20, y: 74, color: 'emerald', note: 'Encounters and artifacts that compound into useful context.' },
];

const zhCopy = {
  "Open Collective Evolutionary Intelligence": "开放协作智能研究",
  "From ideas to cumulative discovery. Explore a question alone, develop it with others, and inspect how evidence shapes the next hypothesis.": "从问题出发，独立探索，与他人协作，并根据证据完善假设。",
  "Encounter · Connect · Experiment · Evolve. A working research prototype with guided discovery, collective discussion rooms and an open intelligence Observatory.": "可运行的研究原型，提供引导式探索、协作讨论空间及开放智能观测站。",
  "Enter the live Portal": "打开 THE PORTAL（外部应用）",
  "Discover Evidence Lab": "了解证据实验室",
  "Explore the current Portal": "当前探索方向",
  "Discover solo": "独立探索",
  "Enter a question and follow seven stages, from encounter and connection through challenge, experiment and revision.": "提出问题，经历七个阶段，从发现联系到质疑、实验及修订。",
  "Discover Together": "协作探索",
  "Explore public rooms and persistent, consent-based discussion. Facilitator scaffolding helps participants identify sources, questions and assumptions.": "探索公开讨论空间及经同意的持续讨论。引导工具帮助参与者明确来源、问题及假设。",
  "Open Intelligence Observatory": "开放智能观测站",
  "Inspect living-engine runs, hypothesis ancestry, evidence records, retrieval benchmarks and current availability.": "查看引擎运行、假设演变、证据记录、检索评测及可用状态。",
  "Guidance may be deterministic or use an optional model mode. Engine runs depend on configured budgets. Persistent rooms, model generations and internal benchmark results do not establish scientific superiority or independently validated multi-user collaboration.": "引导可采用确定性规则或可选模型模式，运行受配置预算限制。持续讨论、模型生成及内部评测不等于科学优势或经独立验证的多人协作成果。",
  "Inspect THE PORTAL source": "查阅 THE PORTAL 源码",
  "Follow the signal.": "追踪线索，",
  "Inspect the evidence.": "核查证据。",
  "A quiet laboratory for a noisy chain. Compare an existing Sepolia transaction with your declaration, inspect what matches, and preserve a report you can check again.": "将现有 Sepolia 交易与您声明的预期进行比较，查看匹配情况并保存可复核报告。",
  "Enter Evidence Lab": "进入证据实验室",
  "Ethereum Sepolia · Read-only · No wallet required": "以太坊 Sepolia 测试网 · 只读 · 无需钱包",
  "01 / OBSERVE": "01 / 观察",
  "Read public transaction evidence.": "查看公开交易证据。",
  "02 / COMPARE": "02 / 比较",
  "See matches, differences and unknowns.": "识别匹配项、差异及未知信息。",
  "03 / PRESERVE": "03 / 保存",
  "Download a reproducible JSON report.": "下载可复核的 JSON 报告。",
  "A match compares supplied expectations with observed data. It does not establish prior authorization or prove the intended real-world outcome.": "匹配仅表示预期与观察数据的比较结果，不证明事先授权或现实结果已经实现。",
  "Interactive Portal preview": "互动探索预览",
  "Connections worth exploring": "探索知识之间的联系",
  "Illustrative graph · Explore the live graph in The Portal": "示意图 · 实际图谱请在 THE PORTAL 中查看",
  "Search this constellation": "搜索知识节点",
  "Select any node to traverse": "选择节点查看详情",
  "Selected node": "当前节点",
  "Trace its relationships": "追踪关联",
  "Open evidence-aware artifacts": "查看带有证据的资料",
  "Preserve the encounter in memory": "保留探索记录",
  "Follow a serendipitous connection": "探索另一条联系",
  "Encounter creation": "记录发现",
  "Capture what happened before its meaning disappears.": "及时记录发现及其背景。",
  "Evidence-aware artifacts": "证据资料",
  "Keep sources, claims and uncertainty visible together.": "同时呈现来源、主张和不确定性。",
  "Browser-private cabinet": "浏览器私有资料库",
  "Let useful context compound without turning memory into surveillance.": "在保护隐私的前提下积累有用资料。",
  "Portal principle": "设计原则",
  "Bring a question worth exploring.": "一起探索值得研究的问题。",
  "Discuss a research or discovery collaboration. The prototype is not evidence of a scientific breakthrough.": "欢迎讨论研究与探索合作。原型本身不代表科学突破。",
  "Discuss a discovery project": "讨论探索项目",
  "Operations": "运营",
  "Evidence": "证据",
  "Analytics": "数据分析",
  "Applied AI": "应用 AI",
  "Memory": "记忆",
  "The operating reality: people, process, constraints and decisions.": "运营实际情况：人员、流程、限制与决策。",
  "What can be verified, traced and responsibly claimed.": "能够核查、追溯并有依据地陈述的信息。",
  "Signals translated into decision support—not decoration.": "将数据线索转化为决策支持。",
  "Controlled experiments that extend human judgement.": "通过受控实验辅助人工判断。",
  "Encounters and artifacts that compound into useful context.": "将发现和资料积累为有用的背景信息。"
};

export default function Portal() {
  const { lang } = useOutletContext();
  const zh = lang === 'zh';
  const t = (value) => zh ? (zhCopy[value] ?? value) : value;
  const [active, setActive] = useState(nodes[0]);
  const [query, setQuery] = useState('');
  const [serendipity, setSerendipity] = useState(0);

  const matches = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term ? nodes.filter((node) => node.label.toLowerCase().includes(term) || node.note.toLowerCase().includes(term) || (lang === 'zh' && [zhCopy[node.label],zhCopy[node.note]].some(value => value?.toLowerCase().includes(term)))) : nodes;
  }, [query, lang]);

  const surpriseMe = () => {
    const next = nodes[(nodes.findIndex((node) => node.id === active.id) + 1 + serendipity) % nodes.length];
    setActive(next);
    setSerendipity((value) => value + 1);
  };

  return (
    <div className="min-h-screen bg-[#050807] text-slate-100 pt-28 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-16 items-end">
          <div>
            <div className="eyebrow">{t("Open Collective Evolutionary Intelligence")}</div>
            <h1 className="mt-5 text-[clamp(3.2rem,7vw,6.5rem)] leading-[.86] font-black tracking-[-.065em] text-white">THE<br /><span className="text-gradient">PORTAL.</span></h1>
          </div>
          <div className="max-w-xl lg:pb-2">
            <p className="text-lg sm:text-xl leading-relaxed text-slate-300">{t("From ideas to cumulative discovery. Explore a question alone, develop it with others, and inspect how evidence shapes the next hypothesis.")}</p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">{t("Encounter · Connect · Experiment · Evolve. A working research prototype with guided discovery, collective discussion rooms and an open intelligence Observatory.")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={portalUrl} target="_blank" rel="noreferrer" className="premium-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">{t("Enter the live Portal")} <ExternalLink className="w-4 h-4" /></a>
              <a href="#evidence-lab" className="ghost-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold">{t("Discover Evidence Lab")} <ArrowRight className="w-4 h-4" /></a>
            </div>
          </div>
        </div>

        <section className="mt-14 grid md:grid-cols-3 gap-4" aria-label={t("Explore the current Portal")}>
          {[
            [t('Discover solo'), t('Enter a question and follow seven stages, from encounter and connection through challenge, experiment and revision.'), portalUrl],
            [t('Discover Together'), t('Explore public rooms and persistent, consent-based discussion. Facilitator scaffolding helps participants identify sources, questions and assumptions.'), `${portalUrl}discover-together`],
            [t('Open Intelligence Observatory'), t('Inspect living-engine runs, hypothesis ancestry, evidence records, retrieval benchmarks and current availability.'), `${portalUrl}observatory`],
          ].map(([title, text, href]) => <article key={title} className="system-card rounded-3xl p-7"><h2 className="text-xl font-black text-white">{title}</h2><p className="mt-4 text-base leading-relaxed text-slate-400">{text}</p><a className="mt-6 inline-block text-base font-semibold text-emerald-300" href={href} target="_blank" rel="noreferrer">{zh ? `查看${title}` : `Explore ${title}`}</a></article>)}
        </section>
        <p className="mt-6 max-w-4xl text-base leading-relaxed text-slate-400">{t("Guidance may be deterministic or use an optional model mode. Engine runs depend on configured budgets. Persistent rooms, model generations and internal benchmark results do not establish scientific superiority or independently validated multi-user collaboration.")}</p>
        <p className="mt-4"><a className="text-base font-semibold text-emerald-300" href="https://github.com/AndrewLamSingapore/the-portal" target="_blank" rel="noreferrer">{t("Inspect THE PORTAL source")}</a></p>

        <section id="evidence-lab" className="portal-evidence-feature" aria-labelledby="evidence-lab-title">
          <div className="portal-evidence-orbit" aria-hidden="true"><span /><span /><span /></div>
          <div className="portal-evidence-content">
            <div className="portal-evidence-kicker"><span /> {zh ? 'THE PORTAL · 证据实验室' : 'THE PORTAL · EVIDENCE LAB'}</div>
            <h2 id="evidence-lab-title">{t("Follow the signal.")}<br /><em>{t("Inspect the evidence.")}</em></h2>
            <p className="portal-evidence-intro">{t("A quiet laboratory for a noisy chain. Compare an existing Sepolia transaction with your declaration, inspect what matches, and preserve a report you can check again.")}</p>
            <a href={evidenceLabUrl} className="portal-evidence-enter">{t("Enter Evidence Lab")} <ArrowRight aria-hidden="true" size={20} /></a>
            <p className="portal-evidence-boundary">{t("Ethereum Sepolia · Read-only · No wallet required")}</p>
          </div>
          <div className="portal-evidence-footer">
            <div><span>{t("01 / OBSERVE")}</span><p>{t("Read public transaction evidence.")}</p></div>
            <div><span>{t("02 / COMPARE")}</span><p>{t("See matches, differences and unknowns.")}</p></div>
            <div><span>{t("03 / PRESERVE")}</span><p>{t("Download a reproducible JSON report.")}</p></div>
          </div>
          <p className="portal-evidence-note">{t("A match compares supplied expectations with observed data. It does not establish prior authorization or prove the intended real-world outcome.")}</p>
        </section>

        <section className="mt-16 rounded-[2rem] border border-white/[0.09] bg-white/[0.025] overflow-hidden shadow-2xl shadow-black/30" aria-label={t("Interactive Portal preview")}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] px-5 sm:px-7 py-4">
            <div className="flex items-center gap-3">
              <Network className="w-5 h-5 text-emerald-300" />
              <div><div className="text-sm font-bold text-white">{t("Connections worth exploring")}</div><div className="text-sm tracking-[.14em] uppercase text-slate-500">{t("Illustrative graph · Explore the live graph in The Portal")}</div></div>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label={t("Search this constellation")} placeholder={t("Search this constellation")} className="w-full sm:w-64 rounded-full border border-white/[0.1] bg-black/25 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 outline-none focus:border-emerald-300/40" />
            </div>
          </div>

          <div className="grid lg:grid-cols-[1.25fr_.75fr] min-h-[540px]">
            <div className="relative min-h-[430px] sm:min-h-[540px] border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[radial-gradient(circle_at_center,rgba(52,211,153,.08),transparent_58%)]">
              <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
                {nodes.slice(1).map((node) => <line key={node.id} x1="50%" y1="47%" x2={node.x + '%'} y2={node.y + '%'} stroke="rgba(110,231,183,.18)" strokeWidth="1" strokeDasharray="5 7" />)}
              </svg>
              {nodes.map((node) => {
                const visible = matches.some((match) => match.id === node.id);
                const selected = active.id === node.id;
                return <button key={node.id} onClick={() => setActive(node)} style={{ left: node.x + '%', top: node.y + '%' }} className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/60 ${selected ? 'scale-110 border-emerald-300 bg-emerald-300 text-[#04100c] shadow-[0_0_40px_rgba(52,211,153,.28)]' : visible ? 'border-white/15 bg-[#0b110f] text-slate-200 hover:border-emerald-300/45 hover:scale-105' : 'opacity-20 border-white/5 bg-black text-slate-600'} ${node.id === 'operations' ? 'w-28 h-28 sm:w-32 sm:h-32 font-black' : 'w-20 h-20 sm:w-24 sm:h-24 text-sm sm:text-sm font-bold'}`} aria-pressed={selected}>{t(node.label)}</button>;
              })}
              <div className="absolute left-5 bottom-5 text-sm tracking-[.15em] uppercase text-slate-600">{t("Select any node to traverse")}</div>
            </div>

            <div className="p-7 sm:p-10 flex flex-col">
              <div className="text-sm tracking-[.2em] uppercase text-amber-300">{t("Selected node")}</div>
              <h2 className="mt-4 text-3xl font-black text-white">{t(active.label)}</h2>
              <p className="mt-4 text-slate-400 leading-relaxed">{t(active.note)}</p>
              <div className="mt-8 space-y-3">
                {[t('Trace its relationships'), t('Open evidence-aware artifacts'), t('Preserve the encounter in memory')].map((item, index) => <div key={item} className="rounded-2xl border border-white/[0.07] bg-black/20 p-4 flex items-center gap-3"><span className="text-sm font-black text-emerald-300">0{index + 1}</span><span className="text-sm text-slate-300">{item}</span></div>)}
              </div>
              <button onClick={surpriseMe} className="mt-auto pt-8 inline-flex items-center gap-2 text-sm font-bold text-amber-300 hover:text-amber-200"><Sparkles className="w-4 h-4" /> Follow a serendipitous connection</button>
            </div>
          </div>
        </section>

        <div className="mt-14 grid md:grid-cols-3 gap-4">
          {[[t('Encounter creation'),t('Capture what happened before its meaning disappears.')],[t('Evidence-aware artifacts'),t('Keep sources, claims and uncertainty visible together.')],[t('Browser-private cabinet'),t('Let useful context compound without turning memory into surveillance.')]].map(([title,text]) => <div key={title} className="system-card rounded-3xl p-7"><div className="text-sm tracking-[.18em] uppercase text-emerald-300">{t("Portal principle")}</div><h3 className="mt-8 text-xl font-black text-white">{title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-400">{text}</p></div>)}
        </div>
        <section className="mt-12 system-card rounded-3xl p-7"><h2 className="text-2xl font-bold text-white">{t("Bring a question worth exploring.")}</h2><p className="mt-3 text-slate-300">{t("Discuss a research or discovery collaboration. The prototype is not evidence of a scientific breakthrough.")}</p><Link className="mt-5 inline-block text-emerald-300 font-semibold underline" to={'/contact?source=portal&intent=collaboration'+(zh?'&lang=zh-CN':'')}>{t("Discuss a discovery project")}</Link></section>
      </div>
    </div>
  );
}
