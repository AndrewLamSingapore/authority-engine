import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGateway, MAX_OUTPUT_TOKENS } from '../server/orqevia/gateway.mjs';

const request = { session: 'test', mode: 'app', objective: 'Build a dashboard' };
function harness(overrides = {}) {
  const events = [];
  const gateway = createGateway({
    liveEnabled: true,
    authenticate: async () => { events.push('auth'); return { id: 'account-1', canGenerate: true }; },
    reserve: async args => { events.push('reserve'); assert.equal(args.accountId, 'account-1'); return { id: 'ticket-1' }; },
    provider: async args => { events.push('provider'); assert.equal(args.maxOutputTokens, MAX_OUTPUT_TOKENS); return { text: 'A proposed plan' }; },
    settle: async args => { events.push(args.outcome); assert.equal(args.reservationId, 'ticket-1'); },
    ...overrides,
  });
  return { gateway, events };
}
test('default state is keyless and disabled', async () => {
  const gateway = createGateway();
  assert.equal(gateway.plan(request).provider, null);
  assert.equal((await gateway.generate({...request, liveEnabled: true})).code, 'LIVE_INFERENCE_DISABLED');
});
test('authentication and atomic reservation precede provider invocation', async () => {
  const { gateway, events } = harness();
  const result = await gateway.generate({...request, accountId: 'injected', maxOutputTokens: 999999});
  assert.equal(result.execution, 'not-authorized');
  assert.deepEqual(events, ['auth', 'reserve', 'provider', 'completed']);
});
test('unauthorized and quota-exhausted requests never invoke provider', async () => {
  for (const [overrides, code] of [[{authenticate: async () => null}, 'AUTH_REQUIRED'], [{reserve: async () => null}, 'QUOTA_UNAVAILABLE']]) {
    const { gateway, events } = harness(overrides);
    assert.equal((await gateway.generate(request)).code, code);
    assert.ok(!events.includes('provider'));
  }
});
test('provider failures keep reservation indeterminate and hide internal errors', async () => {
  const { gateway, events } = harness({provider: async () => { throw new Error('private details'); }});
  assert.deepEqual(await gateway.generate(request), {ok: false, code: 'GENERATION_UNAVAILABLE'});
  assert.deepEqual(events, ['auth', 'reserve', 'indeterminate']);
});
test('invalid objectives stop before authentication', async () => {
  const { gateway, events } = harness();
  assert.equal((await gateway.generate({...request, objective: ''})).code, 'INVALID_OBJECTIVE');
  assert.deepEqual(events, []);
});
