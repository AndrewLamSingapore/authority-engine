import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, copyFile, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

test('generated public pages retain canonical identity and evidence without JavaScript', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'authority-pages-'));
  try {
    for (const folder of ['dist', 'src/data', 'public']) await mkdir(join(dir, folder), { recursive: true });
    for (const [source, target] of [['index.html','dist/index.html'],['src/data/public-pages.json','src/data/public-pages.json'],['src/data/repository-profiles.json','src/data/repository-profiles.json'],['src/data/latest-engineering.json','src/data/latest-engineering.json'],['src/data/orqevia-vision.json','src/data/orqevia-vision.json'],['public/zh-CN.html','public/zh-CN.html'],['public/ecosystem-architecture.html','public/ecosystem-architecture.html'],['public/public-browser-evidence.html','public/public-browser-evidence.html'],['public/professional-brief.html','public/professional-brief.html'],['llms.txt','llms.txt']]) await copyFile(source, join(dir,target));
    execFileSync(process.execPath, [resolve('scripts/generate-public-pages.mjs')], { cwd: dir });
    const latest = JSON.parse(await readFile(join(dir,'src/data/latest-engineering.json'),'utf8'));
    const zh = await readFile(join(dir,'public/zh-CN.html'),'utf8');
    const ecosystem = await readFile(join(dir,'public/ecosystem-architecture.html'),'utf8');
    for (const [locale, id] of [['en','latest-engineering'],['zh','latest-engineering-zh']]) {
      assert.equal((ecosystem.match(new RegExp('id="' + id + '"','g')) ?? []).length, 1);
      const section = ecosystem.slice(ecosystem.indexOf('id="' + id + '"'), ecosystem.indexOf('</section>',ecosystem.indexOf('id="' + id + '"')));
      assert.ok(section.includes(latest.title[locale]));
      for (const result of latest.results) {
        assert.ok(section.includes(result.description[locale]));
        assert.ok(section.includes(result.limitation[locale]));
        assert.ok(section.includes(result.url));
      }
    }
    const audit = await readFile(join(dir,'public/public-browser-evidence.html'),'utf8');
    const browserResult = latest.results.find(result => result.id === 'authority-engine-public-browser');
    assert.equal((audit.match(/id="latest-engineering"/g) ?? []).length, 1);
    for (const field of ['description','limitation']) assert.ok(audit.includes(browserResult[field].en));
    assert.ok(audit.includes(browserResult.url));
    const en = await readFile(join(dir,'dist/index.html'),'utf8');
    for (const [locale, html] of [['en',en],['zh',zh]]) {
      assert.equal((html.match(/id="latest-engineering"/g) ?? []).length, 1);
      assert.ok(html.includes(latest.title[locale]));
      for (const result of latest.results) {
        assert.ok(html.includes(result.description[locale]));
        assert.ok(html.includes(result.limitation[locale]));
        assert.ok(html.includes(result.url));
      }
    }
    const profiles = JSON.parse(await readFile(join(dir,'src/data/repository-profiles.json'),'utf8'));
    assert.equal(profiles.length,10);
    const repositorySection = en.match(/<section id="repositories">[\s\S]*?<\/section>/)?.[0];
    assert.ok(repositorySection);
    assert.equal((repositorySection.match(/<li>/g) ?? []).length,profiles.length);
    for (const profile of profiles) {
      assert.ok(repositorySection.includes('href="'+profile.repository+'"'),profile.slug);
      assert.ok(zh.includes('href="'+profile.repository+'"'),profile.slug);
    }
    const ecosystemSection = en.match(/<section id="builds">[\s\S]*?<\/section>/)?.[0];
    assert.ok(ecosystemSection);
    for (const route of ['/orqevia','/velyqua','/portal','/living-worlds','/sky-tablet','/maxwell-excel']) assert.ok(ecosystemSection.includes('href="'+route+'"'),route);
    const about = await readFile(join(dir,'dist/about.html'),'utf8');
    assert.match(about, /id="repositories"><a href="\/#repositories"/);
    const vision = JSON.parse(await readFile(join(dir,'src/data/orqevia-vision.json'),'utf8'));
    const orqevia = await readFile(join(dir,'dist/orqevia.html'),'utf8');
    const archived = await readFile(join(dir,'dist/insights.html'),'utf8');
    const publication = '/orqevia-publication-20261219.html';
    assert.ok(archived.includes('href="'+publication+'"'));
    assert.ok(archived.includes('historical publication'));
    assert.ok([en,zh,orqevia].every(html=>!html.includes(publication)));
    assert.ok(en.includes('href="/orqevia#greater-vision"'));
    assert.ok(zh.includes('href="/orqevia?lang=zh-CN#greater-vision"'));
    const start = orqevia.indexOf('id="greater-vision"');
    assert.ok(start>=0);
    assert.equal((orqevia.match(/id="greater-vision"/g) ?? []).length,1);
    const section = orqevia.slice(start,orqevia.indexOf('</section>',start));
    for(const field of ['heading','lead','charterHeading','boundary']) assert.ok(section.includes(vision.en[field]),field);
    assert.ok(section.includes('href="'+vision.charterUrl+'"'));
    assert.equal((section.match(/id="effective-intelligence"/g) ?? []).length,1);
    assert.equal(section.split('href="'+vision.efficiencyEvidenceUrl+'"').length,2);
    for (const key of ['efficiencyPrinciple','efficiencyExample','efficiencyConclusion','efficiencyEvidenceLink']) assert.ok(section.includes(vision.en[key]),key);
    assert.ok(section.indexOf('id="effective-intelligence"')<section.indexOf(vision.en.charterHeading));
    assert.equal(vision.en.principles.length,7);
    assert.equal((section.match(/<li>/g) ?? []).length,vision.en.principles.length);
    assert.ok(orqevia.includes("<h1>ORQEVIA — Human Capability Accelerator</h1>"));
    for(const principle of vision.en.principles) assert.ok(section.includes(principle.title));
    assert.ok(section.indexOf(vision.en.heading)<section.indexOf(vision.en.charterHeading));
    const pages = JSON.parse(await readFile(join(dir,'src/data/public-pages.json'),'utf8'));
    assert.ok(pages['/orqevia'].description.length <= 155, 'Keep ORQEVIA search description concise');
    assert.ok(orqevia.includes('https://github.com/AndrewLamSingapore/orqevia/actions/runs/52415476117'));
    assert.ok(orqevia.includes('https://github.com/AndrewLamSingapore/orqevia/releases/tag/portable-v0.2.0'));
    assert.ok(orqevia.includes('https://github.com/AndrewLamSingapore/orqevia/releases/download/portable-v0.2.0/orqevia-quickstart.zip'));
    assert.ok(!orqevia.includes('portable-v0.1.0'));
    assert.ok(orqevia.includes('unsigned and PARTIAL'));
    const origin = 'https://authority-engine-app.vercel.app';
    for (const [route,page] of Object.entries(pages)) {
      const html = await readFile(join(dir, route === '/' ? 'dist/index.html' : 'dist'+route+'.html'),'utf8');
      const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
      const ids = graph.map(node => node['@id']);
      assert.equal(new Set(ids).size, ids.length, route);
      const node = graph.find(node => node['@id'] === origin+route+'#webpage');
      assert.equal(node.url, origin+route);
      assert.equal(node['@type'], route === '/' || route === '/about' ? 'ProfilePage' : 'WebPage');
      assert.equal(node.isPartOf['@id'], origin+'/#website');
      assert.equal(graph.filter(node => node['@type'] === 'Person').length, 1);
      assert.ok(html.includes('rel="canonical" href="'+origin+route+'"'));
      assert.ok(html.includes('name="robots" content="'+(page.noindex?'noindex,nofollow':'index,follow,max-image-preview:large')+'"'));
      if (route === '/velyqua') {
        const projectId = 'https://velyqua.vercel.app/#software';
        const project = graph.find(entry => entry['@id'] === projectId);
        assert.equal(project['@type'], 'SoftwareApplication');
        assert.equal(project.author['@id'], origin+'/#andrew-lam');
        assert.equal(node.about['@id'], projectId);
        const fallback = html.match(/<section id="velyqua-project-identity">[\s\S]*?<\/section>/)?.[0];
        assert.ok(fallback);
        for (const href of ['https://velyqua-website.vercel.app/', 'https://velyqua-website.vercel.app/zh-CN', 'https://velyqua.vercel.app/', 'https://github.com/AndrewLamSingapore/velyqua', 'https://github.com/AndrewLamSingapore/velyqua-website']) assert.ok(fallback.includes('href="'+href+'"'),href);
        assert.ok(fallback.includes('remain unqualified'));
      }
      if (route === '/' || route === '/evidence') assert.ok(html.includes('<section aria-labelledby="proof">'));
      if (route === '/' || route === '/about') assert.ok(html.includes('<section aria-labelledby="skills">'));
    }
  } finally { await rm(dir,{recursive:true,force:true}); }
});
