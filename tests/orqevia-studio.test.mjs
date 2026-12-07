import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STUDIO_MODES, createProjectBrief, serializeProjectBrief } from '../src/lib/orqevia-studio.mjs';

test('all studio modes produce bounded, keyless, portable specifications', () => {
  for (const mode of STUDIO_MODES) {
    const brief = createProjectBrief(mode.id, '  Build a useful project  ');
    assert.equal(brief.schema, 'orqevia.project-brief.v1');
    assert.equal(brief.objective, 'Build a useful project');
    assert.equal(brief.provider, null);
    assert.equal(brief.execution, 'not-authorized');
    assert.equal(brief.provenance, 'deterministic-template');
    assert.equal(brief.screens.length, 3);
    assert.equal(brief.acceptance.length, 3);
    assert.deepEqual(JSON.parse(serializeProjectBrief(brief)), brief);
  }
});

test('invalid objectives and modes fail closed', () => {
  for (const [mode, input] of [['bad', 'valid'], ['app', ''], ['app', '   '], ['app', null], ['app', 'a'.repeat(1201)]]) {
    assert.throws(() => createProjectBrief(mode, input), RangeError);
  }
  assert.equal(createProjectBrief('app', 'a'.repeat(1200)).objective.length, 1200);
});

test('serialization discards injected execution and provider metadata', () => {
  const brief = createProjectBrief('workflow', '<script>alert(1)</script>');
  const exported = JSON.parse(serializeProjectBrief({...brief, provider: 'cloud', execution: 'authorized', secret: 'not exported', steps: ['execute']} ));
  assert.equal(exported.provider, null);
  assert.equal(exported.execution, 'not-authorized');
  assert.equal(exported.secret, undefined);
  assert.deepEqual(exported.steps, brief.steps);
  assert.equal(exported.objective, brief.objective);
});

test('mutating an exported project cannot alter shared templates', () => {
  const brief = createProjectBrief('app', 'test');
  brief.screens.push('Injected');
  assert.equal(createProjectBrief('app', 'another').screens.length, 3);
});
