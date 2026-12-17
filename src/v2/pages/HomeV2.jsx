import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import TalkSection from '../components/TalkSection';
import ProfessionalDirection from '../components/ProfessionalDirection';
import VelyquaFeature from '../components/VelyquaFeature';
import RepositoryDirectory from '../components/RepositoryDirectory';
import PortfolioMark from '../components/PortfolioMark';
import { buildItems } from '../data/content';
import { frameworks } from '../data/frameworks';

const shortProjects = {
  "portal": [
    "Guided discovery, shared discussions and an open research Observatory.",
    "Generated hypotheses are not verified discoveries."
  ],
  "living-worlds": [
    "Play a narrative preview or start a browser-only tabletop adventure.",
    "Guest progress is device-local; hosted saved tabletop play is not established."
  ],
  "sky-tablet": [
    "Explore ancient civilisations through historical research, artistic scenes and mathematical experiments.",
    "Research experiments are exploratory; numerical similarities do not establish ancient intent or scientific discovery."
  ]
};

const heroCopy = {
  en: {
    kicker: 'Logistics & supply chain · Singapore',
    h1a: 'Operations intelligence.',
    h1b: 'Applied AI.',
    subtitle: 'I draw on 20+ years in logistics and supply chain to spot patterns and risks, using data and AI to inform staffing and workload decisions. Open to operations intelligence, analytics and cloud support roles in Singapore.',
    professionalBrief: 'View professional brief',
    contact: 'Discuss a role',
    explore: 'Explore flagship work',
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
    explore: '探索核心项目',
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
      <section className="v2-impact-hero" aria-labelledby="home-title">
        <img className="v2-impact-hero-art" src="/cinematic-assets/portal.webp" alt="" width="1600" height="900" fetchPriority="high" />
        <div className="v2-wrap v2-impact-hero-copy">
          <p className="v2-kicker v2-hero-identity"><strong>Andrew Lam</strong><span>{hc.kicker}</span></p>
          <h1 id="home-title">{hc.h1a}<br/>{hc.h1b}</h1>
          <p className="v2-impact-subtitle">{hc.subtitle}</p>
          <div className="v2-hero-actions">
            <Link className="v2-btn v2-impact-primary" to="/contact?source=authority-engine&intent=role">{hc.contact}</Link>
            <a className="v2-btn v2-impact-secondary" href="/professional-brief.html">{hc.professionalBrief}</a>
          </div>
          <p className="v2-impact-caption"><Link className="v2-value-brief-link" to="/cinematic">{isZh ? "观看纪录片 · 87秒" : "Watch Beyond Boundaries · 87 seconds"}</Link> · <a className="v2-value-brief-link" href="#audience">{isZh ? "选择合作方向" : "Work with me"}</a> · <a className="v2-value-brief-link" href="#ecosystem">{isZh ? "了解智能生态" : "Explore the ecosystem"}</a> · <a className="v2-value-brief-link" href="#builds">{hc.explore}</a> · <a className="v2-value-brief-link" href="/zh-CN.html" lang="zh-CN" hrefLang="zh-CN">简体中文 · 人工智能合作</a></p>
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
      <section className="v2-section v2-home-ecosystem" id="ecosystem" aria-labelledby="home-ecosystem-title">
        <div className="v2-wrap">
          <p className="v2-kicker">{isZh ? "ORQEVIA · 智能生态" : "ORQEVIA · The ecosystem"}</p>
          <h2 id="home-ecosystem-title">{isZh ? "一个协调系统，多个独立应用，可查验的证据。" : "One coordinator. Independent systems. Evidence you can inspect."}</h2>
          <p className="v2-lede">{isZh ? "ORQEVIA 在人的授权范围内协调任务。各应用保留自己的数据与决策边界，Authority Engine 让公众查看成果、证据与限制。" : "ORQEVIA coordinates authorised work. Each application retains ownership of its data and decisions; Authority Engine makes the work, evidence and limitations accessible."}</p>
          <ol className="v2-ecosystem-flow" aria-label={isZh ? "协作方式" : "How cooperation works"}>
            <li><h3>{isZh ? "1. 人设定目标" : "1. Human direction"}</h3><p>{isZh ? "明确任务、权限与接受标准。" : "Set the task, permissions and acceptance criteria."}</p></li>
            <li><h3>{isZh ? "2. ORQEVIA 协调" : "2. ORQEVIA coordinates"}</h3><p>{isZh ? "选择合适的能力，交换有来源的证据。" : "Select relevant capabilities and exchange traceable evidence."}</p></li>
            <li><h3>{isZh ? "3. 应用执行，证据复核" : "3. Independent work and review"}</h3><p>{isZh ? "各应用负责自身领域；结果可供复核。" : "Each application owns its domain; results are available for review."}</p></li>
          </ol>
          <p className="v2-ecosystem-domains">{isZh ? "Maxwell：物流运营；VELYQUA：水族照护；The Portal：探索与证据交换；Living Worlds：互动叙事；Sky Tablet：历史与数学研究。" : "Maxwell: logistics operations · VELYQUA: aquarium care · The Portal: discovery and evidence exchange · Living Worlds: interactive storytelling · Sky Tablet: historical and mathematical research."}</p>
          <div className="v2-ecosystem-evidence">
            <p><strong>{isZh ? "已有证据（2026年12月17日）：" : "Demonstrated (17 December 2026):"}</strong> {isZh ? "Living Worlds、The Portal 与 ORQEVIA 的隔离合成测试验证了关联回执与重复读取。" : "An isolated synthetic Living Worlds–Portal–ORQEVIA test exercised correlated receipts and repeat retrieval."} <a className="v2-link" href="https://github.com/AndrewLamSingapore/the-portal/actions/runs/50058106657">{isZh ? "查看测试记录" : "Inspect the test evidence"}</a></p>
            <p><strong>{isZh ? "下一目标：" : "Next objective:"}</strong> {isZh ? "通过受控反馈衡量协作决策、学习与持续改进。真实环境互操作和集体学习尚未验证。" : "Measure cooperative decisions, learning and improvement through controlled feedback. Live interoperability and collective learning remain unverified."}</p>
          </div>
          <a className="v2-link v2-ecosystem-detail" href={isZh ? "/ecosystem-architecture.html#chinese" : "/ecosystem-architecture.html"}>{isZh ? "了解 ORQEVIA 与智能生态" : "How ORQEVIA and the ecosystem fit together"} →</a>
        </div>
      </section>
      <section className="v2-section" id="builds" aria-labelledby="home-building-title">
        <div className="v2-wrap">
          <h2 id="home-building-title">{isZh ? "核心项目：从运营案例到 AI 应用" : "Selected projects and practical demonstrations"}</h2>
          <p className="v2-lede" style={{ marginTop: '16px' }}>
            {isZh ? "查看真实运营记录，或体验 AI 与水族软件原型。" : "Inspect operating records or try the AI and aquarium software prototypes."}
          </p>
          <div className="v2-flagship-grid" aria-label={isZh ? "三个核心项目" : "Three flagship demonstrations"}>
            <article><p className="v2-kicker">{isZh ? "AI 任务编排" : "AI task orchestration"}</p><h3 className="v2-identity-heading"><PortfolioMark slug="orqevia" /><span>ORQEVIA</span></h3><p>{isZh ? "规划任务、分析决策、创建本地示例应用，并查看可追溯证据。" : "Plan a task, review a decision and build a local sample application with traceable evidence."}</p><p className="v2-note">{isZh ? "公开演示与合成证据验证；不开放私有执行。" : "Public walkthrough and synthetic verification; no private execution access."}</p><Link className="v2-link" to={isZh ? "/orqevia?lang=zh-CN" : "/orqevia"}>{isZh ? "探索 ORQEVIA" : "Explore ORQEVIA"}</Link></article>
            <article><p className="v2-kicker">{isZh ? "水族记录" : "Aquarium records"}</p><h3 className="v2-identity-heading"><PortfolioMark slug="velyqua" /><span>VELYQUA</span></h3><p>{isZh ? "记录水质测试、查看照护历史，了解缺失读数对建议的影响。" : "Record water tests, review care history and understand how missing measurements affect guidance."}</p><p className="v2-note">{isZh ? "水族记录；实体传感与商业成效尚未验证。" : "Aquarium records; physical sensing and commercial outcomes remain unvalidated."}</p><Link className="v2-link" to={isZh ? "/velyqua?lang=zh-CN" : "/velyqua"}>{isZh ? "探索 VELYQUA" : "Explore VELYQUA"}</Link></article>
            <article><p className="v2-kicker">{isZh ? "物流运营" : "Logistics operations"}</p><h3>Maxwell</h3><p>{isZh ? "查看391条匿名集装箱作业记录，分析作业量、服务结构与人员配置。" : "Explore 391 anonymised container jobs and compare workload, service mix and staffing questions."}</p><p className="v2-note">{isZh ? "记录收入与独立学习工具；不代表已验证的节省或利润。" : "Recorded revenue and separate learning toolkit; no verified savings or profit."}</p><Link className="v2-link" to={isZh ? "/maxwell-excel?lang=zh-CN" : "/maxwell-excel"}>{isZh ? "查看 Maxwell 运营案例" : "Inspect Maxwell operating case"}</Link></article>
          </div>
        </div>
      </section>
      <section id="audience" className="v2-section v2-impact-audience" aria-labelledby="audience-title">
        <div className="v2-wrap">
          <h2 id="audience-title">{isZh ? "与我合作。" : "Work with me."}</h2>
          <div className="v2-impact-paths v2-value-paths">
            <article>
              <h3>{isZh ? "招聘与职业机会" : "Employers & recruiters"}</h3>
              <p>{isZh ? "运营经验、Python、SQL、Power BI、应用 AI，以及正在进行的云技术培训。" : "Operations experience, Python, SQL, Power BI, applied AI and ongoing cloud training."}</p>
              <Link className="v2-link v2-audience-primary" to="/contact?source=authority-engine&intent=role">{isZh ? "探讨职业机会 →" : "Discuss a role →"}</Link>
              <a className="v2-link" href="/professional-brief.html">{isZh ? "查看职业简介（英文）" : "Read the career brief"}</a>
              <Link className="v2-link" to="/about#credentials">{isZh ? "查看资质（英文）" : "View credentials"}</Link>
            </article>
            <article>
              <h3>{isZh ? "企业与运营团队" : "Businesses & operations teams"}</h3>
              <p>{isZh ? "从真实运营记录出发，探讨分析、流程改进及物流服务。" : "Explore analytics, process improvement and logistics services grounded in real operating records."}</p>
              <Link className="v2-link v2-audience-primary" to="/contact?source=authority-engine&intent=collaboration">{isZh ? "探讨实际挑战 →" : "Discuss an operations challenge →"}</Link>
              <Link className="v2-link" to="/evidence?grade=real">{isZh ? "查看运营证据（英文）" : "Inspect operating evidence"}</Link>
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
          <div className="v2-value-trust"><a className="v2-link" href={isZh ? '/gateway-zh.html' : '/gateway.html'}>{hc.gateway}</a><a className="v2-link" href="/verification-centre.html">{isZh ? '查看公开验证' : 'Inspect public verification'}</a><a className="v2-link" href="https://gitee.com/AndrewLamSingapore">{isZh ? "Gitee · 中国源码镜像" : "Gitee · Chinese source distribution"}</a><a className="v2-link" href="https://atomgit.com/AndrewLamSingapore">{isZh ? "AtomGit · 中国源码镜像" : "AtomGit · Chinese source distribution"}</a></div><details className="v2-compact-more"><summary>{isZh ? "更多技术证据与源码（英文）" : "More: technical evidence and source"}</summary><div className="v2-value-trust" lang="en"><a className="v2-link" href="/public-browser-evidence.html">Public browser audit</a><Link className="v2-link" to="/about#verifiable-intelligence">Verifiable agentic intelligence</Link><a className="v2-link" href="https://github.com/AndrewLamSingapore/AndrewLamSingapore/blob/main/presentations/Andrew_Lam_Unified_Ecosystem_Strategy.pptx">Executive ecosystem presentation</a><a className="v2-link" href="/trust-fabric.html">Original fixed-vector lab</a><a className="v2-link" href="https://github.com/AndrewLamSingapore/AndrewLamSingapore/blob/main/presentations/ORQEVIA_Verifiable_Agentic_Intelligence.pptx">Original 10-slide PowerPoint</a><Link className="v2-link" to="/about#credentials">Verify credentials</Link><Link className="v2-link" to="/about#trust">Public Trust Centre</Link><a className="v2-link" href="/operations-evidence-method.html">Evidence methods</a><Link className="v2-link" to="/about#repositories">Inspect all repositories</Link></div></details>
        </div>
      </section>
      {isZh && <p className="v2-wrap v2-note" lang="zh-CN">以下详细工程证据和项目说明主要为英文。<a className="v2-link" href="/zh-CN.html">查看完整中文简介</a>。</p>}
      <section lang="en" className="v2-section v2-tint" aria-labelledby="public-evidence-title"><div className="v2-wrap"><p className="v2-kicker">Dated public engineering evidence · 15 December 2026</p><h2 id="public-evidence-title">Inspect the work. Challenge the claims.</h2><div className="v2-flagship-grid"><article><h3>70/70</h3><p>Five synthetic receipt demonstrations passed their original independent implementation tests.</p><a className="v2-link" href="/verification-centre.html">Verify the actual receipts</a></article><article><h3>160/160</h3><p>Public rendering observations; 48/48 selected interactive journeys and 120/120 scoped automated accessibility checks passed.</p><p className="v2-note">15 December audit excludes Flask. Manual accessibility and complete task coverage remain separate.</p><a className="v2-link" href="https://github.com/AndrewLamSingapore/AndrewLamSingapore/actions/runs/49477253568">Inspect the dated audit</a><p className="v2-note"><a href="/public-browser-evidence.html">Earlier production observation: 76/76 at fce8cba</a></p></article><article><h3>10 repositories</h3><p>Public repository baselines reviewed; 23 recorded main-branch workflows passed.</p><a className="v2-link" href="/verification-centre.html#repository-evidence">Inspect every repository and workflow</a></article></div><p className="v2-note">Synthetic evidence is not a commercial outcome or proof of live ORQEVIA execution. Production signing is parked. These are dated observations, not continuous health guarantees.</p></div></section>
      <section lang="en" className="v2-section" aria-label="Wider portfolio">
        <div className="v2-wrap">
          <h2 className="v2-portfolio-subheading">Explore the wider portfolio</h2>
          <div className="v2-project-grid v2-impact-projects">
            {buildItems.filter((item) => item.id !== 'orqevia' && item.id !== 'velyqua').map((item) => (
              <article className={`v2-project-card v2-project-${item.id}`} key={item.id}>
                <div className="v2-project-heading"><p className="v2-kicker">{item.category}</p></div>
                <h3 className="v2-identity-heading"><PortfolioMark slug={item.id} /><Link to={item.path}>{item.name}</Link></h3>
                <p className="v2-prose">{shortProjects[item.id]?.[0] || item.description}</p>
                <div className="v2-project-meta">
                  <p className="v2-row-status">
                    {item.status}
                  </p>
                  <p className="v2-note v2-build-boundary">{shortProjects[item.id]?.[1] || item.boundary}</p>
                </div>
                <div className="v2-project-links">
                  <p>
                    {item.external ? (
                      <a className="v2-link" href={item.href} target="_blank" rel="noreferrer">
                        {item.linkLabel}
                      </a>
                    ) : (
                      <Link className="v2-link" to={item.href}>
                        {item.linkLabel}
                      </Link>
                    )}
                  </p>
                  {item.external && <p><Link className="v2-link" to={item.path}>Project details</Link></p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <details lang="en" className="v2-wrap v2-compact-more"><summary>Product and career development</summary><VelyquaFeature /><ProfessionalDirection id="home-direction-title" /></details>

      <section lang="en" className="v2-section v2-tint" aria-labelledby="home-framework-title">
        <div className="v2-wrap">
          <p className="v2-kicker">How I approach a problem</p>
          <h2 id="home-framework-title">Practical decision frameworks.</h2>
          <p className="v2-lede" style={{ marginTop: '20px' }}>Use a framework to assess a bottleneck, test an assumption or compare alternatives.</p>
          <div className="v2-framework-preview">
            {frameworks.slice(0, 3).map((item) => (
              <Link className="v2-framework-teaser" to={`/frameworks?model=${item.id}`} key={item.id}>
                <span className="v2-kicker">{item.model}</span>
                <h3>{item.name}</h3>
                <p>{item.insight}</p>
                <span className="v2-link">Try this framework </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div lang="en"><RepositoryDirectory compact />
      <TalkSection /></div>
    </>
  );
}
