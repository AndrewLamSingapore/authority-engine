const DEFAULT_PORTAL_HEALTH = 'https://the-portal-ten.vercel.app/api/health';

async function portalSignal(fetchImpl = fetch) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const response = await fetchImpl(process.env.PORTAL_PUBLIC_HEALTH_URL || DEFAULT_PORTAL_HEALTH, {
      headers: { accept: 'application/json' }, signal: controller.signal,
    });
    if (!response.ok) return { state: 'unavailable', status: response.status, revision: null };
    const value = await response.json();
    return {
      state: value.ok ? 'ready' : 'degraded',
      revision: value.revision || null,
      relay: Boolean(value.portfolio_relay),
      outbox: {
        schema: Boolean(value.portfolio_outbox_schema),
        counts: value.portfolio_outbox?.counts || {},
        ready: Number(value.portfolio_outbox?.ready || 0),
        oldest_ready_age_seconds: value.portfolio_outbox?.oldest_ready_age_seconds ?? null,
      },
    };
  } catch {
    return { state: 'unavailable', revision: null };
  } finally {
    clearTimeout(timer);
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const portal = await portalSignal();
  const expectedPortal = process.env.EXPECTED_PORTAL_REVISION || null;
  // A source revision cannot establish an independently accepted ABEX receipt.
  // Legacy environment values and historical Dell identities cannot establish one.
  const orqevia = orqeviaSignal();
  const drift = [];
  if (portal.state !== 'ready') drift.push({ component: 'portal', kind: 'availability', state: portal.state });
  if (expectedPortal && portal.revision && !portal.revision.startsWith(expectedPortal)) drift.push({ component: 'portal', kind: 'revision', expected: expectedPortal, actual: portal.revision });
  drift.push({ component: 'orqevia', kind: 'runtime_receipt', state: 'unverified' });
  return res.status(200).json({
    ok: true,
    generated_at: new Date().toISOString(),
    self: { state: 'ready', revision: process.env.VERCEL_GIT_COMMIT_SHA || null },
    portal,
    orqevia,
    drift: { state: 'unverified', items: drift },
    boundary: 'sanitized public operational metadata only',
  });
}

function orqeviaSignal() {
  return { state: 'unverified', source_revision: null, source_observation: 'independent_runtime_receipt_required', runtime_revision: null, runtime_host: 'ABEX', verified_at: null, private_network_exposure: false, note: 'Current ORQEVIA private runtime requires an independently observed host receipt. Former PRIME and Dell status values cannot establish current acceptance.' };
}

export { portalSignal, orqeviaSignal };
