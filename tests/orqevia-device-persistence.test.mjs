import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createAppSpec,upsertRecord,removeRecord} from '../src/lib/orqevia-creation-engine.mjs';
import {DEVICE_APPLICATION_KEY,readDeviceApplication,saveDeviceApplication,clearDeviceApplication} from '../src/lib/orqevia-device-persistence.mjs';

function fakeStorage(){
  const items=new Map();
  return {getItem:key=>items.get(key)??null,setItem:(key,value)=>items.set(key,value),removeItem:key=>items.delete(key)};
}
test('create, update, delete and reload retain exact committed application',()=>{
  const storage=fakeStorage(),spec=createAppSpec('inventory');
  assert.deepEqual(readDeviceApplication(storage),{raw:null,application:null});
  let rows=upsertRecord(spec,[],'one',{name:'Synthetic item',quantity:4,minimum:1});
  let raw=saveDeviceApplication(storage,null,spec,rows);
  assert.deepEqual(readDeviceApplication(storage).application,{spec,records:rows});
  rows=upsertRecord(spec,rows,'one',{name:'Synthetic item',quantity:5,minimum:1});
  raw=saveDeviceApplication(storage,raw,spec,rows);
  assert.equal(readDeviceApplication(storage).application.records[0].quantity,5);
  rows=removeRecord(rows,'one');
  raw=saveDeviceApplication(storage,raw,spec,rows);
  assert.deepEqual(readDeviceApplication(storage).application.records,[]);
  clearDeviceApplication(storage,raw);
  assert.deepEqual(readDeviceApplication(storage),{raw:null,application:null});
});
test('unexpected changes and invalid input preserve existing stored content',()=>{
  const storage=fakeStorage(),spec=createAppSpec('inventory');
  const raw=saveDeviceApplication(storage,null,spec,[]);
  assert.throws(()=>saveDeviceApplication(storage,null,spec,[]),/another tab/);
  assert.throws(()=>clearDeviceApplication(storage,null),/another tab/);
  assert.throws(()=>saveDeviceApplication(storage,raw,spec,[{id:'one',name:'bad',quantity:-1,minimum:0}]));
  assert.equal(storage.getItem(DEVICE_APPLICATION_KEY),raw);
  storage.setItem(DEVICE_APPLICATION_KEY,'invalid JSON');
  assert.throws(()=>readDeviceApplication(storage));
  assert.throws(()=>saveDeviceApplication(storage,raw,spec,[]),/another tab/);
  assert.equal(storage.getItem(DEVICE_APPLICATION_KEY),'invalid JSON');
});
test('storage failure and failed write verification are not reported as success',()=>{
  const spec=createAppSpec('tasks');
  const storage=fakeStorage();
  storage.setItem=()=>{throw Error('Quota exceeded');};
  assert.throws(()=>saveDeviceApplication(storage,null,spec,[]),/Quota exceeded/);
  storage.setItem=()=>{};
  assert.throws(()=>saveDeviceApplication(storage,null,spec,[]),/could not be verified/);
});

test('checkpoint history and current records share a verified device write; older copies remain compatible',async()=>{
  const {createHistory,addCheckpoint,restoreCheckpoint}=await import('../src/lib/orqevia-version-history.mjs');
  const storage=fakeStorage(),spec=createAppSpec('inventory');
  const rows=upsertRecord(spec,[],'one',{name:'Synthetic item',quantity:4,minimum:1});
  const original=saveDeviceApplication(storage,null,spec,rows);
  assert.deepEqual(readDeviceApplication(storage).application,{spec,records:rows});
  const history=addCheckpoint(createHistory('app-one'),{id:'v1',label:'Initial',createdAt:'2026-12-07T00:00:00.000Z',spec,records:rows});
  const raw=saveDeviceApplication(storage,original,spec,[],history);
  const recovered=readDeviceApplication(storage).application;
  assert.deepEqual(recovered,{spec,records:[],history});
  assert.deepEqual(restoreCheckpoint(recovered.history,'v1').records,rows);
  assert.throws(()=>saveDeviceApplication(storage,raw,createAppSpec('tasks'),[],history),/template mismatch/);
  assert.equal(storage.getItem(DEVICE_APPLICATION_KEY),raw);
  clearDeviceApplication(storage,raw);
  assert.equal(readDeviceApplication(storage).application,null);
});
