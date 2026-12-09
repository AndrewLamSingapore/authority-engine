import test from 'node:test';
import assert from 'node:assert/strict';
import { collect, diff, validateSnapshot } from '../scripts/living-film-sync.mjs';

const owner = 'AndrewLamSingapore';
const record = (name, sha='a'.repeat(40)) => ({repository:name, branch:'main', sha, archived:false});
const snapshot = (...repos) => ({schema:1,owner,repositories:repos});

test('public-only discovery, pinned head and exclusion of private or foreign repositories', async () => {
  const calls = [];
  const row = (name,priv=false,login=owner) => ({name,private:priv,owner:{login},default_branch:'main',archived:false});
  const result = await collect(async path => {
    calls.push(path);
    if (path.startsWith('/users/')) return [row('authority-engine'),row('private',true),row('foreign',false,'other')];
    return {commit:{sha:'a'.repeat(40)}};
  });
  assert.deepEqual(result,snapshot(record('authority-engine')));
  assert.equal(calls.length,2);
});
test('unchanged heads are quiet; changed and new heads are review-only', () => {
  const old = snapshot(record('authority-engine'),record('orqevia'));
  const current = snapshot(record('authority-engine'),record('orqevia','b'.repeat(40)),record('velyqua'));
  const result = diff(old,current);
  assert.deepEqual(result.changes.map(x=>x.type),['changed','discovered']);
  assert.equal(result.publication_authorized,false);
  assert.ok(result.changes.every(x=>x.editorial_status==='review-required'));
  assert.equal(diff(current,current).changes.length,0);
});
test('missing repository is not a deletion or publication instruction', () => {
  const result=diff(snapshot(record('authority-engine'),record('velyqua')),snapshot(record('authority-engine')));
  assert.equal(result.changes[0].type,'no-longer-observed');
  assert.equal(result.changes[0].evidence_url,null);
});
test('bootstrap reports baseline without asserting milestones', () => {
  const result=diff(null,snapshot(record('authority-engine')));
  assert.equal(result.baseline,true);
  assert.equal(result.changes[0].type,'baseline');
  assert.equal(result.publication_authorized,false);
});
test('failed source reads fail the whole inventory', async () => {
  await assert.rejects(collect(async ()=>{throw new Error('offline')}),/offline/);
  assert.throws(()=>validateSnapshot(snapshot(record('authority-engine','invalid'))),/Invalid/);
  assert.throws(()=>validateSnapshot(snapshot(record('authority-engine'),record('authority-engine'))),/Invalid/);
  assert.throws(()=>validateSnapshot(snapshot(record('orqevia'))),/missing/);
});
