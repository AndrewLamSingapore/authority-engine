const ALLOWED_ORIGINS = new Set([
  'https://living-worlds-andrew-lam-singapore.vercel.app',
  'https://game-platform-wine-nine.vercel.app', // Compatibility for existing clients.
]);

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=3600');
  res.setHeader('Vary', 'Origin');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (ALLOWED_ORIGINS.has(req.headers.origin)) {
    res.setHeader('Access-Control-Allow-Origin', req.headers.origin);
  }

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  return res.status(200).json({
    schema_version: 'authority-game-platform-link-v1',
    linked: true,
    product: {
      id: 'GAME-PLATFORM',
      name: 'Living Worlds',
      evidence_level: 'E2',
      publication_status: 'published',
      evidence_url: 'https://authority-engine-app.vercel.app/living-worlds',
      product_url: 'https://living-worlds-andrew-lam-singapore.vercel.app',
      source_repository: 'AndrewLamSingapore/living-worlds'
    },
    authority: {
      service: 'authority-engine',
      revision: process.env.VERCEL_GIT_COMMIT_SHA || null
    },
    boundary: {
      mode: 'read-only-evidence',
      operational_dependency: false,
      accepts_campaign_data: false,
      accepts_personal_data: false,
      accepts_secrets: false,
      permits_mutation: false,
      permits_approval: false,
      statement: 'Authority Engine publishes evidence only. Living Worlds remains authoritative for its own runtime and state.'
    }
  });
}
