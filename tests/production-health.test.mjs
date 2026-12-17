import assert from 'node:assert/strict';
import test from 'node:test';
import { waitForProductionHealth } from '../scripts/production-health.mjs';

const revision = 'a'.repeat(40);
const oldRevision = 'b'.repeat(40);
const healthy = { ok: true, service: 'authority-engine', revision };
function fixture(rows, expectedRevision = revision) {
  let time = 0;
  let calls = 0;
  const waits = [];
  return {
    calls: () => calls, waits,
    options: {
      base: 'https://fixture.invalid', expectedRevision, budgetMs: 10, intervalMs: 3,
      clock: () => time, wait: async ms => { waits.push(ms); time += ms; },
      fetcher: async (url, options) => {
        assert.equal(url, 'https://fixture.invalid/api/health');
        assert.ok(options.signal instanceof AbortSignal);
        const row = rows[Math.min(calls++, rows.length - 1)];
        if (row instanceof Error) throw row;
        return { status: row.status || 200, json: async () => row.body };
      }
    }
  };
}
test('exact healthy release returns immediately', async () => {
  const f = fixture([{ body: healthy }]);
  assert.deepEqual(await waitForProductionHealth(f.options), healthy);
  assert.equal(f.calls(), 1);
  assert.deepEqual(f.waits, []);
});
test('transient error and stale healthy release cannot qualify new push', async () => {
  const f = fixture([new Error('offline'), { body: { ...healthy, revision: oldRevision } }, { body: healthy }]);
  assert.deepEqual(await waitForProductionHealth(f.options), healthy);
  assert.deepEqual(f.waits, [3, 3]);
});
test('persistent stale revision fails within the budget', async () => {
  const f = fixture([{ body: { ...healthy, revision: oldRevision } }]);
  await assert.rejects(waitForProductionHealth(f.options), /bounded polling window/);
  assert.deepEqual(f.waits, [3, 3, 3, 1]);
});
test('unhealthy matching revision fails closed', async () => {
  const f = fixture([{ status: 503, body: { ...healthy, ok: false } }]);
  await assert.rejects(waitForProductionHealth(f.options), /bounded polling window/);
});
test('scheduled health checks do not require a revision', async () => {
  const f = fixture([{ body: { ...healthy, revision: oldRevision } }], '');
  assert.equal((await waitForProductionHealth(f.options)).revision, oldRevision);
  assert.equal(f.calls(), 1);
});
