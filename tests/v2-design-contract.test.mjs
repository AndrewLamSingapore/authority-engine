import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { about, buildItems, evidenceItems, evidencePage, home, homeEvidence, professionalDirection, talk, yardContainers } from '../src/v2/data/content.js';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const css = read('src/v2/v2.css');
const app = read('src/App.jsx');
const evidencePageSource = read('src/v2/pages/EvidenceV2.jsx');
const yardSource = read('src/v2/components/ContainerYard.jsx');
const shellSource = read('src/v2/components/V2Shell.jsx');
const talkSource = read('src/v2/components/TalkSection.jsx');
const indexHtml = read('index.html');

test('V2 home copy reflects the current professional profile', () => {
  assert.match(home.h1, /operating records.*clearer decisions/i);
  assert.equal(
    home.lede,
    'I’m Andrew Lam. I bring 20+ years in supply chain and operations to practical analytics and applied AI. Explore the evidence, try a project, or bring me a problem worth solving.',
  );
  assert.equal(home.meta, 'Singapore. Open to operations intelligence, AI-enabled operations, analytics and cloud support roles.');
  assert.equal(home.primaryAction, 'Explore the evidence');
  assert.equal(home.secondaryAction, 'Explore VELYQUA');
});

test('professional positioning connects operational judgment, AI and evidence across public entry points', () => {
  const homepage = read('src/v2/pages/HomeV2.jsx');
  const brief = read('public/professional-brief.html');
  const chinese = read('public/zh-CN.html');
  assert.match(homepage, /spot patterns and risks, using data and AI/);
  assert.match(homepage, /识别规律与风险/);
  assert.match(about.lede, /spot patterns, weigh risks and test decisions against operating records/);
  assert.match(brief, /operational experience, analytics and AI/);
  assert.match(chinese, /识别运营规律与风险/);
  assert.match(homepage, /Open to operations intelligence, analytics and cloud support roles in Singapore/);
  assert.match(brief, /Employment is my first priority/);
});

test('public professional typography keeps readable body text and evidence notes', () => {
  const refresh = read('src/v2/refresh.css');
  const brief = read('public/professional-brief.html');
  assert.match(refresh, /\.v2-root \{ font-size: 1\.125rem; line-height: 1\.7; \}/);
  assert.match(refresh, /\.v2-root \.v2-note,\.v2-root \.v2-project-meta \.v2-note\{font-size:1rem;line-height:1\.65\}/);
  assert.match(refresh, /max-width:52ch;line-height:1\.65/);
  assert.match(brief, /font:1\.0625rem\/1\.7 system-ui/);
  assert.match(brief, /\.note\{font-size:1rem;line-height:1\.6/);
  assert.match(css, /font-stretch: 100%;\s*font-weight: 680;/);
});

test('the home evidence band states the recorded figures and its own limit', () => {
  assert.equal(homeEvidence.h2, 'Start with the operational evidence.');
  assert.deepEqual(homeEvidence.figures, [
    '391 anonymised container jobs',
    '7 reporting periods',
    'S$75,720 recorded revenue',
  ]);
  assert.equal(
    homeEvidence.sentence,
    'Dataset figures are factual. No profit, savings or production-impact claim is made from them.',
  );
  assert.equal(homeEvidence.link, "See what it supports and what it doesn't");
});

test('all five public builds have distinct, safe destinations and explicit evidence boundaries', () => {
  assert.deepEqual(buildItems.map((item) => item.id), ['portal', 'orqevia', 'velyqua', 'living-worlds', 'sky-tablet']);
  assert.equal(new Set(buildItems.map((item) => item.path)).size, 5);
  for (const item of buildItems) {
    assert.ok(item.path.startsWith('/'));
    assert.ok(item.boundary.length > 30, `${item.id} explains its evidence limit`);
    assert.ok(item.external ? item.href.startsWith('https://') : item.href.startsWith('/'));
  }
  assert.equal(buildItems[1].external, false, 'ORQEVIA remains a local public walkthrough');
  assert.match(buildItems[1].boundary, /does not execute private/);
  assert.match(buildItems[2].boundary, /development and validation goals/);
});

test('about copy matches the supplied brief and only links LinkedIn when configured', () => {
  assert.equal(about.h1, 'Operations Intelligence & Applied AI.');
  assert.match(about.lede, /20 years.*Power BI, SQL, Python and applied AI/);
  assert.ok(about.lede.startsWith("I'm Lam Teck Sing Andrew,"));
  assert.match(about.lede, /living between Singapore and China/);
  assert.match(about.lede, /Singapore (?:as|is) my professional base/);
  assert.deepEqual(about.pillars.map((pillar) => pillar.word), ['Think', 'Prove', 'Build']);
  const linkedin = about.pillars.find((pillar) => pillar.linkLabel === 'Read on LinkedIn');
  assert.ok(linkedin, 'the Think row offers the LinkedIn link when configured');
  assert.match(linkedin.href, /^https:\/\/www\.linkedin\.com\/in\//);
  assert.equal(about.pillars.find((pillar) => pillar.linkLabel === 'This site').href, '/evidence');
  assert.equal(about.bandH2, 'Where the twenty years come from.');
  assert.equal(about.openH2, "What I'm open to");
  assert.deepEqual(about.openList, [
    'Operations intelligence and AI-enabled operations',
    'Operations and supply-chain analytics',
    'Cloud support and deployment opportunities',
    'VELYQUA customer discovery and potential pilots',
  ]);
});

test('evidence page grades, filters and claim rules match the brief', () => {
  assert.equal(evidencePage.h1, "Operational evidence you can inspect.");
  assert.deepEqual(evidencePage.filters.map((filter) => filter.label), [
    'All',
    'Real operating evidence',
    'Synthetic prototypes',
    'Concepts',
  ]);
  assert.equal(evidencePage.rulesHeading, 'How I classify the work');
  assert.deepEqual(evidencePage.rules, [
    'Synthetic data is not presented as operational history.',
    'Anonymised operational evidence stays anonymised.',
    'A prototype is not described as validated science.',
    'A concept is not described as a shipped capability.',
    'Technology is not treated as evidence by itself.',
  ]);
  assert.deepEqual(evidenceItems.map((item) => item.grade), ['real', 'synth', 'concept']);
  assert.equal(evidenceItems[0].summary, 'Anonymised Maxwell Excel records covering 391 container jobs across seven reporting periods.');
  assert.equal(evidenceItems[0].doesNotClaim, 'Profit, savings or production impact. None of these has been verified, so none is stated.');
  assert.equal(evidenceItems[1].summary, '1,800 AI-assisted synthetic records across six warehouse zones.');
  assert.equal(evidenceItems[1].doesNotClaim, 'Validated science, or operational history. The data is synthetic, and the prototype is a demonstration of method.');
  assert.equal(evidenceItems[2].summary, 'An AI-assisted synthetic concept.');
  assert.equal(evidenceItems[2].doesNotClaim, 'A shipped capability. It is a design, and it is described as one.');
});

test('the talk band keeps the three enquiry paths and current hiring direction', () => {
  assert.equal(talk.h2, 'Start with what brought you here.');
  assert.deepEqual(talk.tabs.map((tab) => tab.label), [
    "I'm hiring",
    'I have an operations problem',
    "I'm building something",
  ]);
  assert.equal(talk.tabs[0].title, 'Start with the container records.');
  assert.ok(
    talk.tabs[0].body.includes('operations intelligence'),
    'the hiring path reflects the emerging professional direction',
  );
  assert.equal(professionalDirection.tracks.length, 2);
  assert.match(professionalDirection.tracks[1].description, /customer|Customer/);
  assert.match(professionalDirection.foundation, /next areas to develop/);
});

test('the container yard keeps the specified geometry and accessible links', () => {
  assert.match(yardSource, /viewBox="0 0 500 322"/);
  const [real, synth, concept] = yardContainers;
  assert.deepEqual(
    [real.x, real.y, real.width, synth.x, synth.y, synth.width, concept.x, concept.y, concept.width],
    [10, 208, 470, 50, 112, 390, 90, 16, 300],
  );
  assert.equal(real.href, '/evidence?grade=real');
  assert.equal(synth.href, '/evidence?grade=synth');
  assert.equal(concept.href, '/evidence?grade=concept');
  for (const container of yardContainers) {
    assert.ok(container.ariaLabel.length > 20, `${container.id} carries an accessible link label`);
  }
  assert.match(yardSource, /aria-label=\{ariaLabel\}/);
  assert.equal(yardContainers[2].tone, 'concept');
  assert.match(css, /\.v2-yard-link-1 \{ animation-delay: 0ms; \}/);
  assert.match(css, /\.v2-yard-link-2 \{ animation-delay: 160ms; \}/);
  assert.match(css, /\.v2-yard-link-3 \{ animation-delay: 320ms; \}/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});

test('V2 design tokens preserve optional light and use the owner-approved black default palette', () => {
  const light=css.slice(css.indexOf("html[data-shell='v2'] {"),css.indexOf("html[data-shell='v2'][data-theme='dark']"));
  const dark=css.slice(css.indexOf("html[data-shell='v2'][data-theme='dark']"),css.indexOf("body[data-shell='v2']"));
  const expectedLight=['--bg: #FFFFFF','--surface: #F7F7F7','--ink: #141414','--ink2: #525252','--line: #D4D4D4','--real: #2C5877','--on-real: #FFFFFF','--synth: #9DB8C9','--on-synth: #10202B','--concept: #43565F','--accent: #141414','--on-accent: #FFFFFF','--band: #0B0B0B','--on-band: #FFFFFF','--band-line: #303030','--band-muted: #B3B3B3','--bk-bg: #000000','--bk-real: #4A86AD','--bk-synth: #9DB8C9'];
  const expectedDark=['--bg: #000000','--surface: #000000','--ink: #FFFFFF','--ink2: #CCCCCC','--line: #404040','--control-line: #777777','--real: #4A86AD','--on-real: #06131A','--synth: #2A4557','--on-synth: #E7EEF1','--concept: #A7B7BF','--accent: #FFFFFF','--on-accent: #000000','--band: #000000','--on-band: #FFFFFF','--band-line: #404040','--band-muted: #CCCCCC','color-scheme: dark'];
  for(const value of expectedLight) assert.ok(light.includes(value+';'), 'light defines '+value);
  for(const value of expectedDark) assert.ok(dark.includes(value+';'), 'dark defines '+value);
});

test('the V2 layer stays flat, graded and scope-isolated', () => {
  assert.match(css, /html\[data-shell='v2'\]/);
  assert.ok(!/linear-gradient|radial-gradient/.test(css), 'no gradients are used in the V2 layer');
  assert.ok(!/box-shadow/.test(css), 'no drop shadows are used in the V2 layer');
  assert.match(css, /background: #000000;/);
  assert.equal((indexHtml.match(/name="theme-color" content="#000000"/g) || []).length, 1);
});

test('evidence filters are URL-driven, accessible and never scroll the page to the top', () => {
  assert.match(evidencePageSource, /useSearchParams/);
  assert.match(evidencePageSource, /aria-pressed=/);
  assert.doesNotMatch(evidencePageSource, /<details/);
  assert.doesNotMatch(evidencePageSource, /<summary>/);
  assert.match(evidencePageSource, /preventScrollReset: true/);
  assert.ok(!/scrollTo\(/.test(evidencePageSource), 'changing a filter must not jump to the top');
});

test('the talk band is a real tablist with keyboard arrow navigation', () => {
  assert.match(talkSource, /role="tablist"/);
  assert.match(talkSource, /role="tab"/);
  assert.match(talkSource, /role="tabpanel"/);
  assert.match(talkSource, /ArrowRight/);
  assert.match(talkSource, /ArrowLeft/);
  assert.match(talkSource, /aria-selected=/);
  assert.match(talkSource, /aria-live="polite"/);
});

test('the shared header stays accessible and mobile-safe', () => {
  assert.match(shellSource, /aria-current=/);
  assert.match(shellSource, /aria-label=\{`Switch to \$\{nextTheme\} theme`\}/);
  assert.match(shellSource, /className="v2-btn v2-btn-accent"/);
  assert.match(css, /top: env\(safe-area-inset-top\)/);
  assert.match(css, /@media \(max-width: 720px\)/);
  assert.match(css, /overflow-x: hidden|flex-wrap: wrap/);
});

test('every existing public route still resolves in the redesigned app', () => {
  for (const path of [
    'insights',
    'insights/:slug',
    'contact',
    'maxwell-excel',
    'demo',
    'portal',
    'velyqua',
    'living-worlds',
    'sky-tablet',
    'orqevia',
    'orqevia/agents',
    'locked-demo',
  ]) {
    assert.ok(app.includes(`path="${path}"`), `${path} remains routed`);
  }
  for (const path of ['about', 'evidence']) {
    assert.ok(app.includes(`path="${path}"`), `${path} is routed in the V2 shell`);
  }
  assert.match(app, /<Route\s+index/);
});

test('SVG container link names begin with their visible title and detail for speech input', () => {
  const normalize = value => value.toLocaleLowerCase('en').replace(/\s+/g, ' ').trim();
  for (const container of yardContainers) {
    assert.ok(
      normalize(container.ariaLabel).startsWith(normalize(`${container.title} ${container.detail}`)),
      `${container.id} includes the complete visible link label in reading order`,
    );
  }
});


test('ORQEVIA monochrome control boundaries and reading text meet source contrast targets', () => {
  const l = hex => { const v = hex.match(/../g).map(x => parseInt(x,16)/255).map(x => x<=.04045 ? x/12.92 : ((x+.055)/1.055)**2.4); return .2126*v[0]+.7152*v[1]+.0722*v[2]; };
  const ratio = (a,b) => (Math.max(l(a),l(b))+.05)/(Math.min(l(a),l(b))+.05);
  for (const [a,b,min] of [['FFFFFF','000000',7],['B3B3B3','000000',7],['525252','FFFFFF',7],['777777','0B0B0B',3],['767676','FFFFFF',3]]) assert.ok(ratio(a,b)>=min);
  assert.ok(css.includes('--control-line: #777777'));
  assert.ok(css.includes('--control-line: #767676'));
});

test('shared header has seven visible navigation links including Insights; projects remain in content and footer',()=>{
 const header=shellSource.slice(shellSource.indexOf('function V2Header('),shellSource.indexOf('function OrqeviaProductHeader('));
 assert.equal((header.match(/<nav\b/g)||[]).length,1);
 assert.equal((header.match(/<li>/g)||[]).length,7);
 assert.ok(header.includes('to="/insights"'),'Insights is directly discoverable');
 assert.ok(header.includes('/#capstone')&&header.includes('/#builds'));
 assert.doesNotMatch(header,/v2-project-navigation|v2-brand-detail|ContainerEndMark|<details|products\.map|\/cinematic|\/public-browser-evidence\.html/);
 const footer=shellSource.slice(shellSource.indexOf('function V2Footer('));
 assert.ok(footer.includes('products.slice(0, 3)')&&footer.includes('products.slice(3)'));
});
