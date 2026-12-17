import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { setTimeout as sleep } from 'node:timers/promises';

export async function waitForProductionHealth({
  base, expectedRevision = '', fetcher = fetch, clock = () => performance.now(),
  wait = sleep, budgetMs = 90000, intervalMs = 3000
}) {
  async function check(timeout) {
    const response = await fetcher(base + '/api/health', {
      headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(timeout)
    });
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.ok, true);
    assert.equal(body.service, 'authority-engine');
    if (expectedRevision) assert.equal(body.revision, expectedRevision, 'Deployment revision mismatch');
    return body;
  }
  if (!expectedRevision) return check(15000);
  assert.match(expectedRevision, /^[a-f0-9]{40}$/, 'Invalid expected Git revision');
  const deadline = clock() + budgetMs;
  let failure;
  while (clock() < deadline) {
    try {
      return await check(Math.max(1, Math.min(15000, Math.floor(deadline - clock()))));
    } catch (error) {
      failure = error;
      const remaining = deadline - clock();
      if (remaining > 0) await wait(Math.min(intervalMs, remaining));
    }
  }
  throw new Error('Expected healthy deployment was not observed within the bounded polling window', { cause: failure });
}
