import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import RepositoryDirectory from '../components/RepositoryDirectory';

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
          <p className="v2-lede">{isZh ? "我的志向不止于人工智能技术本身，更在于让智能成为推动人类进步的力量。" : "My ambition extends beyond artificial intelligence as a technology, towards intelligence as a force for human progress."}</p>
          <figure className="ae-home-illustration">
            <svg viewBox="0 0 720 216" width="100%" role="img" aria-labelledby="ae-art-title" aria-describedby="ae-art-desc">
              <title id="ae-art-title">{isZh ? '从运营到证据' : 'From operations to evidence'}</title>
              <desc id="ae-art-desc">{isZh ? '集装箱、放大镜与记录构成的概念插图，不展示实测数据或系统集成。' : 'An editorial illustration of containers, inspection and records. It shows neither measured data nor system integration.'}</desc>
              <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                <path d="M20 174H700M20 180H700" opacity=".35"/>
                {[0,1,2].map(i=><g key={i} transform={'translate('+ (24+i*52) +' '+(112-i*28)+')'}><path d="M0 0L48 -24L108 6L60 30Z M0 0V40L60 70L108 46V6 M60 30V70"/>{[12,24,36,48].map(x=><path key={x} d={'M'+x+' '+(x/2)+'v40'} opacity=".55"/>)}</g>)}
                <circle cx="345" cy="85" r="51" strokeWidth="3"/>
                <path d="M381 121L425 165" strokeWidth="8" strokeLinecap="round"/>
                <path d="M320 66H369M320 85H369M320 104H353"/>
                <path d="M525 34H642L680 72V166H525Z M642 34V72H680 M545 90H660M545 109H660M545 128H618"/>
                <path d="M545 147H618" strokeWidth="3"/>
                <path d="M222 92h22m-7-7 7 7-7 7M477 92h25m-7-7 7 7-7 7" opacity=".65"/>
              </g>
              <g fill="currentColor" fontSize="16" fontWeight="600" textAnchor="middle"><text x="115" y="205">{isZh ? '运营' : 'Operations'}</text><text x="355" y="205">{isZh ? '分析' : 'Analysis'}</text><text x="602" y="205">{isZh ? '证据' : 'Evidence'}</text></g>
            </svg>
            <figcaption className="v2-note">{isZh ? '从运营到分析与证据。概念插图，不含实测数据。' : 'From operations to analysis and evidence. Concept illustration; no measured data.'}</figcaption>
          </figure>
          <div className="v2-hero-actions">
            <a className="v2-btn v2-btn-accent v2-impact-secondary" href="#builds">{hc.explore}</a>
            <a className="v2-value-brief-link" href="#latest-engineering">{isZh ? "最新工程进展 · 12月20日" : "Latest engineering results · 20 December"}</a>
            <a className="v2-btn v2-impact-primary" href={isZh ? "/capstone?lang=zh-CN" : "/capstone"}>{isZh ? "查看结业项目" : "Explore my capstone"}</a>
            <a className="v2-value-brief-link" href="/professional-brief.html">{hc.professionalBrief}</a>
            <a className="v2-value-brief-link" href={isZh ? "/orqevia-publication-20261219.html#zh" : "/orqevia-publication-20261219.html"}>{isZh ? "ORQEVIA 最新发布（12月19日）" : "ORQEVIA latest publication · 19 December"}</a>
            <a className="v2-value-brief-link" href={isZh ? "/orqevia?lang=zh-CN#greater-vision" : "/orqevia#greater-vision"}>{isZh ? "ORQEVIA 愿景" : "ORQEVIA vision"}</a>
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
      <section id="latest-engineering" className="v2-section ae-home-evidence" aria-labelledby="latest-engineering-title">
        <div className="v2-wrap">
          <p className="v2-kicker"><time dateTime="2026-12-20">{isZh ? "2026年12月20日" : "20 December 2026"}</time></p>
          <h2 id="latest-engineering-title">{isZh ? "最新工程进展" : "Latest engineering results"}</h2>
          <h3>{isZh ? "ORQEVIA · 双架构运行与恢复验证" : "ORQEVIA · runtime and recovery on two architectures"}</h3>
          <p className="ae-home-readable">{isZh ? "在隔离的托管容器中，AMD64 和 ARM64 各通过50项确定性任务测试，无外部模型调用。两种架构均通过重启恢复、独立数据卷恢复及损坏备份拒绝测试。" : "Isolated hosted containers passed 50 deterministic task cases each on AMD64 and ARM64, with no external model calls. Both recovered after restart and restoration to a separate volume, and rejected corrupted backups."}</p>
          <p className="v2-note">{isZh ? "测试版本 87f442db；不代表实际 ABEX 设备性能或独立生产认证。" : "Tested runtime 87f442db. These results do not certify physical ABEX hardware or production operation."}</p>
          <a className="v2-link" href="https://github.com/AndrewLamSingapore/orqevia/actions/runs/50587055092">{isZh ? "查看运行测试记录" : "Inspect runtime test records"}</a>
          <h3>{isZh ? "Authority Engine · 公开网页验证" : "Authority Engine · public browser verification"}</h3>
          <p className="ae-home-readable">{isZh ? "生产版本 66428cf0 通过184项公开浏览器检查，包括中英文页面、移动端模拟及编辑内容可见性检查。" : "Production revision 66428cf0 passed 184 of 184 public browser checks, including bilingual pages, mobile emulation and editorial visibility checks."}</p>
          <p className="v2-note">{isZh ? "尚未完成真实手机及中国大陆运营商网络验证。" : "Physical phones and mainland carrier networks remain unverified."}</p>
          <a className="v2-link" href="https://github.com/AndrewLamSingapore/authority-engine/actions/runs/50588526957">{isZh ? "查看生产审计" : "Inspect production audit"}</a>
        </div>
      </section>
      <section id="capstone" className="v2-section ae-capstone-teaser" aria-labelledby="home-capstone-title">
        <div className="v2-wrap"><h2 id="home-capstone-title">SilverCare SG</h2><p className="ae-home-readable">{isZh ? "团队结业项目：改善长者使用网页应用的体验。" : "Team capstone: improving the web experience for older adults."}</p><Link className="v2-link" to={isZh ? "/capstone?lang=zh-CN" : "/capstone"}>{isZh ? "查看结业项目" : "View the capstone"}</Link></div>
      </section>
      <section className="v2-section v2-ecosystem ae-home-ecosystem" id="builds" aria-labelledby="home-building-title">
        <div className="v2-wrap">
          <h2 id="home-building-title">{isZh ? "生态系统" : "Ecosystem"}</h2>
          <p className="v2-prose">{isZh ? "产品通过独立验证后才会在此展示。目前暂无。" : "Products appear here after independent verification. None are listed yet."}</p>
          <a className="v2-link" href={isZh ? "/ecosystem-architecture.html#chinese" : "/ecosystem-architecture.html"}>{isZh ? "查看生态系统" : "Explore the ecosystem"}</a>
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
