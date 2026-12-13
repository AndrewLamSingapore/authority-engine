import assert from 'node:assert/strict';
import test from 'node:test';
import { authorityEvent, publishAuthorityEvent } from '../api/_portfolio-relay.js';

test('authority relay emits a redacted contract envelope', async () => {
  const event = authorityEvent('authority.evidence.reviewed', { _id: 'candidate-1', status: 'approved_for_draft', eventId: 'source-1', evidenceLevel: 'E3' }, { decision: 'approve' });
  assert.equal(event.source, 'authority-engine');
  assert.equal(event.payload.decision, 'approve');
  assert.equal(JSON.stringify(event).includes('reviewer_notes'), false);
});

test('authority relay stays disabled without credentials', async () => {
  const previousUrl = process.env.PORTFOLIO_RELAY_URL;
  const previousToken = process.env.PORTFOLIO_RELAY_TOKEN;
  delete process.env.PORTFOLIO_RELAY_URL;
  delete process.env.PORTFOLIO_RELAY_TOKEN;
  try {
    assert.deepEqual(await publishAuthorityEvent({}), { queued: false, reason: 'portfolio_relay_not_configured' });
  } finally {
    if (previousUrl !== undefined) process.env.PORTFOLIO_RELAY_URL = previousUrl;
    if (previousToken !== undefined) process.env.PORTFOLIO_RELAY_TOKEN = previousToken;
  }
});


test('relay success requires an exact event receipt and nonredirecting HTTPS', async () => {
  const previousUrl = process.env.PORTFOLIO_RELAY_URL;
  const previousToken = process.env.PORTFOLIO_RELAY_TOKEN;
  const event = authorityEvent('authority.evidence.reviewed', { _id: 'candidate-2', status: 'approved_for_draft' });
  process.env.PORTFOLIO_RELAY_URL = 'https://relay.fixture.invalid/api/portfolio-relay';
  process.env.PORTFOLIO_RELAY_TOKEN = 'fixture-only';
  try {
    for (const receipt of [
      null, {}, { queued: true }, { ok: true, queued: true, event_id: 'other-event' },
      { ok: true, queued: 'true', event_id: event.event_id },
      { ok: false, queued: true, event_id: event.event_id },
    ]) {
      const result = await publishAuthorityEvent(event, { fetchImpl: async () => ({ ok: true, json: async () => receipt }) });
      assert.deepEqual(result, { queued: false, reason: 'relay_did_not_acknowledge_event' });
    }
    const receipt = { ok: true, queued: true, event_id: event.event_id };
    assert.deepEqual(await publishAuthorityEvent(event, { fetchImpl: async (url, options) => {
      assert.equal(url, process.env.PORTFOLIO_RELAY_URL);
      assert.equal(options.redirect, 'error');
      assert.equal(JSON.parse(options.body).event.event_id, event.event_id);
      return { ok: true, json: async () => receipt };
    } }), { queued: true, response: receipt });
    for (const endpoint of ['http://relay.fixture.invalid', 'https://relay.fixture.invalid/?a=b', 'https://relay.fixture.invalid/#fragment']) {
      process.env.PORTFOLIO_RELAY_URL = endpoint;
      await assert.rejects(publishAuthorityEvent(event, { fetchImpl: async () => assert.fail('Unsafe endpoint reached transport') }), /Invalid portfolio relay endpoint/);
    }
  } finally {
    if (previousUrl === undefined) delete process.env.PORTFOLIO_RELAY_URL;
    else process.env.PORTFOLIO_RELAY_URL = previousUrl;
    if (previousToken === undefined) delete process.env.PORTFOLIO_RELAY_TOKEN;
    else process.env.PORTFOLIO_RELAY_TOKEN = previousToken;
  }
});
