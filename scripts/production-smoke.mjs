import assert from 'node:assert/strict';

const base = String(process.env.AUTHORITY_PRODUCTION_URL || 'https://authority-engine-app.vercel.app').replace(/\/$/, '');
const response = await fetch(`${base}/api/health`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
const body = await response.json();
assert.equal(response.status, 200, JSON.stringify(body));
assert.equal(body.ok, true);
assert.equal(body.service, 'authority-engine');
console.log(`Authority Engine production smoke passed at ${base}`);

// Read-only checks: no enquiry, model invocation or publication writes.
for (const route of ['/', '/about', '/evidence', '/cinematic', '/maxwell-excel', '/contact']) {
  const page = await fetch(base + route, { signal: AbortSignal.timeout(15000) });
  assert.equal(page.status, 200, route);
  assert.match(page.headers.get('content-type') || '', /text\/html/i, route);
  assert.match(page.headers.get('strict-transport-security') || '', /max-age=/i, route);
  assert.equal(page.headers.get('x-content-type-options'), 'nosniff', route);
  assert.match(page.headers.get('content-security-policy') || '', /frame-ancestors 'none'/, route);
  const html = await page.text();
  assert.ok(html.includes('rel="canonical" href="https://authority-engine-app.vercel.app' + route + '"'), route + ' canonical');
  console.log('Public route passed:', route);
}
for (const [asset, type] of [['authority-film-v2.mp4', /video\/mp4/i], ['authority-film-v2.webm', /video\/webm/i]]) {
  const media = await fetch(base + '/cinematic-assets/' + asset, { method: 'HEAD', signal: AbortSignal.timeout(15000) });
  assert.equal(media.status, 200, asset);
  assert.match(media.headers.get('content-type') || '', type, asset);
  console.log('Media delivery passed:', asset);
}

// HEAD success alone cannot establish that a video response contains playable media.
for (const [asset, signature, offset] of [['authority-film-v2.mp4','66747970',4], ['authority-film-v2.webm','1a45dfa3',0]]) {
  const response = await fetch(base + '/cinematic-assets/' + asset, { headers: { Range: 'bytes=0-4095', 'Accept-Encoding': 'identity' }, signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 206, asset + ' byte range');
  assert.match(response.headers.get('content-range') || '', /^bytes 0-4095\/[0-9]+$/, asset);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.length, 4096, asset);
  assert.equal(bytes.subarray(offset, offset+4).toString('hex'), signature, asset + ' container signature');
  console.log('Media byte-range integrity passed:', asset);
}
