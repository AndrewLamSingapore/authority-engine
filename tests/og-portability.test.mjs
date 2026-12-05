import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
test('OpenGraph image is verified without native canvas dependency', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));
  const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url)));
  assert.equal(pkg.devDependencies.canvas, undefined);
  assert.equal(pkg.dependencies.canvas, undefined);
  assert.equal(lock.packages['node_modules/canvas'], undefined);
  assert.equal(lock.packages['node_modules/prebuild-install'], undefined);
  assert.match(pkg.scripts.build, /node scripts\/verify-og\.mjs/);
  assert.doesNotMatch(pkg.scripts.build, /generate-og/);
  const result = spawnSync(process.execPath, ['scripts/verify-og.mjs'], { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /1200 × 630/);
});
