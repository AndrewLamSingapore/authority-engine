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
