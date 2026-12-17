import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import TalkSection from '../components/TalkSection';
import AboutFieldGallery from '../components/AboutFieldGallery';
import ProfessionalDirection from '../components/ProfessionalDirection';
import RepositoryDirectory from '../components/RepositoryDirectory';
import PublicTrustCentre from '../components/PublicTrustCentre';
import VerifiableIntelligence from '../components/VerifiableIntelligence';
import { about, credentials } from '../data/content';

const aboutCopy = {
  en: {
    kicker: 'Andrew Lam · Experience. Intelligence. Evidence.',
    credential: 'BCG RISE · Capstone Top 2 · Applied AI and Data Analytics',
    viewBrief: 'View professional brief',
    discussRole: 'Discuss a role',
    inspectWork: 'Inspect my work',
    proofKicker: 'Real operating evidence',
    proofH2: 'Evidence, not just claims.',
    mJobs: 'Anonymised container jobs',
    mPeriods: 'Reporting periods',
    mRevenue: 'Recorded revenue',
    proofNote: 'Dataset coverage, not claimed savings, profit or production impact.',
    proofLink: 'Inspect the operating evidence ↗',
  },
  zh: {
    kicker: 'Andrew Lam · 经验。智能。证据。',
    credential: 'BCG RISE · Capstone 前 2 · 应用 AI 与数据分析',
    viewBrief: '查看专业简报',
    discussRole: '讨论职位',
    inspectWork: '查看我的工作',
    proofKicker: '真实运营证据',
    proofH2: '证据，而非只是声明。',
    mJobs: '匿名集装箱作业',
    mPeriods: '报告期',
    mRevenue: '记录收入',
    proofNote: '数据集覆盖，并非声称的节省、利润或生产影响。',
    proofLink: '查看运营证据 ↗',
  },
};
export default function AboutV2() {
  const { lang } = useOutletContext();
  const isZh = lang === 'zh';
  const ac = isZh ? aboutCopy.zh : aboutCopy.en;
  return (
    <>
      <section className="v2-section v2-impact-editorial" aria-labelledby="about-title">
        <div className="v2-wrap v2-about-intro v2-about-refresh">
          <div>
            <p className="v2-kicker">{ac.kicker}</p>
            <h1 id="about-title">{about.h1}</h1>
            <p className="v2-lede" style={{ marginTop: '24px', maxWidth: '62ch' }}>
              {about.lede}
            </p>
            <p className="v2-about-credential">{ac.credential}</p>
            <div className="v2-about-actions"><a className="v2-btn v2-btn-accent" href="/professional-brief.html">{ac.viewBrief}</a><Link className="v2-btn v2-btn-ghost" to="/contact?intent=role&amp;source=authority-engine">{ac.discussRole}</Link></div>
          </div>
          <figure className="v2-about-portrait">
            <img src="/andrew-lam-profile.png?v=75644966" alt="Andrew Lam’s GitHub profile mark: a black angular A on white" width="460" height="460" />
            <figcaption>Personal brand mark · Singapore professional base</figcaption>
          </figure>
        </div>
      </section>

      <section className="v2-band v2-about-proof" aria-labelledby="about-proof-title">
        <div className="v2-wrap">
          <p className="v2-kicker">{ac.proofKicker}</p>
          <h2 id="about-proof-title">{ac.proofH2}</h2>
          <dl className="v2-about-metrics">
            <div><dt>391</dt><dd>{ac.mJobs}</dd></div>
            <div><dt>7</dt><dd>{ac.mPeriods}</dd></div>
            <div><dt>S$75,720</dt><dd>{ac.mRevenue}</dd></div>
          </dl>
          <p className="v2-note">{ac.proofNote}</p>
          <Link className="v2-link" to="/evidence?grade=real">{ac.proofLink}</Link>
        </div>
      </section>
      <section className="v2-band v2-section" aria-labelledby="about-band-title">
        <div className="v2-wrap v2-band-grid">
          <div>
            <h2 id="about-band-title">{about.bandH2}</h2>
            <p className="v2-lede">{about.bandLede}</p>
          </div>
          <div>
            {about.bandText.map((paragraph) => (
              <p className="v2-prose" key={paragraph} style={{ marginBottom: '18px' }}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="v2-section" id="credentials" aria-labelledby="credentials-title">
        <div className="v2-wrap">
          <p className="v2-kicker">Learning put into practice</p>
          <h2 id="credentials-title">Credentials you can verify.</h2>
          <p className="v2-lede" style={{ marginTop: '20px' }}>
            Completed training and awards, backed by issuer-linked certificates and badges. Cloud Support & DevOps remains in progress.
          </p>
          <dl className="v2-defs" style={{ marginTop: '28px' }}>
            {credentials.map((credential) => (
              <div key={credential.href}>
                <dt>{credential.name}</dt>
                <dd>
                  <p className="v2-prose">{credential.issuer} · {credential.date}</p>
                  <a className="v2-link" href={credential.href} target="_blank" rel="noreferrer">
                    Verify on {credential.platform} ↗
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <p className="v2-note" style={{ marginTop: '28px' }}>
            In progress: Cloud Support &amp; DevOps through Generation Singapore in partnership with Temasek Polytechnic, covering Linux, Python, Microsoft Azure and automation. <a className="v2-link" href="https://github.com/AndrewLamSingapore/sky-tablet/blob/main/docs/CLOUD-ENGINEERING-LAB.md">Inspect the applied cloud learning lab</a>.
          </p>
        </div>
      </section>

      <section className="v2-section" aria-labelledby="about-transparency-title">
        <div className="v2-wrap">
          <p className="v2-kicker">Study, work and public evidence</p>
          <h2 id="about-transparency-title">How learning becomes useful work.</h2>
          <p className="v2-lede">Operations experience, applied AI study and ongoing cloud training guide my AI-assisted projects.</p>
          <h3 id="coursework-part-b">Mini Project B — submitted 3 December 2026</h3>
          <p className="v2-prose">Flask and SQLite coursework: authentication, preserved Part A data and a new authenticated comment. Regression and Docker persistence checks passed. Grading, live logout verification and SQLite acceptance remain separate.</p>
          <p><a className="v2-link" href="https://lamportfolio.pythonanywhere.com/">Visit the coursework</a> · <a className="v2-link" href="https://github.com/AndrewLamSingapore/lam-flask-portfolio/pull/7">Inspect merged source</a> · <a className="v2-link" href="https://github.com/AndrewLamSingapore/lam-flask-portfolio/actions/runs/47010960505">Inspect CI</a></p>
          <p className="v2-prose">Genesis: Python, SQLite, graphs, numerical modelling, Docker and Bicep. The V1–V7 education release is published; the separate Cosmic Address Laboratory has merged source and four passing main-branch workflows. Its website publication, Azure deployment and independent scientific validation remain separate.</p>
          <p className="v2-note">Inspect the owning code, assumptions, tests and limitations before drawing conclusions. Source, deployment, physical validation and commercial outcomes are separate.</p>
          <a className="v2-link" href="https://github.com/AndrewLamSingapore/sky-tablet/pull/45">Inspect merged Genesis V1–V7 source</a> · <a className="v2-link" href="https://github.com/AndrewLamSingapore/sky-tablet/pull/49">Inspect Cosmic Address Laboratory</a> · <Link className="v2-link" to="/cinematic">Follow the work-and-study journey</Link>
        </div>
      </section>
      <AboutFieldGallery />
      <ProfessionalDirection id="about-direction-title" />

      <section className="v2-section-tight" aria-labelledby="about-pillars-title">
        <div className="v2-wrap">
          <h2 id="about-pillars-title" className="v2-label">
            Think, prove, build
          </h2>
          <dl className="v2-defs" style={{ marginTop: '24px' }}>
            {about.pillars.map((pillar) => (
              <div key={pillar.word}>
                <dt>{pillar.word}</dt>
                <dd>
                  <p className="v2-prose">{pillar.text}</p>
                  {pillar.external ? (
                    <a className="v2-link" href={pillar.href} target="_blank" rel="noreferrer">
                      {pillar.linkLabel}
                    </a>
                  ) : (
                    <Link className="v2-link" to={pillar.href}>
                      {pillar.linkLabel}
                    </Link>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="v2-section" aria-labelledby="about-open-title">
        <div className="v2-wrap">
          <h2 id="about-open-title">{about.openH2}</h2>
          <p className="v2-lede" style={{ marginTop: '16px' }}>
            {about.openLede}
          </p>
          <ul className="v2-figures v2-figures-light" style={{ marginTop: '28px', maxWidth: '46ch' }}>
            {about.openList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="v2-section ae-about-reference" aria-labelledby="about-reference-title">
        <div className="v2-wrap">
          <h2 id="about-reference-title">{isZh ? "进一步了解与查验" : "Explore the work and evidence"}</h2>
          <p className="v2-prose">{isZh ? "所有资料均可直接查阅。" : "Choose the original evidence or explore the work in more detail."}</p>
          <ul className="ae-about-reference-list">
            <li><Link to="/evidence?grade=real">{ac.inspectWork}</Link></li>
            <li><a href="#credentials">{isZh ? "查验资质" : "Verify credentials"}</a></li>
            <li><a href="/ecosystem-architecture.html">{isZh ? "生态架构" : "My ecosystem architecture"}</a></li>
            <li><a href="/verification-centre.html">{isZh ? "公开验证" : "Inspect public verification"}</a></li>
            <li><a href="/public-browser-evidence.html">{isZh ? "浏览器审计证据" : "Browser audit evidence"}</a></li>
            <li><Link to="/cinematic">{isZh ? "探索发展历程" : "Explore the journey"}</Link></li>
            <li><Link to="/about#verifiable-intelligence">{isZh ? "可验证的智能体智能" : "Verifiable agentic intelligence"}</Link></li>
            <li><a href="https://github.com/AndrewLamSingapore/AndrewLamSingapore/blob/main/presentations/Andrew_Lam_Unified_Ecosystem_Strategy.pptx">{isZh ? "生态战略演示文稿" : "Executive ecosystem presentation"}</a></li>
            <li><a href="/trust-fabric.html">{isZh ? "原始固定向量验证实验" : "Original fixed-vector lab"}</a></li>
            <li><a href="https://github.com/AndrewLamSingapore/AndrewLamSingapore/blob/main/presentations/ORQEVIA_Verifiable_Agentic_Intelligence.pptx">{isZh ? "ORQEVIA 原始十页演示文稿" : "Original 10-slide PowerPoint"}</a></li>
            <li><a href="#trust">{isZh ? "公开信任中心" : "Public Trust Centre"}</a></li>
            <li><a href="/operations-evidence-method.html">{isZh ? "证据方法" : "Evidence methods"}</a></li>
            <li><a href="#repositories">{isZh ? "全部仓库" : "All repository profiles"}</a></li>
            <li><a href="https://github.com/AndrewLamSingapore/orqevia/blob/main/docs/audits/2026-12-10/CLI-MCP-QUALIFICATION.md">{isZh ? "MCP 与 CLI 验证证据" : "MCP and CLI qualification evidence"}</a></li>
          </ul>
        </div>
      </section>
      <VerifiableIntelligence personal />
      <PublicTrustCentre />
      <RepositoryDirectory />
      <TalkSection />
    </>
  );
}
