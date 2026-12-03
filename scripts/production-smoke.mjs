import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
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
// Verify the approved bytes, not just an HTTP status or a MIME type.
const manifest = JSON.parse(await readFile(new URL('../src/data/approved-film.json',import.meta.url),'utf8'));
for (const asset of manifest.assets) {
  const url = base + '/cinematic-assets/' + asset.name;
  const head = await fetch(url, { method:'HEAD', signal:AbortSignal.timeout(20000) });
  assert.equal(head.status,200,asset.name);
  assert.ok((head.headers.get('content-type')||'').startsWith(asset.type),asset.name);
  const range = await fetch(url,{headers:{Range:'bytes=0-4095','Accept-Encoding':'identity'},signal:AbortSignal.timeout(20000)});
  assert.equal(range.status,206,asset.name+' range');
  assert.equal(range.headers.get('content-range'),'bytes 0-4095/'+asset.bytes);
  const bytes=Buffer.from(await range.arrayBuffer());
  assert.equal(bytes.length,4096);
  const offset=asset.type==='video/mp4'?4:0;
  assert.equal(bytes.subarray(offset,offset+4).toString('hex'),asset.type==='video/mp4'?'66747970':'1a45dfa3');
  const full=await fetch(url,{headers:{'Accept-Encoding':'identity'},signal:AbortSignal.timeout(60000)});
  assert.equal(full.status,200);
  const body=Buffer.from(await full.arrayBuffer());
  assert.equal(body.length,asset.bytes);
  assert.equal(createHash('sha256').update(body).digest('hex'),asset.sha256);
  console.log('Approved media byte range and SHA-256 passed:',asset.name);
}
for(const path of ['authority-film-v2.mp4','authority-film-v2.webm','hls/master.m3u8']){
 const retired=await fetch(base+'/cinematic-assets/'+path,{method:'HEAD',signal:AbortSignal.timeout(15000)});
 assert.ok(retired.status===404||retired.status===410||!(retired.headers.get('content-type')||'').match(/video\/|mpegurl/i),'Retired asset still served: '+path);
}
