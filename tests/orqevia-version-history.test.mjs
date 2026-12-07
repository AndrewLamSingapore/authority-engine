import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createAppSpec,upsertRecord} from '../src/lib/orqevia-creation-engine.mjs';
import {createHistory,addCheckpoint,restoreCheckpoint,deleteCheckpoint,exportHistory,importHistory,MAX_VERSIONS,MAX_HISTORY_BYTES} from '../src/lib/orqevia-version-history.mjs';

const createdAt='2026-12-07T14:00:00.000Z';
const spec=createAppSpec('inventory');
const record={name:'Synthetic box',quantity:10,minimum:5};
const checkpoint=(history,id,records=[])=>addCheckpoint(history,{id,label:'Checkpoint '+id,createdAt,spec,records});

test('checkpoints are detached, restore is detached, and earlier versions are unchanged',()=>{
  const original=upsertRecord(spec,[],'item-1',record);
  const empty=createHistory('app-1');
  const first=checkpoint(empty,'v1',original);
  original[0].quantity=999;
  const second=checkpoint(first,'v2',original);
  assert.equal(empty.versions.length,0);
  assert.equal(first.versions.length,1);
  assert.equal(restoreCheckpoint(second,'v1').records[0].quantity,10);
  assert.equal(restoreCheckpoint(second,'v2').records[0].quantity,999);
  const restored=restoreCheckpoint(second,'v1');
  restored.records[0].quantity=77;
  assert.equal(restoreCheckpoint(second,'v1').records[0].quantity,10);
  assert.deepEqual(importHistory(exportHistory(second)),second);
});
test('capacity requires explicit deletion, and duplicate checkpoint identities are rejected',()=>{
  let history=createHistory('app-1');
  for(let i=0;i<MAX_VERSIONS;i++)history=checkpoint(history,'v'+i);
  assert.throws(()=>checkpoint(history,'extra'),/Version limit/);
  const trimmed=deleteCheckpoint(history,'v0');
  assert.equal(history.versions.length,MAX_VERSIONS);
  assert.throws(()=>checkpoint(trimmed,'v1'),/duplicate/);
  assert.equal(checkpoint(trimmed,'new').versions.length,MAX_VERSIONS);
  assert.throws(()=>restoreCheckpoint(trimmed,'v0'),/not found/);
  assert.throws(()=>deleteCheckpoint(trimmed,'v0'),/not found/);
});
test('all templates round trip and incompatible template switches are rejected',()=>{
  for(const template of ['inventory','tasks','contacts']){
    const application=createAppSpec(template);
    const history=addCheckpoint(createHistory('app-'+template),{id:'v1',label:'Initial',createdAt,spec:application,records:[]});
    assert.deepEqual(restoreCheckpoint(importHistory(exportHistory(history)),'v1'),{spec:application,records:[]});
    const other=createAppSpec(template==='inventory'?'tasks':'inventory');
    assert.throws(()=>addCheckpoint(history,{id:'v2',label:'Other',createdAt,spec:other,records:[]}),/template mismatch/);
  }
});
test('malformed archives, invalid timestamps, unknown executable metadata and invalid records',()=>{
  const history=checkpoint(createHistory('app-1'),'v1',upsertRecord(spec,[],'item-1',record));
  for(const raw of [null,'bad JSON','{}',' '.repeat(MAX_HISTORY_BYTES+1),JSON.stringify({...history,schema:'future'})])assert.throws(()=>importHistory(raw));
  const dirty=JSON.parse(exportHistory(history));
  dirty.script='alert(1)';
  dirty.versions[0].code='alert(1)';
  dirty.versions[0].application.records[0].script='alert(1)';
  assert.deepEqual(importHistory(JSON.stringify(dirty)),history);
  dirty.versions[0].createdAt='2026-02-30T00:00:00.000Z';
  assert.throws(()=>importHistory(JSON.stringify(dirty)),/timestamp/);
  dirty.versions[0].createdAt=createdAt;
  dirty.versions[0].application.records[0].quantity=-1;
  assert.throws(()=>importHistory(JSON.stringify(dirty)));
});
