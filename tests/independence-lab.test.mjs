import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STATE_COUNT, branchVerdict, compileTable, compactVerdict } from '../public/independence-lab.js';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
test('public experiment contains the exact owning kernel source', () => {
  assert.ok(read('../public/independence-lab.js').startsWith(read('../experiments/deterministic-policy/kernel.mjs').trimEnd() + '\n\n'));
});
test('local public kernel agrees for all 262144 states', () => {
  const table = compileTable(7);
  for (let state = 0; state < STATE_COUNT; state++) assert.equal(compactVerdict(table, state), branchVerdict(state));
  assert.equal(compactVerdict(table, 82), 2);
  assert.equal(compactVerdict(table, 66), 0);
  assert.equal(compactVerdict(table, 64), 1);
});
