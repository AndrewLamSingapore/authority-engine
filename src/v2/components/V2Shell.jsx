import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { applyShell, applyTheme, preferredTheme } from '../theme';
import { products, profile } from '../data/content';
import AuthorityMotion from '../../components/AuthorityMotion';
import SoundControl from '../../components/SoundControl';
import EcosystemLinks from '../../components/EcosystemLinks';

const LANG_KEY = 'ae-lang';

const navItems = [
  { en: 'Home', zh: '首页', to: '/' },
  { en: 'Film', zh: '影片', to: '/cinematic' },
  { en: 'Evidence', zh: '证据', to: '/evidence' },
  { en: 'About', zh: '关于', to: '/about' },
];

const shellCopy = {
  en: {
    projects: 'Projects',
    publicAudit: 'Public audit',
    contactAndrew: 'Contact Andrew',
    letsTalk: "Let's talk",
    skip: 'Skip to main content',
    loading: 'Loading page…',
    brandDetail: 'Experience · Intelligence · Exploration',
    footerKicker: 'Start a useful conversation',
    footerH2: 'What would you like to make possible?',
    connect: 'Connect with Andrew',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    contact: 'Contact',
    decisionFrameworks: 'Decision frameworks',
    insights: 'Insights',
    allRepoProfiles: 'All repository profiles',
    publicBrowserAudit: 'Public browser audit',
    productsExperiments: 'Products and experiments',
    more: 'More',
    insightsCaseStudies: 'Insights and case studies',
    footerNote: 'Operating records, demonstrations and prototypes are labelled at their actual stage. Anonymised evidence stays anonymised.',
    copyright: 'Operations Intelligence and Applied AI.',
    menuOpen: 'Open navigation',
    menuClose: 'Close navigation',
  },
  zh: {
    projects: '项目',
    publicAudit: '公开审计',
    contactAndrew: '联系 Andrew',
    letsTalk: '与我联系',
    skip: '跳至主要内容',
    loading: '正在加载页面…',
    brandDetail: '经验 · 智能 · 探索',
    footerKicker: '开启一次有用的对话',
    footerH2: '你想让什么成为可能？',
    connect: '与 Andrew 联系',
    linkedin: '领英',
    github: 'GitHub',
    contact: '联系方式',
    decisionFrameworks: '决策框架',
    insights: '洞察',
    allRepoProfiles: '全部仓库简介',
    publicBrowserAudit: '公开浏览器审计',
    productsExperiments: '产品与实验',
    more: '更多',
    insightsCaseStudies: '洞察与案例研究',
    footerNote: '运营记录、演示与原型均标注其实际阶段。匿名证据保持匿名。',
    copyright: '运营智能与应用 AI。',
    menuOpen: '打开导航',
    menuClose: '关闭导航',
  },
};

function explicitLanguage(search) {
  const value = new URLSearchParams(search).get('lang');
  return value === 'zh-CN' ? 'zh' : value === 'en' ? 'en' : null;
}

function readLang() {
  const explicit = explicitLanguage(window.location.search);
  if (explicit) return explicit;
  try {
    return window.localStorage.getItem(LANG_KEY) === 'zh' ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

function ContainerEndMark() {
  return (
    <svg className="v2-endmark" width="30" height="30" viewBox="0 0 30 30" role="img" aria-label="Container end mark">
      <rect x="2.5" y="5.5" width="25" height="19" rx="3" fill="none" stroke="var(--bk-real)" strokeWidth="2" />
      <path d="M10 7.5v15M15 7.5v15M20 7.5v15" stroke="var(--bk-concept)" strokeWidth="1.5" />
    </svg>
  );
}

function ThemeToggle({ theme, onToggle }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      className="v2-theme-toggle"
      onClick={onToggle}
      aria-label={`Switch to ${nextTheme} theme`}
    >
      {theme === 'dark' ? (
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="9" cy="9" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 1v2.2M9 14.8V17M1 9h2.2M14.8 9H17M3.4 3.4l1.6 1.6M13 13l1.6 1.6M14.6 3.4L13 5M5 13l-1.6 1.6" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <path d="M14.6 11.4A6 6 0 0 1 6.6 3.4a6.2 6.2 0 1 0 8 8Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )}
    </button>
  );
}

function LangToggle({ lang, onToggle, monochrome = false }) {
  const target = lang === 'en' ? 'zh' : 'en';
  return (
    <button
      type="button"
      className="v2-lang-toggle"
      style={{ border: monochrome ? '1px solid #555' : '1px solid var(--bk-line)', background: 'transparent', color: monochrome ? '#fff' : 'var(--bk-ink)', font: 'inherit', minHeight: 44, paddingInline: 12, borderRadius: 999, cursor: 'pointer' }}
      onClick={onToggle}
      aria-pressed={lang === 'zh'}
      aria-label={target === 'zh' ? 'Switch to Simplified Chinese' : 'Switch to English'}
      lang={target === 'zh' ? 'zh-CN' : 'en'}
    >
      {target === 'zh' ? '中文' : 'EN'}
    </button>
  );
}

function V2Header({ theme, onToggle, legacy, lang, toggleLang, copy }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef(null);
  const isCurrent = (to) => (to === '/' ? location.pathname === '/' : location.pathname === to || location.pathname.startsWith(`${to}/`));
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="v2-header">
      <div className="v2-wrap v2-header-inner">
        <Link className="v2-brand" to="/" onClick={closeMenu}>
          <ContainerEndMark />
          <span><span className="v2-brand-name">Andrew Lam</span><span className="v2-brand-detail">{copy.brandDetail}</span></span>
        </Link>
        <nav id="site-navigation" className="v2-nav" aria-label={lang === 'zh' ? '主导航' : 'Primary'} data-open={menuOpen} onKeyDown={(event) => {
          if (event.key === 'Escape' && menuOpen) {
            event.preventDefault();
            closeMenu();
            menuToggle.current?.focus();
          }
        }}>
          <ul>
            {navItems.map(({ en, zh, to }) => (
              <li key={to}>
                <Link to={to} className={to === '/cinematic' ? 'v2-nav-cinematic' : undefined} onClick={closeMenu} aria-current={isCurrent(to) ? 'page' : undefined}>
                  {lang === 'zh' ? zh : en}
                </Link>
              </li>
            ))}
            <li><a href={lang === "zh" ? "/?lang=zh-CN#builds" : "/#builds"} onClick={closeMenu}>{lang === "zh" ? "生态" : "Ecosystem"}</a></li>
            <li>
              <details className="v2-project-menu" onKeyDown={(event) => {
                if (event.key === 'Escape' && event.currentTarget.open) {
                  event.preventDefault();
                  event.stopPropagation();
                  event.currentTarget.open = false;
                  event.currentTarget.querySelector('summary')?.focus();
                }
              }}>
                <summary>{copy.projects} <span aria-hidden="true">⌄</span></summary>
                <div className="v2-project-menu-panel">
                  {products.map(({ name, to }) => <Link key={to} to={to} onClick={(event) => { event.currentTarget.closest('details').removeAttribute('open'); closeMenu(); }}>{name}</Link>)}
                </div>
              </details>
            </li>
            <li><a href="/public-browser-evidence.html" onClick={closeMenu}>{copy.publicAudit}</a></li>
            <li className="v2-mobile-contact"><Link to="/contact" onClick={closeMenu}>{copy.contactAndrew}</Link></li>
          </ul>
        </nav>
        <div className="v2-header-actions">
          {legacy ? <SoundControl /> : <ThemeToggle theme={theme} onToggle={onToggle} />}
          <LangToggle lang={lang} onToggle={toggleLang} />
          <Link to="/contact" className="v2-btn v2-btn-accent" onClick={closeMenu}>
            {copy.letsTalk}
          </Link>
          <button ref={menuToggle} type="button" className="v2-menu-toggle" aria-expanded={menuOpen} aria-controls="site-navigation" aria-label={menuOpen ? copy.menuClose : copy.menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d={menuOpen ? 'M5 5l10 10M15 5 5 15' : 'M3 5h14M3 10h14M3 15h14'} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}

function OrqeviaProductHeader({lang, toggleLang}) {
  const zh = lang === 'zh';
  const contact = '/contact?source=orqevia&intent=collaboration' + (zh ? '&lang=zh-CN' : '');
  return (
    <header className="v2-header" style={{background:'#000', color:'#fff', borderBottom:'1px solid #303030'}}>
      <div className="v2-wrap" style={{display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:'0.5rem 1.5rem', paddingBlock:'0.75rem'}}>
        <Link to={zh ? "/orqevia?lang=zh-CN" : "/orqevia"} className="oq-product-wordmark" aria-label={zh ? "ORQEVIA 首页" : "ORQEVIA home"} style={{color:'#fff', fontSize:'1.15rem', fontWeight:600, letterSpacing:'.18em', lineHeight:1.4, textDecoration:'none', display:'inline-flex', alignItems:'center', minHeight:44}}>ORQEVIA</Link>
        <nav aria-label={zh ? "ORQEVIA 产品导航" : "ORQEVIA product navigation"} style={{display:'flex', flexWrap:'wrap', alignItems:'center', gap:'0.25rem 1rem', maxWidth:'100%'}}>
          {zh ? <a href="/zh-CN.html" style={{color:"#fff", minHeight:44, display:"inline-flex", alignItems:"center"}}>作品集首页</a> : <Link to="/" style={{color:"#fff", minHeight:44, display:"inline-flex", alignItems:"center"}}>Portfolio home</Link>}
          <a href={zh ? "/?lang=zh-CN#builds" : "/#builds"} style={{color:"#fff", minHeight:44, display:"inline-flex", alignItems:"center"}}>{zh ? "生态" : "Ecosystem"}</a>
          <a href="#creation-engine" style={{color:'#fff', minHeight:44, display:'inline-flex', alignItems:'center'}}>{zh ? '创建' : 'Create'}</a>
          <a href="#project-planning" style={{color:'#fff', minHeight:44, display:'inline-flex', alignItems:'center'}}>{zh ? '规划' : 'Plan'}</a>
          <a href="#try-orqevia" style={{color:'#fff', minHeight:44, display:'inline-flex', alignItems:'center'}}>{zh ? '证据' : 'Evidence'}</a>
          <Link to={contact} style={{color:'#fff', minHeight:44, display:'inline-flex', alignItems:'center'}}>{zh ? '联系' : 'Contact'}</Link>
          <LangToggle lang={lang} onToggle={toggleLang} monochrome />
        </nav>
      </div>
    </header>
  );
}

function V2Footer({ lang, copy }) {
  const { pathname } = useLocation();
  return (
    <footer className="v2-footer">
      <div className="v2-wrap">
        {pathname !== '/contact' && <div className="v2-footer-invitation">
          <div><p className="v2-kicker">{copy.footerKicker}</p><h2>{copy.footerH2}</h2></div>
          <Link className="v2-btn v2-btn-accent" to="/contact">{copy.connect}</Link>
        </div>}
        <div className="v2-footer-grid">
          <div>
            <h4>Andrew Lam</h4>
            <ul>
              {navItems.map(({ en, zh, to }) => (
                <li key={to}>
                  <Link to={to}>{lang === 'zh' ? zh : en}</Link>
                </li>
              ))}
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  {copy.linkedin}
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  {copy.github}
                </a>
              </li>
              <li><Link to="/contact">{copy.contact}</Link></li><li><Link to="/frameworks">{copy.decisionFrameworks}</Link></li><li><Link to="/insights">{copy.insights}</Link></li>
              <li><a href="/zh-CN.html" lang="zh-CN" hrefLang="zh-CN">简体中文</a></li>
              <li><Link to="/#repositories">{copy.allRepoProfiles}</Link></li><li><a href="/public-browser-evidence.html">{copy.publicBrowserAudit}</a></li>
            </ul>
          </div>
          <div>
            <h4>{copy.productsExperiments}</h4>
            <ul>
              {products.slice(0, 3).map(({ name, to }) => (
                <li key={to}>
                  <Link to={to}>{name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{copy.more}</h4>
            <ul>
              {products.slice(3).map(({ name, to }) => (
                <li key={to}>
                  <Link to={to}>{name}</Link>
                </li>
              ))}
              <li>
                <Link to="/insights">{copy.insightsCaseStudies}</Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="v2-footer-note">
          {copy.footerNote}
        </p>
        <p className="v2-copyright">© {new Date().getFullYear()} Andrew Lam. {copy.copyright}</p>
      </div>
    </footer>
  );
}

export default function V2Shell({ legacy = false }) {
  const [theme, setTheme] = useState(() => preferredTheme());
  const [lang, setLang] = useState(readLang);
  const copy = shellCopy[lang];
  const location = useLocation();
  const navigate = useNavigate();
  const { pathname, search } = location;
  const isOrqevia = pathname === '/orqevia' || pathname === '/orqevia/';

  useEffect(() => {
    const cleanup = applyShell('v2');
    return cleanup;
  }, []);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const requested = explicitLanguage(search);
    if (requested) setLang(requested);
  }, [search]);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    try { window.localStorage.setItem(LANG_KEY, lang); } catch {
      // Storage is optional; the current URL still preserves explicit language.
    }
  }, [lang]);

  const onToggle = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleLang = useCallback(() => {
    const next = lang === 'zh' ? 'en' : 'zh';
    const params = new URLSearchParams(location.search);
    params.set('lang', next === 'zh' ? 'zh-CN' : 'en');
    setLang(next);
    navigate({ pathname: location.pathname, search: '?' + params.toString(), hash: location.hash }, { replace: true, state: location.state, preventScrollReset: true });
  }, [lang, location, navigate]);

  return (
    <div className={(legacy ? 'portfolio-root' : 'v2-root') + (isOrqevia ? ' oq-product-shell' : '')}>
      {legacy && !isOrqevia && <AuthorityMotion />}
      <a className="v2-skip" href="#v2-main">
        {copy.skip}
      </a>
      {isOrqevia ? <OrqeviaProductHeader lang={lang} toggleLang={toggleLang} /> : <V2Header theme={theme} onToggle={onToggle} legacy={legacy} lang={lang} toggleLang={toggleLang} copy={copy} />}
      <main id="v2-main" className={legacy ? 'portfolio-experience' : undefined} tabIndex={-1}>
        <Suspense fallback={<div className="v2-wrap v2-section" role="status">{copy.loading}</div>}>
          <Outlet context={{ theme, lang }} />
        </Suspense>
      </main>
      {legacy && !isOrqevia && <EcosystemLinks />}
      <V2Footer lang={lang} copy={copy} />
    </div>
  );
}
