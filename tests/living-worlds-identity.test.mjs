import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import evidenceHandler from '../api/game-platform-evidence.js';
import { projects } from '../src/data/projects.js';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const host = 'https://living-worlds-andrew-lam-singapore.vercel.app';

test('Authority Engine links to the canonical Living Worlds product', () => {
  const world = projects.find((project) => project.id === 'living-worlds');
  assert.ok(world);
  assert.equal(world.name, 'Living Worlds');
  assert.equal(world.path, '/living-worlds');
  assert.equal(world.href, `${host}/`);
  assert.equal(world.status, 'Live narrative and tabletop practice');
  assert.match(world.boundary, /saved tabletop sessions are not yet public/);
  assert.ok(read('src/pages/LivingWorlds.jsx').includes('https://github.com/AndrewLamSingapore/living-worlds'));
  assert.match(read('src/pages/LivingWorlds.jsx'), /Play free browser practice/);
  assert.match(read('src/pages/LivingWorlds.jsx'), /tabletop\/practice/);
  assert.match(read('src/pages/LivingWorlds.jsx'), /PRODUCTION_DEPLOYMENT_STATUS_20261129\.md/);
  assert.doesNotMatch(read('src/pages/LivingWorlds.jsx'), /Public production-front-end promotion/);
  assert.match(read('src/data/public-pages.json'), /Saved server-authoritative tabletop sessions are not yet released/);
  assert.ok(read('README.md').includes(`${host}/`));
  assert.ok(read('llms.txt').includes('https://github.com/AndrewLamSingapore/living-worlds'));
});

test('the retired public route is gone while canonical pages are published', () => {
  const vercel = JSON.parse(read('vercel.json'));
  assert.ok(!vercel.redirects.some((entry) => entry.source === '/game-platform'));
  assert.ok(!read('src/App.jsx').includes('path="game-platform"'));
  assert.ok(vercel.rewrites.some((entry) => entry.source === '/living-worlds' && entry.destination === '/living-worlds.html'));
  assert.ok(JSON.parse(read('src/data/public-pages.json'))['/living-worlds']);
});

test('evidence reads use the new brand while preserving the wire contract', () => {
  for (const origin of [host]) {
    const headers = {};
    const res = {
      setHeader(key, value) { headers[key] = value; return this; },
      status(code) { this.statusCode = code; return this; },
      json(body) { this.body = body; return this; },
    };
    evidenceHandler({method:'GET', headers:{origin}}, res);
    assert.equal(res.statusCode, 200);
    assert.equal(headers['Access-Control-Allow-Origin'], origin);
    assert.equal(res.body.product.name, 'Living Worlds');
    assert.equal(res.body.product.id, 'GAME-PLATFORM');
    assert.equal(res.body.product.source_repository, 'AndrewLamSingapore/living-worlds');
    assert.equal(res.body.product.product_url, host);
  }
  const headers = {};
  evidenceHandler({method:'GET', headers:{origin:'https://game-platform-wine-nine.vercel.app'}}, {
    setHeader(key, value) { headers[key] = value; return this; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  });
  assert.equal(headers['Access-Control-Allow-Origin'], undefined);
});
