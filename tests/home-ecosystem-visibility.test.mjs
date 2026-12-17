import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../'+path, import.meta.url), 'utf8');
const home=read('src/v2/pages/HomeV2.jsx');
const shell=read('src/v2/components/V2Shell.jsx');
const architecture=read('public/ecosystem-architecture.html');
const domains=['velyqua-website.vercel.app','velyqua.vercel.app','maxwell-operations-toolkit.vercel.app','the-portal-ten.vercel.app','living-worlds-andrew-lam-singapore.vercel.app','sky-tablet.vercel.app'];
test('all six external Vercel projects are directly reachable from the homepage ecosystem',()=>{
 const section=home.slice(home.indexOf('id="builds"'), home.indexOf('id="audience"'));
 for(const domain of domains){assert.ok(section.includes('https://'+domain+'/'),domain);assert.ok(architecture.includes('https://'+domain+'/'),domain);}
 assert.ok(section.includes('Beyond agentic AI: building an interconnected intelligence ecosystem'));
 for(const term of ['ORQEVIA Core','21 agent identities','36 Fabric contracts','MCP & CLI','Academy','Library','God’s Eye','Trust Fabric','DOT','ORQEVIA Studio','Results as a Service']) assert.ok(section.includes(term),term);
 assert.ok(!/<details\b|aria-expanded=|\bhidden=/.test(section));
 assert.ok(section.includes('to="/orqevia"'));
 assert.ok(section.includes('/verification-centre.html'));
 assert.ok(home.indexOf('href="#builds"')<home.indexOf('id="builds"'));
 assert.ok(shell.includes('/#builds'));
 assert.ok(!home.includes('aria-label="Wider portfolio"'));
});
