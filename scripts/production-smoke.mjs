import assert from 'node:assert/strict';

const base = String(process.env.AUTHORITY_PRODUCTION_URL || 'https://authority-engine-app.vercel.app').replace(/\/$/, '');
const response = await fetch(`${base}/api/health`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
const body = await response.json();
assert.equal(response.status, 200, JSON.stringify(body));
assert.equal(body.ok, true);
assert.equal(body.service, 'authority-engine');
console.log(`Authority Engine production smoke passed at ${base}`);

// Read-only checks: no enquiry, model invocation or publication writes.
for (const route of ['/', '/about', '/evidence', '/cinematic', '/maxwell-excel', '/contact', '/trust-fabric.html', '/ai-web3-briefing.html']) {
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
// Verify retired video paths are not served as media.
for(const path of ['frontier-full.mp4','frontier-iphone-light.mp4','frontier-compatible.webm','authority-film-v2.mp4','authority-film-v2.webm','hls/master.m3u8','beyond-boundaries-live-evidence.mp4','beyond-boundaries-live-evidence-mobile.mp4','beyond-boundaries-live-evidence.webm','adaptive-v1/master.m3u8']){
 const retired=await fetch(base+'/cinematic-assets/'+path,{method:'HEAD',signal:AbortSignal.timeout(15000)});
 assert.ok(retired.status===404||retired.status===410||!(retired.headers.get('content-type')||'').match(/video\/|mpegurl/i),'Retired asset still served: '+path);
}
