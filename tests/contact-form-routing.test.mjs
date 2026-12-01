import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveContactFormId } from '../src/lib/contact-form-routing.js';
import { contactContext } from '../src/lib/contact-context.js';

test('Maxwell website handoffs use a dedicated contact form', () => {
  for (const source of ['maxwell-excel', 'maxwell-toolkit', 'maxwell-analytics']) {
    const context = contactContext(`?source=${source}`);
    assert.equal(context.source, 'Maxwell Excel');
    assert.equal(resolveContactFormId(context.source), 'xvkajngw');
  }
});

test('other enquiries retain the existing Authority Engine form', () => {
  for (const source of ['authority-engine', 'github', 'portal', 'velyqua', 'living-worlds', 'sky-tablet', 'orqevia']) {
    const context = contactContext(`?source=${source}`);
    assert.equal(resolveContactFormId(context.source), 'xljrreep');
  }
});

test('per-form overrides cannot cross-route Maxwell and general enquiries', () => {
  assert.equal(resolveContactFormId('Maxwell Excel', { authority: 'general-config' }), 'xvkajngw');
  assert.equal(resolveContactFormId('Authority Engine', { maxwell: 'maxwell-config' }), 'xljrreep');
  assert.equal(resolveContactFormId('Maxwell Excel', { maxwell: 'maxwell-config' }), 'maxwell-config');
  assert.equal(resolveContactFormId('Authority Engine', { authority: 'general-config' }), 'general-config');
});
