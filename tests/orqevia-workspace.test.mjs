import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile(new URL('../src/pages/OrqeviaControl.jsx', import.meta.url), 'utf8');

test('the public ORQEVIA page offers an illustrative walkthrough and its owning source', () => {
  assert.match(source, /href="#try-orqevia"/);
  assert.match(source, /https:\/\/github\.com\/AndrewLamSingapore\/orqevia/);
  assert.match(source, /Curated examples, not live AI output/);
  assert.doesNotMatch(source, /192\.168\.|127\.0\.0\.1|localhost|PRIME_WORKSPACE_URL/);
});

test('the public page neither accepts credentials nor grants private authority', () => {
  assert.match(source, /operational workspace uses separate authenticated access/);
  assert.match(source, /Private memory and task execution remain in the authenticated workspace/);
  assert.doesNotMatch(source, /localStorage|sessionStorage|Authorization|enrollment-code|access_token|refresh_token/);
});

test('public availability does not establish a live worker count or private runtime status', () => {
  assert.match(source, /does not establish which workers or services are running/);
  assert.match(source, /not observed/);
  assert.doesNotMatch(source, /Private ABEX workspace available|21-role|21 registered roles/);
});

test('public decision pathway makes missing evidence explicit without granting authority', () => {
  assert.match(source, /Simulate an unavailable source/);
  assert.match(source, /Evidence incomplete/);
  assert.match(source, /Request the original evidence/);
  assert.match(source, /Keep the decision open until it can be reviewed/);
  assert.match(source, /no action authorized/);
  assert.match(source, /setEvidenceMissing\(false\)/);
  assert.match(source, /No task is dispatched, no private record is read or written, and no permission is granted/);
  assert.match(source, /role="status"/);
  assert.equal((source.match(/fetch\s*\(/g) || []).length, 1);
});

test('experience showcase separates design targets from independently qualified source and runtime claims', () => {
  assert.match(source, /Designed for 10\/10 UX and 10\/10 UI/);
  assert.match(source, /Our design target is exceptional usability and interface quality/);
  assert.match(source, /source-level results, not a user rating or independent certification/);
  assert.match(source, /Authenticated production deployment, physical-device acceptance, measured performance and full accessibility conformance remain unverified/);
  assert.match(source, /href="#experience-evidence"/);
  assert.match(source, /id="experience-evidence" aria-labelledby="experience-title"/);
  assert.equal([...source.matchAll(/\['v5[1-6]', '[^']+', (\d+)\]/g)].map(match => Number(match[1])).join(','), '828,829,831,832,833,834');
  assert.match(source, /actions\/runs\/49112009452/);
  assert.match(source, /issues\/773/);
});
