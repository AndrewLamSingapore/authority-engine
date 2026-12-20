import React, { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BrainCircuit, FileSearch, Network, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import './orqevia-monochrome.css';
import OrqeviaCreationStudio from '../components/OrqeviaCreationStudio';
import { STUDIO_MODES as gatewayModes, createProjectBrief, serializeProjectBrief } from '../lib/orqevia-studio.mjs';

const CANONICAL_URL = '/data/orqevia-public-state.json';
const CONTACT_URL = '/contact?source=orqevia&intent=collaboration';
const zhCopy = {
  "Singaporean Innovation · Global Ambition": "源自新加坡 · 面向全球",
  "Intelligence that acts.": "让智能落实到行动，",
  "Results you can verify.": "让成果可以验证。",
  "Pay for outcomes.": "以成果为导向，",
  "Not effort.": "而非单纯按投入计费。",
  "Results as a Service · Proposed commercial model": "成果即服务 · 拟议商业模式",
  "ORQEVIA coordinates authorized work across AI models and tools, including a governed Model Context Protocol (MCP) and command-line interface (CLI) engineering direction. It records decisions and produces verifiable execution receipts. Its proposed business model is payment for accepted outcomes; full production MCP interoperability, commercial operation and independent cloud acceptance are not established.": "ORQEVIA 协调 AI 模型与工具之间的授权任务，包括受控模型上下文协议（MCP）与命令行接口（CLI）的工程方向，并记录决策及生成可验证凭证。按验收成果付费是拟议商业模式；完整生产 MCP 互操作、商业运营及独立云端验收尚未确立。",
  "Create a working app": "创建应用原型",
  "Plan a project": "规划项目",
  "Public browser prototype: three template-based application types, no account or AI key required. No live AI generation, private task execution or hosting.": "公开浏览器原型支持三种模板应用，无需账号或 AI 密钥。不提供实时 AI 生成、私有任务执行或托管。",
  "Interactive planning preview": "互动规划预览",
  "Choose your objective": "选择项目目标",
  "Describe your idea": "描述您的想法",
  "Use an example": "使用示例",
  "Preview project brief": "预览项目方案",
  "The planner uses templates, not AI. It does not build or deploy apps. Avoid confidential information; your text stays here unless you choose to discuss it.": "规划工具使用模板而非 AI，不会构建或部署应用。请勿输入机密信息；除非您选择咨询，否则文本保留在当前界面。",
  "Suggested workspace structure": "建议的工作空间结构",
  "Proposed screen": "建议界面",
  "Acceptance criteria": "验收标准",
  "Download project specification (JSON)": "下载项目规范（JSON）",
  "Discuss this project": "讨论此项目",
  "Explore the decision walkthrough": "体验决策示例",
  "Inspect the source": "查阅源码",
  "Draft": "草案",
  "Evidence walkthrough · By Andrew Lam": "证据决策示例 · Andrew Lam",
  "How decisions stay accountable.": "让决策过程可追溯。",
  "Try a decision example and see how missing evidence affects the proposed next step.": "体验决策示例，了解证据缺失如何影响下一步建议。",
  "Open public walkthrough. The operational workspace uses separate authenticated access.": "公开互动示例。实际运行的工作空间需要独立身份认证。",
  "Explore capabilities and reported evidence": "查看能力与已报告证据（英文）",
  "Try an ORQEVIA decision walkthrough": "体验 ORQEVIA 决策示例",
  "QUESTION → EVIDENCE → NEXT STEP": "问题 → 证据 → 下一步",
  "Illustrative walkthrough · Curated examples, not live AI output.": "说明性示例 · 预设案例，非实时 AI 输出。",
  "Choose a decision example": "选择决策示例",
  "Decision pathway": "决策路径",
  "Illustrative · no execution": "示例 · 不执行任务",
  "Question": "问题",
  "Objective": "目标",
  "Evidence": "证据",
  "Unavailable": "不可用",
  "Example source": "示例来源",
  "Next step": "下一步",
  "Review required": "需要复核",
  "Proposed": "建议",
  "Simulate an unavailable source": "模拟证据来源不可用",
  "no action authorized": "未授权执行",
  "How to approach it": "分析思路",
  "Verified MCP execution examples": "已验证的 MCP 执行示例",
  "Inspect the isolated execution results and their limits": "查看隔离执行结果及验证范围",
  "01 · Check the evidence": "01 · 核查证据",
  "02 · Name what is missing": "02 · 明确缺失信息",
  "03 · Define a next step": "03 · 确定下一步",
  "Explore a challenge like this with Andrew": "与 Andrew 讨论类似问题",
  "Illustrative decision record only. No task is dispatched, no private record is read or written, and no permission is granted.": "仅为决策记录示例。不调度任务、不读写私有记录，也不授予权限。",
  "An operating decision": "运营决策",
  "The handover is unclear. What needs attention first?": "交接信息不明确，应优先处理什么？",
  "A shift note mentions a late delivery. The plan still shows the original arrival time.": "交接记录提到交付延迟，但计划仍显示原定到达时间。",
  "Compare the dated handover note with the latest carrier update. An old plan cannot confirm a new arrival time.": "将带日期的交接记录与承运商最新更新进行比较。旧计划无法确认新的到达时间。",
  "The current arrival time and the person responsible for the next update are missing.": "缺少当前到达时间及负责下一次更新的人员。",
  "Confirm those two facts, then write a short handover with an owner and next checkpoint.": "确认这两项信息，再编写简明交接记录，明确负责人及下一检查节点。",
  "I explored the ORQEVIA handover example. I’d like to discuss an operating decision or handover challenge.": "我体验了 ORQEVIA 交接示例，希望讨论运营决策或交接问题。",
  "A research question": "研究问题",
  "Two sources disagree. Which claim can you use?": "两个来源存在分歧，哪项主张可以采纳？",
  "A polished summary states a finding with certainty. The underlying source describes a limited experiment.": "一份摘要以确定语气陈述结论，但原始来源仅描述范围有限的实验。",
  "Follow the claim back to the original source. Compare its methods, date and stated limits.": "追溯原始来源，比较其方法、日期及明确说明的限制。",
  "The result has not been shown to apply to your setting.": "尚无证据表明该结果适用于您的场景。",
  "Keep the finding and its limits together. Identify what additional evidence would justify the decision.": "同时保留研究发现与适用限制，明确作出决策还需要哪些证据。",
  "I explored the ORQEVIA research example. I’d like to discuss evidence handling or a research collaboration.": "我体验了 ORQEVIA 研究示例，希望讨论证据处理或研究合作。",
  "A project idea": "项目构想",
  "A useful idea. What would make it testable?": "一个实用构想，怎样才能验证它？",
  "A team wants an AI assistant to reduce time spent preparing routine updates.": "一个团队希望利用 AI 助手减少准备常规更新所需的时间。",
  "Map one real workflow, its inputs, who uses the output and how they judge whether it is useful.": "梳理一个真实工作流程，明确输入、输出使用者及实用性判断标准。",
  "There is no measured baseline or agreed acceptance criterion yet.": "尚未建立经测量的基线或约定验收标准。",
  "Choose one bounded prototype. Measure the existing process and compare reviewed outputs before expanding.": "选择一个范围明确的原型，测量现有流程并比较经复核的输出，再考虑扩大范围。",
  "I explored the ORQEVIA project example. I’d like to discuss a practical AI prototype or collaboration.": "我体验了 ORQEVIA 项目示例，希望讨论实用 AI 原型或合作。",
  "Evidence incomplete": "证据不完整",
  "The supporting source is unavailable in this fictional example.": "在此虚构示例中，支持性证据来源不可用。",
  "Do not substitute a model guess for the missing source.": "不要以模型猜测替代缺失的证据。",
  "Request the original evidence. Keep the decision open until it can be reviewed.": "请求原始证据，在完成复核前保留决策。",
  "Next step proposed": "已提出下一步建议",
  "The approach": "设计方法",
  "From a good question to work you can inspect.": "从明确问题到可检查的成果。",
  "My operations background shapes the questions: what changed, what can we trust, who owns the next step, and how will we know it helped?": "我的运营经验促使我关注：发生了什么变化、哪些信息可信、谁负责下一步，以及如何衡量实际帮助。",
  "Evidence you can inspect": "可核查的证据",
  "Follow a claim back to its source. Keep missing information visible.": "将主张追溯至来源，明确呈现缺失信息。",
  "Work shaped around the task": "围绕任务安排工作",
  "The intended architecture routes bounded work through deterministic, qualified local and cloud paths.": "拟议架构通过确定性流程及经过验证的本地和云端路径处理范围明确的工作。",
  "Actions with accountability": "行动与责任相连",
  "Keep permissions, task results and review evidence connected. Consequential actions retain specific controls.": "关联权限、任务结果和复核证据；对有实际后果的操作保留明确控制。",
  "The Greater Vision": "未来愿景",
  "Intelligence in Service of Humanity.": "让智能服务于人类。",
  "Maximise human benefit.": "最大化人类福祉。",
  "Minimise human cost.": "最小化人类代价。",
  "Our aim: useful, independently verified results.": "我们的目标：实用且经过独立验证的成果。",
  "Related projects": "探索相关项目",
  "Each project has its own data and release boundaries. Coordination through ORQEVIA is a goal, not a verified integration.": "各项目具有独立数据与发布边界。通过 ORQEVIA 协调是研发目标，并非已验证的集成。",
  "Discuss a collaboration": "讨论合作",
  "Explore Andrew’s connected work": "探索 Andrew 的相关项目",
  "Meet Andrew and inspect the operating evidence.": "了解 Andrew 及运营证据。",
  "Explore connections, sources and ideas.": "探索联系、来源与构想。",
  "Explore evidence-led living-water software.": "探索以证据为依据的水生环境软件。",
  "Experience choices inside an interactive world.": "在互动世界中体验不同选择。",
  "Explore an ancient city beneath a living sky.": "探索古城与星空体验。",
  "Inspect the evidence": "核查工程证据",
  "Follow the evidence behind the interface.": "了解界面背后的工程证据。",
  "The current source uses direct capability handoffs, shared knowledge and recoverable execution records. A capability inventory describes responsibilities; it does not establish which workers or services are running.": "当前源码采用直接能力交接、共享知识和可恢复的执行记录。能力清单描述职责，但不能证明哪些工作进程或服务正在运行。",
  "Keyless creation prototype": "无需密钥的创建原型",
  "Development PR and checks": "开发 PR 与检查（英文）",
  "Current source notes": "当前源码记录（英文）",
  "Runtime qualification milestone · 14 December 2026.": "运行环境资格验证 · 2026 年 12 月 14 日。",
  " The reconciled runtime candidate passed nine automated workflows, including native AMD64 and ARM64 release and isolated recovery checks. Independent review and production acceptance remain outstanding. ": "整合后的运行候选版本通过九项自动化工作流，包括原生 AMD64、ARM64 发布及隔离恢复检查。独立复核和生产验收仍待完成。",
  "Inspect the qualification evidence": "查阅资格验证证据（英文）",
  "The decision examples are curated illustrations; the keyless Creation Engine is a bounded interactive prototype. Private memory and task execution remain in the authenticated workspace. Public website response: Authority ": "决策示例为预设案例；无需密钥的创建引擎属于范围明确的互动原型。私有记忆与任务执行仍在经认证的工作空间中。公开网站响应：Authority ",
  "not observed": "未观察",
  "Read the source record used here": "查阅对应源码记录",
  "Start with your question": "从您的问题出发",
  "Build with ORQEVIA.": "与 ORQEVIA 一起探索。",
  "Discuss a product idea, workflow or research question with Andrew.": "与 Andrew 讨论产品构想、工作流程或研究问题。",
  "Talk with Andrew": "联系 Andrew",
  "Connect on LinkedIn": "通过 LinkedIn 联系",
  "Create an app": "创建应用",
  "Automate work": "工作自动化",
  "Explore intelligence": "智能研究",
  "Create an inventory dashboard for a small logistics team.": "为小型物流团队创建库存仪表板。",
  "Automate the preparation of a daily operations handover.": "自动化每日运营交接准备工作。",
  "Compare evidence for two competing business decisions.": "比较两项备选商业决策的证据。",
  "Application brief": "应用方案",
  "Workflow brief": "工作流方案",
  "Research brief": "研究方案",
  "Define users, screens and required data.": "明确用户、界面及所需数据。",
  "Choose a minimal workflow and acceptance criteria.": "选择最小工作流程及验收标准。",
  "Review the architecture and deployment requirements.": "复核架构及部署要求。",
  "Overview": "概览",
  "Records": "记录",
  "Settings": "设置",
  "A user can identify the primary action.": "用户能够识别主要操作。",
  "Records have a defined owner and validation rule.": "记录具有明确负责人及验证规则。",
  "Access and persistence are reviewed before deployment.": "部署前复核访问权限及持久化机制。",
  "Identify the trigger, inputs and expected output.": "明确触发条件、输入及预期输出。",
  "Map approvals, exceptions and recovery.": "梳理审批、异常及恢复流程。",
  "Measure the current process before a controlled pilot.": "在受控试点前测量现有流程。",
  "Trigger": "触发条件",
  "Review queue": "复核队列",
  "Run history": "运行历史",
  "Inputs and expected outputs are documented.": "记录输入及预期输出。",
  "Consequential actions require approval.": "有实际后果的操作需要审批。",
  "A failed run has a recovery path.": "运行失败时存在恢复路径。",
  "Define the question and source requirements.": "明确问题及来源要求。",
  "Separate findings, uncertainty and assumptions.": "区分发现、不确定性与假设。",
  "Specify a reviewable decision record.": "明确可复核的决策记录。",
  "Evidence register": "证据登记",
  "Decision record": "决策记录",
  "Sources can be inspected.": "来源可核查。",
  "Uncertainty and missing evidence are visible.": "不确定性及证据缺失清晰可见。",
  "A reviewer can trace the decision to its evidence.": "复核人员可以将决策追溯至对应证据。"
};
const translate = (zh,value) => zh ? (zhCopy[value] ?? value) : value;
const contactUrl = zh => CONTACT_URL + (zh ? '&lang=zh-CN' : '');
const scenarios = [
  { id: 'operations', label: 'An operating decision', question: 'The handover is unclear. What needs attention first?', context: 'A shift note mentions a late delivery. The plan still shows the original arrival time.', evidence: 'Compare the dated handover note with the latest carrier update. An old plan cannot confirm a new arrival time.', gap: 'The current arrival time and the person responsible for the next update are missing.', next: 'Confirm those two facts, then write a short handover with an owner and next checkpoint.', message: 'I explored the ORQEVIA handover example. I’d like to discuss an operating decision or handover challenge.' },
  { id: 'research', label: 'A research question', question: 'Two sources disagree. Which claim can you use?', context: 'A polished summary states a finding with certainty. The underlying source describes a limited experiment.', evidence: 'Follow the claim back to the original source. Compare its methods, date and stated limits.', gap: 'The result has not been shown to apply to your setting.', next: 'Keep the finding and its limits together. Identify what additional evidence would justify the decision.', message: 'I explored the ORQEVIA research example. I’d like to discuss evidence handling or a research collaboration.' },
  { id: 'build', label: 'A project idea', question: 'A useful idea. What would make it testable?', context: 'A team wants an AI assistant to reduce time spent preparing routine updates.', evidence: 'Map one real workflow, its inputs, who uses the output and how they judge whether it is useful.', gap: 'There is no measured baseline or agreed acceptance criterion yet.', next: 'Choose one bounded prototype. Measure the existing process and compare reviewed outputs before expanding.', message: 'I explored the ORQEVIA project example. I’d like to discuss a practical AI prototype or collaboration.' },
];
const principles = [
  [FileSearch, 'Evidence you can inspect', 'Follow a claim back to its source. Keep missing information visible.'],
  [BrainCircuit, 'Work shaped around the task', 'The intended architecture routes bounded work through deterministic, qualified local and cloud paths.'],
  [ShieldCheck, 'Actions with accountability', 'Keep permissions, task results and review evidence connected. Consequential actions retain specific controls.'],
];
const projects = [
  ['Authority Engine', 'Meet Andrew and inspect the operating evidence.', '/'],
  ['The Portal', 'Explore connections, sources and ideas.', '/portal'],
  ['VELYQUA', 'Explore evidence-led living-water software.', '/velyqua'],
  ['Living Worlds', 'Experience choices inside an interactive world.', '/living-worlds'],
  ['Sky Tablet', 'Explore an ancient city beneath a living sky.', '/sky-tablet'],
];

function downloadProjectBrief(brief) {
  const url = URL.createObjectURL(new Blob([serializeProjectBrief(brief)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'orqevia-project.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function GatewayStudio({ zh }) {
  const t = value => translate(zh,value);
  const [mode, setMode] = useState(0);
  const [prompt, setPrompt] = useState('');
  const [brief, setBrief] = useState(null);
  const active = gatewayModes[mode];
  return (
    <section aria-labelledby="gateway-title" className="oq-landing relative isolate overflow-hidden border-b border-white/10 bg-black pt-8 pb-16 sm:pt-12 sm:pb-20">
      <div className="relative mx-auto max-w-5xl px-4 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="oq-manifesto">
            <h1 id="gateway-title" className="text-4xl font-medium tracking-[.19em] text-white sm:text-6xl lg:text-7xl">ORQEVIA</h1>
            <p className="oq-manifesto-statement mt-5">{t("Intelligence in Service of Humanity.")}</p>
            <p className="mt-4 text-base text-neutral-300 sm:text-lg">{t("Maximise human benefit.")} {t("Minimise human cost.")}</p>
            <p className="oq-landing-value">{zh ? "从人的目标出发，让成果可以查验。" : "From human intent to verifiable outcomes."}</p>
            <div className="oq-landing-actions mt-7 flex flex-wrap items-center justify-center gap-3"><a href="#creation-engine" className="premium-button inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-bold">{t("Create a working app")} <ArrowRight className="h-4 w-4" /></a><a href="#project-planning" className="ghost-button inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold">{t("Plan a project")}</a></div>
            <p className="mt-4 text-sm text-neutral-300">{t("Public browser prototype: three template-based application types, no account or AI key required. No live AI generation, private task execution or hosting.")}</p>
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">{t("ORQEVIA coordinates authorized work across AI models and tools, including a governed Model Context Protocol (MCP) and command-line interface (CLI) engineering direction. It records decisions and produces verifiable execution receipts. Its proposed business model is payment for accepted outcomes; full production MCP interoperability, commercial operation and independent cloud acceptance are not established.")}</p>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-300"><strong className="text-white">{t("Verified MCP execution examples")}</strong> · <a className="font-semibold text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href={zh ? "/ecosystem-engineering-reference.html#mcp-example-zh" : "/ecosystem-engineering-reference.html#mcp-example"}>{t("Inspect the isolated execution results and their limits")}</a></p>

        </div>
        <div id="project-planning" className="mx-auto mt-10 max-w-3xl scroll-mt-28 rounded-3xl border border-white/25 bg-[#0b0b0b] p-4 shadow-none sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-semibold text-white">ORQEVIA Studio</span>
            <span className="text-xs font-semibold text-white">{t("Interactive planning preview")}</span>
          </div>
          <div role="group" aria-label={t("Choose your objective")} className="mt-5 flex flex-wrap gap-2">
            {gatewayModes.map((item, i) => <button key={item.name} type="button" aria-pressed={mode === i} onClick={() => {setMode(i); setBrief(null);}} className={`min-h-11 rounded-full border px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${mode === i ? 'border-white bg-white text-black' : 'border-white/20 text-neutral-300 hover:border-white'}`}>{t(item.name)}</button>)}
          </div>
          <form className="mt-5" onSubmit={event => {event.preventDefault(); if (prompt.trim()) setBrief(createProjectBrief(active.id, prompt));}}>
            <label htmlFor="gateway-objective" className="text-sm font-semibold text-neutral-300">{t("Describe your idea")}</label>
            <textarea id="gateway-objective" value={prompt} onChange={event => {setPrompt(event.target.value); setBrief(null);}} rows={4} maxLength={1200} required placeholder={t(active.sample)} className="mt-2 w-full resize-y rounded-2xl border border-white/20 bg-[#0b0b0b] p-4 text-base text-white placeholder:text-neutral-300 focus-visible:outline-2 focus-visible:outline-white" />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <button type="button" onClick={() => {setPrompt(t(active.sample)); setBrief(null);}} className="min-h-11 text-sm font-semibold text-white underline underline-offset-4">{t("Use an example")}</button>
              <button type="submit" disabled={!prompt.trim()} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 font-bold text-black disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{t("Preview project brief")} <ArrowRight className="h-4 w-4" /></button>
            </div>
          </form>
          <p className="mt-4 text-xs leading-relaxed text-neutral-300">{t("The planner uses templates, not AI. It does not build or deploy apps. Avoid confidential information; your text stays here unless you choose to discuss it.")}</p>
          <div aria-live="polite" aria-atomic="true">
            {brief && <div className="mt-6 rounded-2xl border border-white/25 bg-[#0b0b0b] p-5">
              <div className="text-xs font-bold uppercase tracking-widest text-white">{t('Draft')} · {t(brief.output)}</div>
              <p className="mt-3 whitespace-pre-wrap break-words text-lg font-semibold text-white">{brief.objective}</p>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-neutral-300">{brief.steps.map(step => <li key={step}>{t(step)}</li>)}</ol>
              <div className="mt-6 border-t border-white/10 pt-5">
                <h3 className="text-sm font-bold uppercase tracking-wide text-white">{t("Suggested workspace structure")}</h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">{brief.screens.map((screen, index) => <div key={screen} className="rounded-xl border border-white/10 bg-white/[.03] p-3"><span className="text-xs text-neutral-300">0{index + 1}</span><p className="mt-2 font-semibold text-white">{t(screen)}</p><span className="text-xs text-neutral-300">{t("Proposed screen")}</span></div>)}</div>
                <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-white">{t("Acceptance criteria")}</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-neutral-300">{brief.acceptance.map(check => <li key={check}>{t(check)}</li>)}</ul>
                <button type="button" onClick={() => downloadProjectBrief(brief)} className="mt-5 inline-flex min-h-11 items-center rounded-full border border-white/40 px-4 font-semibold text-white focus-visible:outline-2 focus-visible:outline-white">{t("Download project specification (JSON)")}</button>
              </div>
              <Link to={contactUrl(zh)} state={{ inquiryType: 'ORQEVIA / Governed AI Conversation', message: (zh ? '我希望讨论 ORQEVIA 项目。目标：' : 'I would like to discuss an ORQEVIA project. Objective: ') + brief.objective }} className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-white">{t("Discuss this project")} <ArrowUpRight className="h-4 w-4" /></Link>
            </div>}
          </div>
        </div>
        <div className="mx-auto mt-7 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-neutral-300">
          <a href="#try-orqevia" className="min-h-11 inline-flex items-center gap-2 hover:text-white">{t("Explore the decision walkthrough")} <ArrowRight className="h-4 w-4" /></a>
          <a href="https://github.com/AndrewLamSingapore/orqevia" className="min-h-11 inline-flex items-center gap-2 hover:text-white">{t("Inspect the source")} <ArrowUpRight className="h-4 w-4" /></a>
        </div>

      </div>
    </section>
  );
}

export default function OrqeviaControl() {
  const { lang } = useOutletContext();
  const zh = lang === 'zh';
  const t = value => translate(zh,value);
  const [selected, setSelected] = useState('operations');
  const [evidenceMissing, setEvidenceMissing] = useState(false);
  const [systemSignal, setSystemSignal] = useState(null);
  const scenario = scenarios.find(item => item.id === selected);
  const receipt = evidenceMissing
    ? { state: 'Evidence incomplete', evidence: 'The supporting source is unavailable in this fictional example.', gap: 'Do not substitute a model guess for the missing source.', next: 'Request the original evidence. Keep the decision open until it can be reviewed.' }
    : { state: 'Next step proposed', evidence: scenario.evidence, gap: scenario.gap, next: scenario.next };
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/orqevia-status', { headers: { accept: 'application/json' }, signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(value => { if (!controller.signal.aborted) setSystemSignal(value); })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return <>
    <SEO title={zh?'ORQEVIA — 受控 AI 任务协调':'ORQEVIA — Governed AI orchestration'} description={zh?'探索受控 AI 任务协调、执行证据及公开模板原型。成果即服务仍是拟议商业模式。':'Explore governed AI orchestration, execution evidence and public template-based prototypes. Commercial Results as a Service remains proposed.'} favicon="/brands/identity-candidates/orqevia.svg" />
    <div className="orqevia-public overflow-hidden" lang={zh ? "zh-CN" : "en"}>
      <GatewayStudio zh={zh} />
      <OrqeviaCreationStudio />
      <section className="orqevia-hero relative py-12 sm:py-16">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid xl:grid-cols-[.9fr_1.1fr] gap-12 xl:gap-16 items-center">
          <div>
            <div className="eyebrow">{t("Evidence walkthrough · By Andrew Lam")}</div>
            <h2 className="mt-6 text-4xl sm:text-5xl font-black tracking-[-.055em] leading-tight text-white">{t("How decisions stay accountable.")}</h2>
            <p className="mt-7 max-w-xl text-lg sm:text-xl leading-relaxed text-neutral-300">{t("Try a decision example and see how missing evidence affects the proposed next step.")}</p>
            <p className="mt-5 text-sm text-neutral-300">{t("Open public walkthrough. The operational workspace uses separate authenticated access.")}</p>
            <Link to="/orqevia/agents" className="mt-7 inline-flex items-center gap-2 text-sm text-white font-semibold"><Network className="w-4 h-4" /> Explore capabilities and reported evidence <ArrowUpRight className="w-4 h-4" /></Link>
          </div>
          <section id="try-orqevia" aria-label={t("Try an ORQEVIA decision walkthrough")} className="scroll-mt-28 rounded-[2rem] border border-white/25 bg-[#0b0b0b] p-5 sm:p-8 shadow-none">
            <div className="flex justify-between gap-3 items-center"><span className="text-sm font-bold tracking-[.15em] text-white">{t("QUESTION → EVIDENCE → NEXT STEP")}</span><BrainCircuit className="w-7 h-7 shrink-0 text-white" /></div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300">{t("Illustrative walkthrough · Curated examples, not live AI output.")}</p>
            <div className="flex flex-wrap gap-2 mt-6" role="group" aria-label={t("Choose a decision example")}>
              {scenarios.map(item => <button type="button" key={item.id} aria-pressed={selected === item.id} onClick={() => { setSelected(item.id); setEvidenceMissing(false); }} className={`rounded-full border px-3 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${selected === item.id ? 'bg-white text-black border-white' : 'border-white/15 text-neutral-300 hover:border-white/60'}`}>{t(item.label)}</button>)}
            </div>
            <div className="mt-7" aria-live="polite" aria-atomic="true">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{t(scenario.question)}</h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-300">{t(scenario.context)}</p>
            </div>
            <div className="mt-6 rounded-2xl border border-white/20 bg-[#0b0b0b] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-bold uppercase tracking-[.16em] text-white">{t("Decision pathway")}</span><span className="text-xs text-neutral-300">{t("Illustrative · no execution")}</span></div>
              <div className="relative mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2" aria-label={t("Decision pathway")}>
                {[["01", "Question", "Objective"], ["02", "Evidence", evidenceMissing ? "Unavailable" : "Example source"], ["03", "Next step", evidenceMissing ? "Review required" : "Proposed"]].map(([number, label, detail]) => <div key={number} className="rounded-xl border border-white/20 bg-[#0b0b0b] p-3"><span aria-hidden="true" className="text-xs font-mono text-white">{number}</span><p className="mt-2 font-bold text-white">{t(label)}</p><p className="mt-1 text-xs text-neutral-300">{t(detail)}</p></div>)}
              </div>
              <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 text-sm text-neutral-300"><input type="checkbox" checked={evidenceMissing} onChange={event => setEvidenceMissing(event.target.checked)} className="h-5 w-5 shrink-0 accent-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" /> {t("Simulate an unavailable source")}</label>
              <p role="status" className="mt-2 text-sm font-semibold text-white">{t(receipt.state)} · {t('no action authorized')}</p>
            </div>
            <section id="decision-reasoning" aria-labelledby="decision-reasoning-title" className="mt-6 space-y-4 border-t border-white/10 pt-5">
              <h3 id="decision-reasoning-title" className="text-xl font-bold text-white">{t("How to approach it")}</h3>
              {[["01 · Check the evidence", receipt.evidence], ["02 · Name what is missing", receipt.gap], ["03 · Define a next step", receipt.next]].map(([label, text]) => <div key={label}><h4 className="text-base font-bold text-white">{t(label)}</h4><p className="mt-2 text-base leading-relaxed text-neutral-300">{t(text)}</p></div>)}
              <Link to={contactUrl(zh)} state={{ inquiryType: 'ORQEVIA / Governed AI Conversation', message: t(scenario.message) }} className="inline-flex gap-2 items-center rounded-xl bg-white px-4 py-3 text-sm font-bold text-black">{t("Explore a challenge like this with Andrew")} <ArrowUpRight className="w-4 h-4" /></Link>
              <p className="text-xs leading-relaxed text-neutral-300">{t("Illustrative decision record only. No task is dispatched, no private record is read or written, and no permission is granted.")}</p>
            </section>
          </section>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl"><div className="eyebrow">{t("The approach")}</div><h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-.04em] text-white">{t("From a good question to work you can inspect.")}</h2><p className="mt-5 text-lg leading-relaxed text-neutral-300">{t("My operations background shapes the questions: what changed, what can we trust, who owns the next step, and how will we know it helped?")}</p></div>
        <div className="mt-10 grid md:grid-cols-3 gap-4">{principles.map(([Icon, title, text]) => <article key={title} className="system-card rounded-3xl p-7"><Icon className="w-7 h-7 text-white" /><h3 className="mt-8 text-xl font-bold text-white">{t(title)}</h3><p className="mt-3 text-sm leading-relaxed text-neutral-300">{t(text)}</p></article>)}</div>
      </section>

      <section id="greater-vision" aria-labelledby="greater-vision-title" className="border-t border-white/10 px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 id="greater-vision-title" className="text-3xl font-semibold leading-tight text-white sm:text-4xl">{t("The Greater Vision")}</h2>
          <p className="oq-vision-copy mt-5"><a className="underline underline-offset-4" href={zh ? "/orqevia-publication-20261219.html#zh" : "/orqevia-publication-20261219.html"}>{zh ? "阅读最新发布（2026年12月19日）" : "Read the latest publication (19 December 2026)"}</a></p>
          <p className="mt-3"><a className="underline underline-offset-4" href="https://github.com/AndrewLamSingapore/orqevia/blob/4b8489d58270328203869a06ca5d9713f11e844b/docs/STRATEGIC-MISSION.md">{zh ? "查看战略使命源码" : "Inspect the strategic mission source"}</a></p>

        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-2 gap-12">
          <div><h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-.04em] text-white">{t("Related projects")}</h2><p className="mt-5 text-lg leading-relaxed text-neutral-300">{t("Each project has its own data and release boundaries. Coordination through ORQEVIA is a goal, not a verified integration.")}</p><Link to={contactUrl(zh)} className="mt-7 inline-flex items-center gap-2 font-bold text-white">{t("Discuss a collaboration")} <ArrowRight className="w-4 h-4" /></Link></div>
          <nav aria-label={t("Explore Andrew’s connected work")} className="divide-y divide-white/10">{projects.map(([name, text, to]) => <Link key={name} to={zh ? (to === '/' ? '/?lang=zh-CN' : to+'?lang=zh-CN') : to} className="group flex justify-between gap-5 py-5 first:pt-0"><div><h3 className="font-bold text-xl text-white group-hover:text-white">{name}</h3><p className="mt-1 text-sm text-neutral-300">{t(text)}</p></div><ArrowUpRight className="w-5 h-5 shrink-0 text-white" /></Link>)}</nav>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="rounded-3xl border border-white/10 p-6 sm:p-9">
          <div className="eyebrow">{t("Inspect the evidence")}</div><h2 className="mt-4 text-3xl font-bold tracking-tight text-white">{t("Follow the evidence behind the interface.")}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-neutral-300">{t("The current source uses direct capability handoffs, shared knowledge and recoverable execution records. A capability inventory describes responsibilities; it does not establish which workers or services are running.")}</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm"><span className="rounded-full border border-white/20 px-4 py-2 text-white">{t("Keyless creation prototype")}</span><a href="https://github.com/AndrewLamSingapore/authority-engine/pull/226" className="rounded-full border border-white/20 px-4 py-2 text-neutral-300">{t("Development PR and checks")}</a><a href="https://github.com/AndrewLamSingapore/orqevia/blob/main/ORQEVIA-CURRENT-STATE.md" className="rounded-full border border-white/20 px-4 py-2 text-neutral-300">{t("Current source notes")}</a></div>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-300"><strong className="text-white">{t("Runtime qualification milestone · 14 December 2026.")}</strong>{t(" The reconciled runtime candidate passed nine automated workflows, including native AMD64 and ARM64 release and isolated recovery checks. Independent review and production acceptance remain outstanding. ")}<a href="https://github.com/AndrewLamSingapore/orqevia/pull/851" className="font-semibold text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{t("Inspect the qualification evidence")}</a>.</p>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-300"><strong className="text-white">{zh ? "源码验证 · 2026年12月19日。" : "Source qualification · 19 December 2026."}</strong>{" "}{zh ? "119/119 项路由预期及 2,662/2,662 项贝叶斯数值用例通过；实际运行和独立成果验收仍待验证。" : "119/119 diagnostic routing expectations and 2,662/2,662 Bayesian oracle cases passed; live operation and independent outcome acceptance remain unverified."}{" "}<a className="underline underline-offset-4" href="https://github.com/AndrewLamSingapore/orqevia/pull/1060">{zh ? "查看测试证据" : "Inspect the test evidence"}</a>.</p>
          <p className="mt-5 text-sm leading-relaxed text-neutral-300">{t("The decision examples are curated illustrations; the keyless Creation Engine is a bounded interactive prototype. Private memory and task execution remain in the authenticated workspace. Public website response: Authority ")}{systemSignal?.self?.state || t('not observed')} · Portal {systemSignal?.portal?.state || t('not observed')}.</p>
          <a href={CANONICAL_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white">{t("Read the source record used here")} <ArrowUpRight className="w-4 h-4" /></a>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="rounded-[2rem] border border-white/20 bg-gradient-to-br from-white/[.03] to-transparent p-7 sm:p-12 text-center">
          <div className="eyebrow">{t("Start with your question")}</div><h2 className="mt-5 text-4xl sm:text-5xl font-black tracking-[-.04em] text-white">{t("Build with ORQEVIA.")}</h2><p className="mt-5 max-w-2xl mx-auto text-lg leading-relaxed text-neutral-300">{t("Discuss a product idea, workflow or research question with Andrew.")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to={contactUrl(zh)} className="premium-button inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold">{t("Talk with Andrew")} <ArrowRight className="w-4 h-4" /></Link><a href="https://www.linkedin.com/in/lam-teck-sing-andrew-79886719" target="_blank" rel="noopener noreferrer" className="ghost-button inline-flex items-center px-6 py-3.5 rounded-full font-bold">{t("Connect on LinkedIn")}</a></div>
        </div>
      </section>

    </div>
  </>;
}
