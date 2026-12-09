import test from 'node:test';
import assert from 'node:assert/strict';
import { planMarketingBrief } from '../src/lib/marketing-brief.js';

const revision = 'a'.repeat(40);
const input = { product: 'velyqua', revision, channel: 'website', locale: 'en' };

test('brief is deterministic, bounded and not publication authorization', () => {
  const brief = planMarketingBrief(input);
  assert.deepEqual(brief, planMarketingBrief(input));
  assert.equal(brief.status, 'planning_only');
  assert.equal(brief.publicationAuthorized, false);
  assert.equal(brief.outreachAuthorized, false);
  assert.equal(brief.evidenceReferences.deployment, 'missing');
  assert.equal(brief.evidenceReferences.independentOutcome, 'unknown');
  assert.equal(brief.sourceUrl, 'https://github.com/AndrewLamSingapore/velyqua/tree/' + revision);
});

test('matching references do not establish independent verification', () => {
  const brief = planMarketingBrief({ ...input, ciRevision: revision, deploymentRevision: revision });
  assert.equal(brief.evidenceReferences.ci, 'supplied_unverified');
  assert.equal(brief.evidenceReferences.deployment, 'supplied_unverified');
  assert.equal(brief.publicationAuthorized, false);
});

test('mismatched or malformed references fail closed', () => {
  for (const extra of [{ ciRevision: 'b'.repeat(40) }, { deploymentRevision: 'main' },
    { revision: 'main' }, { deploymentRevision: null }]) {
    assert.throws(() => planMarketingBrief({ ...input, ...extra }), TypeError);
  }
});

test('all eight product scopes are explicitly supported', () => {
  for (const product of ['authority-engine', 'orqevia', 'the-portal', 'velyqua',
    'velyqua-website', 'living-worlds', 'sky-tablet', 'maxwell-operations-toolkit']) {
    const brief = planMarketingBrief({ ...input, product });
    assert.ok(brief.audienceHypothesis && brief.nextAction);
    assert.equal(brief.product, product);
  }
});

test('unknown fields, product, channel and locale are rejected', () => {
  for (const extra of [{ product: 'constructor' }, { product: 'unknown' }, { channel: 'sms' },
    { locale: 'fr' }, { email: 'example@example.invalid' }, { publicationAuthorized: true }]) {
    assert.throws(() => planMarketingBrief({ ...input, ...extra }), TypeError);
  }
  for (const invalid of [null, [], 'text']) assert.throws(() => planMarketingBrief(invalid), TypeError);
});

test('channel, locale and product produce distinct planning identities', () => {
  const variants = [input, { ...input, locale: 'zh-CN' }, { ...input, channel: 'linkedin' },
    { ...input, product: 'velyqua-website' }];
  assert.equal(new Set(variants.map(value => planMarketingBrief(value).id)).size, variants.length);
});
