import React from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import ContainerYard from '../components/ContainerYard';
import TalkSection from '../components/TalkSection';
import ProfessionalDirection from '../components/ProfessionalDirection';
import VelyquaFeature from '../components/VelyquaFeature';
import RepositoryDirectory from '../components/RepositoryDirectory';
import VerifiableIntelligence from '../components/VerifiableIntelligence';
import { buildItems, home, homeEvidence } from '../data/content';
import { scrollToTalk } from '../scroll-to-talk';
import { frameworks } from '../data/frameworks';

const projectArt = {
  portal: '/cinematic-assets/portal.webp',
  orqevia: '/cinematic-assets/orqevia.png',
  velyqua: '/cinematic-assets/velyqua.svg',
  'living-worlds': '/cinematic-assets/ashen.webp',
  'sky-tablet': '/cinematic-assets/sky.webp',
};

const shortProjects = {
  "portal": [
    "Guided discovery, shared discussions and an open research Observatory.",
    "Generated hypotheses are not verified discoveries."
  ],
  "orqevia": [
    "Traceable AI decisions, permissions and evidence.",
    "Public walkthrough only; private execution requires access."
  ],
  "velyqua": [
    "Aquarium water tests, observations and care history.",
    "Physical sensing and commercial outcomes remain unvalidated."
  ],
  "living-worlds": [
    "Persistent story campaigns and browser-only tabletop practice.",
    "Guest continuity is browser-bound; saved tabletop is not released."
  ],
  "sky-tablet": [
    "Ancient knowledge, cinematic education and reproducible mathematical experiments.",
    "Cosmic Address Laboratory is merged in source; website release pending. No verified ancient code or scientific discovery."
  ]
};

const heroCopy = {
  en: {
    kicker: 'Andrew Lam · Experience. Intelligence. Evidence.',
    h1a: 'Operations intelligence.',
    h1b: 'Applied AI.',
    subtitle: 'Open to employment: 20+ years in logistics and supply chain, combined with Python, SQL, Power BI and applied AI. Seeking operations intelligence, supply-chain analytics, AI-enabled operations and cloud support roles.',
    professionalBrief: 'View professional brief',
    contact: 'Discuss a role',
    explore: 'Explore flagship work',
    gateway: 'Enter the intelligence gateway',
    film: 'Explore the journey',
    mYears: 'Years in operations',
    mJobs: 'Anonymised container jobs',
    mRevenue: 'Recorded revenue',
    mRepos: 'Public repositories',
    proofNote: 'Operating dataset coverage, not claimed savings or profit.',
    inspectEvidence: 'Inspect the evidence',
  },
  zh: {
    kicker: 'Andrew Lam · 经验。智能。证据。',
    h1a: '运营智能。',
    h1b: '应用 AI。',
    subtitle: '求职优先：拥有20余年物流与供应链经验，结合 Python、SQL、Power BI 与应用人工智能。寻求运营智能、供应链分析、AI 赋能运营及云支持职位。',
    professionalBrief: '查看职业简介（英文）',
    contact: '探讨职业机会',
    explore: '探索核心项目',
    gateway: '进入自主智能网关',
    film: '探索旅程',
    mYears: '年运营经验',
    mJobs: '匿名集装箱作业',
    mRevenue: '记录收入',
    mRepos: '公开仓库',
    proofNote: '运营数据集覆盖，并非声称的节省或利润。',
    inspectEvidence: '查看证据',
  },
};
export default function HomeV2() {
  const navigate = useNavigate();
  const { lang } = useOutletContext();
  const isZh = lang === 'zh';
  const hc = isZh ? heroCopy.zh : heroCopy.en;

  return (
    <>
      <section className="v2-impact-hero" aria-labelledby="home-title">
        <img className="v2-impact-hero-art" src="/cinematic-assets/portal.webp" alt="" width="1600" height="900" fetchPriority="high" />
        <div className="v2-wrap v2-impact-hero-copy">
          <p className="v2-kicker">{hc.kicker}</p>
          <h1 id="home-title">{hc.h1a}<br/>{hc.h1b}</h1>
          <p className="v2-impact-subtitle">{hc.subtitle}</p>
          <div className="v2-hero-actions">
            <Link className="v2-btn v2-impact-primary" to="/contact?source=authority-engine&intent=role">{hc.contact}</Link>
            <a className="v2-btn v2-impact-secondary" href="/professional-brief.html">{hc.professionalBrief}</a>
          </div>
          <p className="v2-impact-caption"><a className="v2-value-brief-link" href="#modular-technology">{isZh ? "模块化软件技术咨询" : "Modular software enquiries"}</a> · <a className="v2-value-brief-link" href="#builds">{hc.explore}</a> · <a className="v2-value-brief-link" href="#repositories">{isZh ? "全部项目与源码" : "All projects and source"}</a> · <a className="v2-value-brief-link" href="/zh-CN.html" lang="zh-CN" hrefLang="zh-CN">简体中文 · 人工智能合作</a></p>
        </div>
      </section>
      <section className="v2-impact-proof" aria-label="Experience and public operating evidence">
        <div className="v2-wrap v2-impact-metrics">
          <div><strong>20+</strong><span>{hc.mYears}</span></div>
          <div><strong>391</strong><span>{hc.mJobs}</span></div>
          <div><strong>S$75,720</strong><span>{hc.mRevenue}</span></div>
          <div><strong>10</strong><span>{hc.mRepos}</span></div>
        </div>
        <div className="v2-wrap v2-impact-proof-note"><p>{hc.proofNote}</p><Link to="/evidence?grade=real">{hc.inspectEvidence} →</Link></div>
      </section>
      <section className="v2-section" id="builds" aria-labelledby="home-building-title">
        <div className="v2-wrap">
          <h2 id="home-building-title">{isZh ? "智能。创新。运营。" : "Intelligence. Innovation. Operations."}</h2>
          <p className="v2-lede" style={{ marginTop: '16px' }}>
            {isZh ? "三个核心项目展示实际价值，其他研究与创意项目提供支持。" : "Three flagship demonstrations of practical value, with research and creative work supporting the wider portfolio."}
          </p>
          <div className="v2-flagship-grid" aria-label="Three flagship demonstrations">
            <article><p className="v2-kicker">{isZh ? "01 / 智能" : "01 / Intelligence"}</p><h3>ORQEVIA</h3><p>{isZh ? "受控 AI 与可追溯证据。" : "Governed AI and traceable evidence."}</p><p className="v2-note">{isZh ? "公开演示与合成证据验证；不开放私有执行。" : "Public walkthrough and synthetic verification; no private execution access."}</p><Link className="v2-link" to="/orqevia">{isZh ? "探索 ORQEVIA（英文）" : "Explore ORQEVIA"}</Link></article>
            <article><p className="v2-kicker">{isZh ? "02 / 创新" : "02 / Innovation"}</p><h3>VELYQUA</h3><p>{isZh ? "可解释的水族养护。" : "Explainable care for living water."}</p><p className="v2-note">{isZh ? "水族记录；实体传感与商业成效尚未验证。" : "Aquarium records; physical sensing and commercial outcomes remain unvalidated."}</p><Link className="v2-link" to="/velyqua">{isZh ? "探索 VELYQUA（英文）" : "Explore VELYQUA"}</Link></article>
            <article><p className="v2-kicker">{isZh ? "03 / 运营" : "03 / Operations"}</p><h3>Maxwell</h3><p>{isZh ? "真实集装箱运营记录。" : "Real container operations evidence."}</p><p className="v2-note">{isZh ? "记录收入与独立学习工具；不代表已验证的节省或利润。" : "Recorded revenue and separate learning toolkit; no verified savings or profit."}</p><Link className="v2-link" to="/maxwell-excel">{isZh ? "查看 Maxwell 运营案例（英文）" : "Inspect Maxwell operating case"}</Link></article>
          </div>
        </div>
      </section>
      <section className="v2-section v2-impact-audience" aria-labelledby="audience-title">
        <div className="v2-wrap">
          <p className="v2-kicker">{isZh ? "让经验发挥价值" : "Make experience useful"}</p>
          <h2 id="audience-title">{isZh ? "与我合作。" : "Work with me."}</h2>
          <div className="v2-impact-paths v2-value-paths">
            <article><p className="v2-kicker">{isZh ? "01 / 职业机会" : "01 / Careers"}</p><h3>{isZh ? "经验创造价值。" : "Hire experience."}</h3><p>{isZh ? "运营智能、数据分析、应用 AI 与云支持。" : "Operations intelligence, analytics, applied AI and cloud support."}</p><a className="v2-link" href="/professional-brief.html">{isZh ? "查看职业简介（英文）→" : "Read the career brief →"}</a><Link className="v2-link" to="/contact?source=authority-engine&amp;intent=role">{isZh ? "探讨职业机会 →" : "Discuss a role →"}</Link></article>
            <article id="modular-technology"><p className="v2-kicker">{isZh ? "02 / 模块化软件技术" : "02 / Modular software technology"}</p><h3>{isZh ? "探讨技术授权与集成。" : "Explore modular software."}</h3><p>{isZh ? "欢迎探讨受控评估、集成与潜在授权；须确认权利、技术成熟度及条款。现阶段不提供无限制下载或生产服务承诺。" : "Discuss governed AI, analytics and reusable software modules through scoped evaluations, integration or potential licensing. Rights, readiness and agreed terms govern any distribution; no unrestricted licence or production commitment is implied."}</p><Link className="v2-link" to="/contact?source=authority-engine&intent=technology">{isZh ? "咨询软件技术 →" : "Discuss modular technology →"}</Link><a className="v2-link" href="#repositories">{isZh ? "查看项目源码 →" : "Inspect projects and source →"}</a></article>
            <article><p className="v2-kicker">{isZh ? "03 / 运营" : "03 / Operations"}</p><h3>{isZh ? "发现运营瓶颈。" : "Find the bottleneck."}</h3><p>{isZh ? "从真实运营记录与实际决策出发。" : "Start with real operating evidence and a practical decision."}</p><Link className="v2-link" to="/evidence?grade=real">{isZh ? "查看运营证据（英文）→" : "Inspect operating evidence →"}</Link><Link className="v2-link" to="/contact?source=authority-engine&amp;intent=collaboration">{isZh ? "探讨实际挑战 →" : "Discuss a challenge →"}</Link></article>
            <article><p className="v2-kicker">{isZh ? "04 / 产品探索" : "04 / Product discovery"}</p><h3>{isZh ? "探索水族养护。" : "Explore living water."}</h3><p>{isZh ? "体验 VELYQUA 并探讨潜在监测试点。" : "Try VELYQUA and discuss potential monitoring pilots."}</p><Link className="v2-link" to="/velyqua">{isZh ? "探索 VELYQUA（英文）→" : "Explore VELYQUA →"}</Link><Link className="v2-link" to="/contact?source=velyqua">{isZh ? "探讨潜在试点 →" : "Discuss a potential pilot →"}</Link></article>
            <article><p className="v2-kicker">{isZh ? "05 / 商业服务" : "05 / Commercial services"}</p><h3>{isZh ? "集装箱装卸服务。" : "Move cargo."}</h3><p>{isZh ? "新加坡 20 英尺和 40 英尺集装箱装卸服务，按作业范围报价。" : "Job-scoped 20ft and 40ft container stuffing and unstuffing in Singapore."}</p><Link className="v2-link" to="/contact?source=maxwell-excel">{isZh ? "咨询服务报价 →" : "Request a service quotation →"}</Link><Link className="v2-link" to="/maxwell-excel">{isZh ? "查看 Maxwell 服务（英文）→" : "View Maxwell services →"}</Link></article>
          </div>
          <div className="v2-value-trust"><a className="v2-link" href={isZh ? '/gateway-zh.html' : '/gateway.html'}>{hc.gateway}</a><Link className="v2-link" to="/cinematic">{isZh ? "观看纪录片预览（英文）" : "Watch Beyond Boundaries · 87 seconds"}</Link><a className="v2-link" href="/verification-centre.html">{isZh ? '查看公开验证' : 'Inspect public verification'}</a><a className="v2-link" href="https://gitee.com/AndrewLamSingapore">Gitee · Chinese source distribution</a><a className="v2-link" href="https://atomgit.com/AndrewLamSingapore">AtomGit · Chinese source distribution</a></div><details className="v2-compact-more"><summary>{isZh ? "更多技术证据与源码（部分英文）" : "More: technical evidence and source"}</summary><div className="v2-value-trust"><a className="v2-link" href="/public-browser-evidence.html">Public browser audit</a><a className="v2-link" href="/ecosystem-architecture.html">Ecosystem architecture</a><a className="v2-link" href="/trust-fabric.html">Original fixed-vector lab</a><a className="v2-link" href="https://github.com/AndrewLamSingapore/AndrewLamSingapore/blob/main/presentations/ORQEVIA_Verifiable_Agentic_Intelligence.pptx">Original 10-slide PowerPoint</a><Link className="v2-link" to="/about#credentials">Verify credentials</Link><Link className="v2-link" to="/about#trust">Public Trust Centre</Link><a className="v2-link" href="/operations-evidence-method.html">Evidence methods</a><Link className="v2-link" to="/about#repositories">Inspect all repositories</Link></div></details>
        </div>
      </section>
      {isZh && <p className="v2-wrap v2-note" lang="zh-CN">以下详细工程证据和项目说明主要为英文。<a className="v2-link" href="/zh-CN.html">查看完整中文简介</a>。</p>}
      <section lang="en" className="v2-section v2-tint" aria-labelledby="public-evidence-title"><div className="v2-wrap"><p className="v2-kicker">Dated public engineering evidence · 5 December 2026</p><h2 id="public-evidence-title">Inspect the work. Challenge the claims.</h2><div className="v2-flagship-grid"><article><h3>70/70</h3><p>Five synthetic receipt demonstrations passed their original independent implementation tests.</p><a className="v2-link" href="/verification-centre.html">Verify the actual receipts</a></article><article><h3>108/108</h3><p>27 destinations rendered; 16/16 selected synthetic interactions passed. Automated product accessibility: 60/64; overall accessibility gate not passed.</p><p className="v2-note">Earlier production receipt: 76/76 at revision fce8cba, 4 December 2026.</p><a className="v2-link" href="/public-browser-evidence.html">Inspect the dated audit</a></article><article><h3>10 repositories</h3><p>Public repository baselines reviewed; 23 recorded main-branch workflows passed.</p><a className="v2-link" href="/verification-centre.html#repository-evidence">Inspect every repository and workflow</a></article></div><p className="v2-note">Synthetic evidence is not a commercial outcome or proof of live ORQEVIA execution. Production signing is parked. These are dated observations, not continuous health guarantees.</p></div></section>
      <section className="v2-section" aria-label="Wider portfolio">
        <div className="v2-wrap">
          <figure style={{maxWidth:'900px',margin:'28px auto 36px'}}><img src="/ecosystem/public-positioning.svg" alt="Andrew Lam leads the public professional identity. Authority Engine presents ORQEVIA, VELYQUA and Maxwell as flagships, with independent supporting work." width="900" height="420" loading="lazy" style={{display:'block',width:'100%',height:'auto',borderRadius:'12px'}}/><figcaption className="v2-note" style={{marginTop:'12px'}}>Human-directed. AI-powered. Evidence-driven. Public positioning, not runtime control. <a className="v2-link" href="/ecosystem-architecture.html">Explore all three architecture views</a> · <a className="v2-link" href="https://github.com/AndrewLamSingapore/AndrewLamSingapore/blob/main/presentations/Andrew_Lam_Unified_Ecosystem_Strategy.pptx">Executive PowerPoint</a></figcaption></figure><h3 className="v2-portfolio-subheading">Explore the wider portfolio</h3>
          <div className="v2-project-grid v2-impact-projects">
            {buildItems.map((item) => (
              <article className={`v2-project-card v2-project-${item.id}`} key={item.id}>
                <div className="v2-impact-project-art" data-project={item.id}><img src={projectArt[item.id]} alt="" loading="lazy" decoding="async" /></div><div className="v2-project-heading"><p className="v2-kicker">{item.category}</p></div>
                <h3><Link to={item.path}>{item.name} </Link></h3>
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

      <section className="v2-band v2-section" aria-labelledby="home-evidence-title">
        <div className="v2-wrap v2-band-grid">
          <div>
            <h2 id="home-evidence-title">{homeEvidence.h2}</h2>
            <p className="v2-lede">Real records, synthetic demonstrations and concepts — clearly separated.</p>
          </div>
          <div>
            <ul className="v2-figures">
              {homeEvidence.figures.map((figure) => (
                <li key={figure}>{figure}</li>
              ))}
            </ul>
            <p className="v2-note" style={{ marginTop: '20px' }}>
              {homeEvidence.sentence}
            </p>
            <p style={{ marginTop: '18px' }}>
              <Link className="v2-link" to="/evidence?grade=real">
                {homeEvidence.link}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="v2-section v2-impact-profile" aria-labelledby="home-profile-title"><div className="v2-wrap v2-impact-profile-grid"><div><p className="v2-kicker">The person behind the work</p><h2 id="home-profile-title">{home.h1}</h2><p className="v2-lede">Supply chain experience meets Python, SQL, Power BI and Excel.</p><p className="v2-note">Singapore-based career focus: operations intelligence, analytics and cloud support.</p><p className="v2-note">{home.credential} · <Link className="v2-link" to="/about#credentials">View credentials</Link></p><button className="v2-hero-conversation" type="button" onClick={() => scrollToTalk(navigate)}>Discuss an opportunity</button></div><div className="v2-evidence-display"><div className="v2-display-heading"><span>Operations · Analytics · Applied AI</span></div><ContainerYard /></div></div></section>
      <details className="v2-wrap v2-compact-more"><summary>Product and career development</summary><VelyquaFeature /><ProfessionalDirection id="home-direction-title" /></details>

      <section className="v2-section v2-tint" aria-labelledby="home-framework-title">
        <div className="v2-wrap">
          <p className="v2-kicker">How I approach a problem</p>
          <h2 id="home-framework-title">Practical decision frameworks.</h2>
          <p className="v2-lede" style={{ marginTop: '20px' }}>Find the constraint. Test the assumption.</p>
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

      <VerifiableIntelligence />
      <RepositoryDirectory />
      <TalkSection />
    </>
  );
}
