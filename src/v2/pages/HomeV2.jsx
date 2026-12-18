import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import RepositoryDirectory from '../components/RepositoryDirectory';
import PortfolioMark from '../components/PortfolioMark';

const heroCopy = {
  en: {
    kicker: 'Logistics & supply chain · Singapore',
    h1a: 'Operations intelligence.',
    h1b: 'Applied AI.',
    subtitle: 'I draw on 20+ years in logistics and supply chain to spot patterns and risks, using data and AI to inform staffing and workload decisions. Open to operations intelligence, analytics and cloud support roles in Singapore.',
    professionalBrief: 'View professional brief',
    contact: 'Discuss a role',
    explore: 'Explore the ecosystem',
    gateway: 'Enter the intelligence gateway',
    mYears: 'Years in operations',
    mJobs: 'Anonymised container jobs',
    mRevenue: 'Recorded revenue',
    mRepos: 'Public repositories',
    proofNote: 'Operating records across seven reporting periods; not claimed savings or profit.',
    inspectEvidence: 'Inspect the evidence',
  },
  zh: {
    kicker: '物流与供应链 · 新加坡',
    h1a: '运营智能。',
    h1b: '应用 AI。',
    subtitle: '凭借20余年物流与供应链运营经验，识别规律与风险，运用数据和 AI 辅助人员配置及作业量规划。寻求新加坡的运营智能、数据分析及云支持职位。',
    professionalBrief: '查看职业简介（英文）',
    contact: '探讨职业机会',
    explore: '探索智能生态',
    gateway: '进入自主智能网关',
    mYears: '年运营经验',
    mJobs: '匿名集装箱作业',
    mRevenue: '记录收入',
    mRepos: '公开仓库',
    proofNote: '七个报告期的运营记录，并非声称的节省或利润。',
    inspectEvidence: '查看证据',
  },
};
export default function HomeV2() {
  const { lang } = useOutletContext();
  const isZh = lang === 'zh';
  const hc = isZh ? heroCopy.zh : heroCopy.en;

  return (
    <>
      <section className="v2-impact-hero ae-home-hero" aria-labelledby="home-title">
        <div className="v2-wrap v2-impact-hero-copy">
          <p className="v2-kicker v2-hero-identity"><strong>Andrew Lam</strong><span>{hc.kicker}</span></p>
          <h1 id="home-title">{hc.h1a}<br/>{hc.h1b}</h1>
          <p className="v2-impact-subtitle">{isZh ? "工作中的每一个决定，都应该有据可查。我们从真实运营问题出发，构建能够协助人们理解情况、采取行动并验证成果的软件。" : "Good decisions start with evidence. Authority Engine brings operational experience and applied AI together to build systems that help people understand a situation, act on it and verify the result."}</p>
          <p className="ae-home-founder">{hc.subtitle}</p>
          <div className="v2-hero-actions">
            <a className="v2-btn v2-btn-accent v2-impact-secondary" href="#builds">{hc.explore}</a>
            <a className="v2-btn v2-impact-primary" href="#capstone">{isZh ? "查看结业项目" : "Explore my capstone"}</a>
            <a className="v2-value-brief-link" href="/professional-brief.html">{hc.professionalBrief}</a>
            <Link className="v2-value-brief-link" to="/contact?source=authority-engine&intent=role">{hc.contact}</Link>
          </div>
        </div>
      </section>
      <section className="v2-impact-proof" aria-label={isZh ? "运营经验与公开运营证据" : "Experience and public operating evidence"}>
        <div className="v2-wrap v2-impact-metrics">
          <div><strong>20+</strong><span>{hc.mYears}</span></div>
          <div><strong>391</strong><span>{hc.mJobs}</span></div>
          <div><strong>S$75,720</strong><span>{hc.mRevenue}</span></div>
          <div><strong>10</strong><span>{hc.mRepos}</span></div>
        </div>
        <div className="v2-wrap v2-impact-proof-note"><p>{hc.proofNote}</p><Link to="/evidence?grade=real">{hc.inspectEvidence} →</Link></div>
      </section>
      <section className="v2-section v2-ecosystem ae-home-ecosystem" id="builds" aria-labelledby="home-building-title">
        <div className="v2-wrap">
          <p className="v2-kicker">{isZh ? "ORQEVIA · 奥启维亚" : "ORQEVIA"}</p>
          <h2 id="home-building-title">{isZh ? "超越智能体 AI：构建互联智能生态" : "Beyond agentic AI: building an interconnected intelligence ecosystem"}</h2>
          <p className="v2-lede">{isZh ? "ORQEVIA 的设计目标是协调 AI 模型、获授权的工具与独立应用，将人的需求转化为可核验的成果。" : "ORQEVIA is designed to coordinate AI models, authorised tools and independent applications, turning human objectives into results that can be inspected."}</p>
          <section className="ae-home-vision" id="greater-vision" aria-labelledby="home-vision-title">
            <h3 id="home-vision-title">{isZh ? "未来愿景" : "The Greater Vision"}</h3>
            <p className="ae-home-vision-copy">{isZh ? "ORQEVIA 的愿景是让人工智能突破孤立应用的局限，形成能够推理、行动、记忆、协作并验证成果的互联智能生态。" : "ORQEVIA's ambition is to move artificial intelligence beyond isolated applications into an interconnected ecosystem capable of reasoning, acting, remembering, collaborating and verifying outcomes."}</p>
            <p className="ae-home-vision-closing"><span>{isZh ? "超越对话。" : "Beyond conversation."}</span><span>{isZh ? "超越孤立的智能体。" : "Beyond isolated agents."}</span><span>{isZh ? "迈向互联、可问责的智能。" : "Towards interconnected, accountable intelligence."}</span></p>
          </section>
          <section className="ae-home-capstone" id="capstone" aria-labelledby="home-capstone-title">
            <p className="v2-kicker">{isZh ? "课程项目 · 团队协作" : "Cloud Support & DevOps · Team capstone"}</p>
            <h3 id="home-capstone-title">{isZh ? "SilverCare SG：让技术更易使用" : "SilverCare SG: making technology easier to use"}</h3>
            <p className="ae-home-readable">{isZh ? "SilverCare SG 是团队课程项目。我关注的是让面向长者的网页更易使用，同时加强应用的安全性。它展示了课堂学习如何转化为具体的软件改进。" : "SilverCare SG is our team course project. My focus is making a senior-facing web application easier to use while strengthening its security. It is a practical example of turning course learning into software improvements."}</p>
            <h4>{isZh ? "我的贡献" : "My individual contribution"}</h4>
            <ul className="ae-capstone-contributions">
              <li>{isZh ? "HTTP 安全响应头。" : "HTTP security headers."}</li>
              <li>{isZh ? "保存语言、文字大小与高对比度偏好。" : "Persistent language, text-size and high-contrast preferences."}</li>
              <li>{isZh ? "键盘焦点、屏幕阅读器支持和无障碍求助界面。" : "Keyboard focus, screen-reader accessibility and an accessible Get Help interface."}</li>
            </ul>
            <h4>{isZh ? "从代码到交付" : "From code to delivery"}</h4>
            <ol className="ae-capstone-flow">
              {(isZh ? ["独立功能分支","Pull Request 12","自动测试与计划","Azure 部署"] : ["Feature branch","Pull request 12","Automated tests and plan","Azure deployment"]).map(step => <li key={step}>{step}</li>)}
            </ol>
            <p className="v2-note">{isZh ? "2026年12月13日的项目记录：23/23 项 Python 测试通过；PR 12 已报告合并，流水线 20261213.2 的检查和计划通过。当时部署仍在进行；当前线上版本尚未独立核验。这不是独立的无障碍认证，也不是医疗成效证明。" : "Project record, 13 December 2026: 23/23 Python tests reported passing; PR 12 reported merged; pipeline 20261213.2 checks and plan reported passing. Deployment was still in progress in that record; the current live revision has not been independently verified. This is neither an independent accessibility certification nor evidence of clinical outcomes."}</p>
            <p className="v2-note">{isZh ? "2026年12月18日独立公开端点观察：HTTP 200，确认五项安全响应头存在。此结果证明当时可公开访问，但不代表响应头配置效果、当前部署版本或无障碍效果已获核验。" : "Independent public endpoint observation, 18 December 2026 (Singapore time): HTTP 200 and five security response headers present. This confirms public availability at the time of observation, not header effectiveness, the deployed revision or accessibility outcomes."}{" "}<a className="v2-link" href="https://github.com/AndrewLamSingapore/authority-engine/actions/runs/50149859218">{isZh ? "查看独立观察记录" : "Inspect the independent observation"}</a>.</p>
            <div className="ae-capstone-actions">
              <a className="v2-btn v2-btn-accent" href="https://app-silvercare-6u6bnx.azurewebsites.net">{isZh ? "打开团队应用" : "Open the team application"}</a>
              <a className="v2-link" href="https://dev.azure.com/ZulhardyR/gen-capstone/_git/gen-capstone">{isZh ? "查看团队源码" : "Review team source"}</a>
              <a className="v2-link" href="https://dev.azure.com/ZulhardyR/gen-capstone/_build">{isZh ? "查看交付流水线" : "Inspect delivery pipelines"}</a>
            </div>
            <p className="v2-note">{isZh ? "源码与流水线可能需要课程项目权限。展示时请使用测试资料，不使用个人或医疗数据。ORQEVIA 是独立的个人工程案例，并非 SilverCare SG 的组成部分。" : "Source and pipeline access may require course-project permissions. Demonstrate with test data, not personal or medical records. ORQEVIA is a separate personal engineering case study, not a component of SilverCare SG."}</p>
          </section>
          <h3 className="ae-home-subhead">{isZh ? "从目标到可查验的成果" : "From a human objective to an inspectable result"}</h3>
          <p className="v2-note">{isZh ? "当前：独立应用、公开演示及合成验证。实时互操作、集体学习与自主改进仍需验证。" : "Today: independent applications, public demonstrations and bounded synthetic verification. Live interoperability, collective learning and autonomous improvement remain unverified."}</p>
          <ol aria-label={isZh ? "目标协作流程" : "Coordination model"} style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%, 220px),1fr))',gap:'12px 24px',paddingInlineStart:'1.5rem',marginBlock:'24px',color:'var(--ink)',fontSize:'1.0625rem',lineHeight:1.6}}>
            {(isZh ? [
              ["人类授权", "明确任务目标与权限。"], ["ORQEVIA", "协调分析与授权任务。"],
              ["独立应用", "保留各自的数据与业务逻辑。"], ["证据与评审", "查验成果、来源与局限。"]
            ] : [
              ["Human authority", "Sets the objective and permissions."], ["ORQEVIA", "Coordinates analysis and authorised tasks."],
              ["Independent applications", "Keep their own data and domain logic."], ["Evidence and review", "Inspect outcomes, provenance and limits."]
            ]).map(([title, detail]) => <li key={title}><strong>{title}</strong><span style={{display:'block'}}>{detail}</span></li>)}
          </ol>
          <h3 style={{fontSize:'clamp(1.25rem, 1.1rem + .5vw, 1.5rem)',lineHeight:1.4,marginBlock:'1.75rem .75rem'}}>{isZh ? "各项能力如何协作" : "The capabilities behind ORQEVIA"}</h3>
          <p className="v2-prose" style={{fontSize:'1.0625rem',lineHeight:1.75,maxWidth:'68ch'}}>{isZh ? "模型上下文协议（MCP）让 AI 通过标准接口连接获准的工具和资源；命令行接口（CLI）支持执行明确的软件工程任务。两者均受权限和验证规则约束。" : "Model Context Protocol (MCP) provides a standard way for AI to connect to approved tools and resources. Command-line interfaces (CLI) support explicit engineering tasks. Neither grants permission by itself."}</p>
          <dl style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%, 235px),1fr))',gap:'1rem 1.5rem',marginBlock:'1.25rem',fontSize:'1.0625rem',lineHeight:1.65}}>
            {(isZh ? [
              ["ORQEVIA Core", "统一协调目标与授权任务。"], ["21 个智能体身份", "已登记的专业能力角色。"], ["36 个 Fabric 契约", "模块化工程能力的契约。"], ["MCP 与 CLI", "工具连接与受控执行；生产互操作仍需验证。"], ["Academy", "经过评审的学习与能力发展。"], ["Library", "保留可追溯的知识与经验。"], ["God’s Eye", "了解运行状态与异常。"], ["Trust Fabric", "验证成果完整性与执行证据。"], ["DOT", "在获授权范围内提供监督。"], ["ORQEVIA Studio", "面向软件设计、构建和维护的生产方向。"]
            ] : [
              ["ORQEVIA Core", "Coordinates objectives and authorised work."], ["21 agent identities", "Registered specialist capability roles."], ["36 Fabric contracts", "Documented modular engineering capabilities."], ["MCP & CLI", "Tool connectivity and bounded execution; production interoperability needs qualification."], ["Academy", "Reviewed learning and capability development."], ["Library", "Retains traceable knowledge and lessons."], ["God’s Eye", "Operational observations and exceptions."], ["Trust Fabric", "Integrity checks and execution evidence."], ["DOT", "Supervision within authorised access."], ["ORQEVIA Studio", "Software design, delivery and maintenance direction."]
            ]).map(([title, detail]) => <div key={title}><dt style={{fontWeight:650}}>{title}</dt><dd style={{marginInlineStart:0,marginBlockStart:'.25rem'}}>{detail}</dd></div>)}
          </dl>
          <p className="v2-prose" style={{fontSize:'1.0625rem',lineHeight:1.75,maxWidth:'68ch'}}>{isZh ? "成果即服务（RaaS）是拟议商业方向：先约定成果和验收标准，再验证交付，而不是按模型调用次数计费。尚未建立商业运营。" : "The proposed business model, Results as a Service (RaaS), starts with an agreed outcome and acceptance criteria, then verifies delivery rather than charging for model calls. Commercial operation is not established."}</p>
          <h3 className="ae-home-subhead">{isZh ? "已取得的进展" : "What has been demonstrated"}</h3>
          <p className="v2-prose" style={{fontSize:'1.0625rem',lineHeight:1.75,maxWidth:'68ch'}}><strong>{isZh ? "MCP 执行示例：" : "MCP in action: "}</strong>{isZh ? "隔离测试将 800 个单位按每批 70 个计算为 12 批，并独立验证回执。另一项确定性任务生成一个产物，模型调用为零。非公开生产服务。" : "An isolated test calculated 12 batches for 800 units at 70 per batch and independently checked the receipt. A second deterministic mission produced one artifact with zero model calls. Neither is a public production service."} <a className="v2-link" href={isZh ? "/ecosystem-architecture.html#mcp-example-zh" : "/ecosystem-architecture.html#mcp-example"}>{isZh ? "查看结果与验证范围" : "See results and verification boundaries"}</a></p>
          <p className="v2-prose">{isZh ? "2026年12月17日：Living Worlds、The Portal 与 ORQEVIA 的隔离合成测试验证了关联回执与重复读取。" : "17 December 2026: isolated synthetic Living Worlds–Portal–ORQEVIA tests exercised correlated receipts and repeat retrieval."} <a className="v2-link" href="https://github.com/AndrewLamSingapore/the-portal/actions/runs/50058106657">{isZh ? "查阅测试记录" : "Inspect the test evidence"}</a></p>
          <div className="v2-ecosystem-actions">
            <a className="v2-link" href={isZh ? "/orqevia?lang=zh-CN#greater-vision" : "/orqevia#greater-vision"}>{isZh ? "阅读 ORQEVIA 详情" : "Read the ORQEVIA vision in context"}</a>
            <a className="v2-link" href={isZh ? "/ecosystem-architecture.html#chinese" : "/ecosystem-architecture.html"}>{isZh ? "了解系统如何协作" : "See how the systems fit"}</a>
            <a className="v2-link" href="/verification-centre.html">{isZh ? "查看验证证据" : "Inspect evidence"}</a>
          </div>
          <h3 className="ae-home-subhead">{isZh ? "独立应用，共同探索" : "An ecosystem of independent applications"}</h3>
          <p className="v2-prose ae-home-readable">{isZh ? "每个应用解决不同领域的问题，并保留自己的数据、权限和发布边界。我们的目标是在明确授权和可核验的证据下，让它们逐步协作。" : "Each application addresses a different problem and retains its own data, permissions and release boundaries. We are working towards cooperation through explicit authority and verifiable evidence."}</p>
          <div className="v2-flagship-grid ae-home-projects" aria-label={isZh ? "生态应用" : "Ecosystem applications"}>
            <article><p className="v2-kicker">{isZh ? "AI 任务编排" : "AI coordination"}</p><h3 className="v2-identity-heading"><PortfolioMark slug="orqevia" /><span>ORQEVIA</span></h3><p>{isZh ? "规划任务并查看决策证据。" : "Plan tasks and inspect decision evidence."}</p><p className="v2-note">{isZh ? "公开演示；非私有执行。" : "Public walkthrough; not private execution."}</p><div className="v2-ecosystem-links"><Link className="v2-link" to="/orqevia">{isZh ? "体验 ORQEVIA" : "Try the ORQEVIA walkthrough"}</Link></div></article>
            <article><p className="v2-kicker">{isZh ? "水族智能" : "Aquatic intelligence"}</p><h3 className="v2-identity-heading"><PortfolioMark slug="velyqua" /><span>VELYQUA</span></h3><p>{isZh ? "记录水质与照护历史。" : "Record water tests and review care history."}</p><p className="v2-note">{isZh ? "实体传感与成效尚未验证。" : "Physical sensing and outcomes remain unvalidated."}</p><div className="v2-ecosystem-links"><a className="v2-link" href="https://velyqua-website.vercel.app/">{isZh ? "产品网站" : "Product website"}</a><a className="v2-link" href="https://velyqua.vercel.app/">{isZh ? "打开水族应用" : "Open aquarium app"}</a><Link className="v2-link" to="/velyqua">{isZh ? "项目详情" : "Project details"}</Link></div></article>
            <article><p className="v2-kicker">{isZh ? "物流运营" : "Logistics operations"}</p><h3 className="v2-identity-heading"><span>Maxwell</span></h3><p>{isZh ? "查看运营记录与作业量规划。" : "Inspect operating records and explore workload planning."}</p><p className="v2-note">{isZh ? "记录收入并非利润或节省。" : "Recorded revenue is not profit or savings."}</p><div className="v2-ecosystem-links"><Link className="v2-link" to="/maxwell-excel">{isZh ? "运营证据" : "Operating evidence"}</Link><a className="v2-link" href="https://maxwell-operations-toolkit.vercel.app/">{isZh ? "打开工具" : "Open toolkit"}</a></div></article>
            <article><p className="v2-kicker">{isZh ? "研究与探索" : "Research and discovery"}</p><h3 className="v2-identity-heading"><PortfolioMark slug="portal" /><span>The Portal</span></h3><p>{isZh ? "提出问题、比较假设并设计实验。" : "Develop questions, compare hypotheses and propose experiments."}</p><p className="v2-note">{isZh ? "假设并非已证实发现。" : "Hypotheses are not verified discoveries."}</p><div className="v2-ecosystem-links"><a className="v2-link" href="https://the-portal-ten.vercel.app/">{isZh ? "打开探索平台" : "Open The Portal"}</a><Link className="v2-link" to="/portal">{isZh ? "项目详情" : "Project details"}</Link></div></article>
            <article><p className="v2-kicker">{isZh ? "互动叙事" : "Interactive storytelling"}</p><h3 className="v2-identity-heading"><PortfolioMark slug="living-worlds" /><span>Living Worlds</span></h3><p>{isZh ? "体验互动故事或桌游练习。" : "Play a narrative preview or tabletop practice adventure."}</p><p className="v2-note">{isZh ? "访客进度限于浏览器；桌游存档尚未建立。" : "Guest continuity is browser-bound; tabletop saves are not established."}</p><div className="v2-ecosystem-links"><a className="v2-link" href="https://living-worlds-andrew-lam-singapore.vercel.app/">{isZh ? "体验游戏" : "Play Living Worlds"}</a><Link className="v2-link" to="/living-worlds">{isZh ? "项目详情" : "Project details"}</Link></div></article>
            <article><p className="v2-kicker">{isZh ? "文明与研究" : "Civilisation and research"}</p><h3 className="v2-identity-heading"><PortfolioMark slug="sky-tablet" /><span>Sky Tablet · Project Genesis</span></h3><p>{isZh ? "探索历史、艺术场景与数值实验。" : "Explore history, cinematic interpretation and numerical experiments."}</p><p className="v2-note">{isZh ? "探索性研究；非已证实科学发现。" : "Exploratory research; not verified scientific discovery."}</p><div className="v2-ecosystem-links"><a className="v2-link" href="https://sky-tablet.vercel.app/">{isZh ? "探索 Sky Tablet" : "Explore Sky Tablet"}</a><Link className="v2-link" to="/sky-tablet">{isZh ? "项目详情" : "Project details"}</Link></div></article>
          </div>
        </div>
      </section>
      <section className="v2-section ae-home-evidence" aria-labelledby="public-evidence-title">
        <div className="v2-wrap">
          <p className="v2-kicker">{isZh ? "公开工程证据 · 2026年12月15日" : "Public engineering evidence · 15 December 2026"}</p>
          <h2 id="public-evidence-title">{isZh ? "让成果接受查验" : "Inspect the work. Challenge the claims."}</h2>
          <div className="v2-flagship-grid">
            <article><h3>70/70</h3><p>{isZh ? "五项合成回执演示通过原始独立实现测试。" : "Five synthetic receipt demonstrations passed their original independent implementation tests."}</p><a className="v2-link" href="/verification-centre.html">{isZh ? "查验回执" : "Verify the actual receipts"}</a></article>
            <article><h3>160/160</h3><p>{isZh ? "公开渲染观察；48/48 项选定交互流程及 120/120 项限定范围的自动无障碍检查通过。" : "Public rendering observations; 48/48 selected interactive journeys and 120/120 scoped automated accessibility checks passed."}</p><p className="v2-note">{isZh ? "该日审计不含 Flask；人工无障碍检查与完整任务覆盖仍需验证。" : "15 December audit excludes Flask. Manual accessibility and complete task coverage remain separate."}</p><a className="v2-link" href="https://github.com/AndrewLamSingapore/AndrewLamSingapore/actions/runs/49477253568">{isZh ? "查阅当日审计" : "Inspect the dated audit"}</a></article>
            <article><h3>{isZh ? "10 个仓库" : "10 repositories"}</h3><p>{isZh ? "已审查公开仓库基线；23 项记录的主分支工作流通过。" : "Public repository baselines reviewed; 23 recorded main-branch workflows passed."}</p><a className="v2-link" href="/verification-centre.html#repository-evidence">{isZh ? "查验仓库与工作流" : "Inspect every repository and workflow"}</a></article>
          </div>
          <p className="v2-note">{isZh ? "合成证据不代表商业成果或实时 ORQEVIA 执行。生产签名暂缓。这些是有日期的观察记录，并非持续健康保证。" : "Synthetic evidence is not a commercial outcome or proof of live ORQEVIA execution. Production signing is parked. These are dated observations, not continuous health guarantees."}</p>
          <p className="v2-prose"><a className="v2-link" href="/public-browser-evidence.html">{isZh ? "历史生产观察：76/76，版本 fce8cba" : "Historical production observation: 76/76 at fce8cba"}</a> · <Link className="v2-link" to="/about#trust">{isZh ? "公开信任中心" : "Public Trust Centre"}</Link> · <a className="v2-link" href="/trust-fabric.html">{isZh ? "独立回执验证实验" : "Independent receipt verification lab"}</a></p>
        </div>
      </section>
      <section className="v2-section ae-home-evolution" aria-labelledby="home-evolution-title">
        <div className="v2-wrap">
          <p className="v2-kicker">{isZh ? "发展方向" : "How we evolve"}</p>
          <h2 id="home-evolution-title">{isZh ? "以验证推动下一步" : "Progress through verification"}</h2>
          <p className="v2-lede">{isZh ? "每次扩展都应解决一个实际问题，并留下能够独立审查的证据。" : "Every extension should solve a real problem and leave evidence that others can inspect."}</p>
          <ol className="ae-home-roadmap">
            {(isZh ? [
              ["连接", "在各应用的权限边界内，逐步验证互操作。"],
              ["记忆与恢复", "验证任务、知识和证据在重启后能否可靠保存与恢复。"],
              ["可信验证", "加强独立校验、授权、撤销及防止重复执行的测试。"],
              ["成果即服务", "通过获授权的实际试点，衡量成果是否符合事先约定的验收标准。"]
            ] : [
              ["Connect", "Qualify interoperability while respecting each application's authority boundary."],
              ["Remember and recover", "Test whether tasks, knowledge and evidence survive interruption and restart."],
              ["Verify independently", "Strengthen independent verification, authorisation, revocation and replay protection."],
              ["Deliver outcomes", "Qualify Results as a Service through authorised pilots with agreed acceptance criteria."]
            ]).map(([title, detail]) => <li key={title}><strong>{title}</strong><p>{detail}</p></li>)}
          </ol>
          <p className="v2-note">{isZh ? "这是发展计划，并非已交付的生产能力或商业承诺。" : "These are development priorities, not claims of shipped production capability or commercial commitments."}</p>
          <a className="v2-link" href="https://github.com/AndrewLamSingapore/orqevia/blob/main/docs/STRATEGIC-MISSION.md">{isZh ? "阅读发展方向与工程计划" : "Read the engineering direction"}</a>
        </div>
      </section>
      <section id="audience" className="v2-section v2-impact-audience ae-home-audience" aria-labelledby="audience-title">
        <div className="v2-wrap">
          <h2 id="audience-title">{isZh ? "与我合作。" : "Work with me."}</h2>
          <div className="v2-impact-paths v2-value-paths">
            <article>
              <h3>{isZh ? "招聘与职业机会" : "Employers & recruiters"}</h3>
              <p>{isZh ? "运营经验、Python、SQL、Power BI、应用 AI，以及正在进行的云技术培训。" : "Operations experience, Python, SQL, Power BI, applied AI and ongoing cloud training."}</p>
              <Link className="v2-link v2-audience-primary" to="/contact?source=authority-engine&intent=role">{isZh ? "探讨职业机会 →" : "Discuss a role →"}</Link>
              <Link className="v2-link" to="/about#credentials">{isZh ? "查看资质（英文）" : "View credentials"}</Link>
            </article>
            <article>
              <h3>{isZh ? "企业与运营团队" : "Businesses & operations teams"}</h3>
              <p>{isZh ? "从真实运营记录出发，探讨分析、流程改进及物流服务。" : "Explore analytics, process improvement and logistics services grounded in real operating records."}</p>
              <Link className="v2-link v2-audience-primary" to="/contact?source=authority-engine&intent=collaboration">{isZh ? "探讨实际挑战 →" : "Discuss an operations challenge →"}</Link>
              <Link className="v2-link" to="/contact?source=maxwell-excel">{isZh ? "咨询集装箱服务报价" : "Request a container service quotation"}</Link>
            </article>
            <article id="modular-technology">
              <h3>{isZh ? "技术与研究合作伙伴" : "Technology & research partners"}</h3>
              <p>{isZh ? "探讨受控 AI、模块化软件评估、集成及潜在水族监测试点。" : "Explore governed AI, scoped software evaluations, integrations and potential aquatic monitoring pilots."}</p>
              <Link className="v2-link v2-audience-primary" to="/contact?source=authority-engine&intent=technology">{isZh ? "咨询软件技术 →" : "Discuss modular technology →"}</Link>
              <Link className="v2-link" to="/contact?source=velyqua">{isZh ? "探讨潜在水族试点" : "Discuss a VELYQUA pilot"}</Link>
              <a className="v2-link" href="#repositories">{isZh ? "查看项目源码" : "Inspect projects and source"}</a>
              <p className="v2-note">{isZh ? "授权须确认权利、成熟度及条款；不承诺生产服务。" : "Licensing depends on rights, readiness and agreed terms; no production commitment."}</p>
            </article>
          </div>
          <div className="v2-value-trust"><a className="v2-link" href={isZh ? '/gateway-zh.html' : '/gateway.html'}>{hc.gateway}</a><a className="v2-link" href="/verification-centre.html">{isZh ? '查看公开验证' : 'Inspect public verification'}</a><a className="v2-link" href="https://gitee.com/AndrewLamSingapore">{isZh ? "Gitee · 中国源码镜像" : "Gitee · Chinese source distribution"}</a><a className="v2-link" href="https://atomgit.com/AndrewLamSingapore">{isZh ? "AtomGit · 中国源码镜像" : "AtomGit · Chinese source distribution"}</a></div><section className="v2-open-resources" aria-labelledby="home-technical-title"><h3 id="home-technical-title">{isZh ? "继续探索" : "Further reading"}</h3><div className="v2-value-trust"><Link className="v2-link" to="/about#about-reference-title">{isZh ? "技术证据、演示文稿与资质" : "Technical evidence, presentations and credentials"}</Link><Link className="v2-link" to="/frameworks">{isZh ? "决策框架" : "Decision frameworks"}</Link><Link className="v2-link" to="/cinematic">{isZh ? "观看纪录片 · 87秒" : "Watch Beyond Boundaries · 87 seconds"}</Link><a className="v2-link" href="/zh-CN.html" lang="zh-CN" hrefLang="zh-CN">简体中文</a></div></section>
        </div>
      </section>
      {isZh && <p className="v2-wrap v2-note" lang="zh-CN">以下仓库目录及部分原始证据主要为英文。</p>}

      <div lang="en"><RepositoryDirectory /></div>
    </>
  );
}
