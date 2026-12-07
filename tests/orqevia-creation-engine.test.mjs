import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { APP_TEMPLATES, createAppSpec, validateAppSpec, emptyRecord, upsertRecord, removeRecord, appMetrics, exportApplication, importApplication } from '../src/lib/orqevia-creation-engine.mjs';

test('all supported application types generate validated forms without a provider',()=>{
  assert.deepEqual(APP_TEMPLATES,['inventory','tasks','contacts']);
  for(const t of APP_TEMPLATES){
    const spec=createAppSpec(t);
    assert.deepEqual(validateAppSpec(spec),spec);
    assert.deepEqual(Object.keys(emptyRecord(spec)),spec.fields.map(f=>f.id));
  }
});
test('inventory supports create, update, read, delete and dynamic metrics',()=>{
  const spec=createAppSpec('inventory','Warehouse');
  let rows=upsertRecord(spec,[],'1',{name:'Box',quantity:10,minimum:5});
  rows=upsertRecord(spec,rows,'2',{name:'Tape',quantity:2,minimum:5});
  assert.deepEqual(appMetrics(spec,rows).map(m=>m.value),[2,12,1]);
  rows=upsertRecord(spec,rows,'2',{name:'Tape',quantity:6,minimum:5});
  assert.deepEqual(appMetrics(spec,rows).map(m=>m.value),[2,16,0]);
  assert.equal(JSON.parse(exportApplication(spec,rows)).records.length,2);
  assert.deepEqual(removeRecord(rows,'1').map(r=>r.id),['2']);
});
test('task and contact templates support meaningful records and metrics',()=>{
  const tasks=createAppSpec('tasks');
  const rows=upsertRecord(tasks,[],'1',{name:'Check stock',owner:'Demo',done:true});
  assert.deepEqual(appMetrics(tasks,rows).map(m=>m.value),[1,1,0]);
  const contacts=createAppSpec('contacts');
  let c=upsertRecord(contacts,[],'1',{name:'Demo A',company:'Example',email:'a@example.com'});
  c=upsertRecord(contacts,c,'2',{name:'Demo B',company:'example',email:'b@example.com'});
  assert.deepEqual(appMetrics(contacts,c).map(m=>m.value),[2,1]);
});
test('invalid templates, field types, data and duplicate IDs are rejected',()=>{
  const spec=createAppSpec('inventory');
  assert.throws(()=>createAppSpec('unknown'));
  assert.throws(()=>validateAppSpec({...spec,fields:[{id:'constructor',label:'Bad',type:'text'}]}));
  assert.throws(()=>validateAppSpec({...spec,fields:spec.fields.map(f=>({...f,type:'text'}))}));
  for(const quantity of [-1,1.5,Infinity,'3',1000000001]){
    assert.throws(()=>upsertRecord(spec,[],'1',{name:'Box',quantity,minimum:0}));
  }
  const row={id:'1',name:'Box',quantity:3,minimum:1};
  assert.throws(()=>exportApplication(spec,[row,row]));
});
test('record cap and serialization protect the bounded contract',()=>{
  const spec=createAppSpec('inventory');
  let rows=[];
  for(let i=0;i<100;i++) rows=upsertRecord(spec,rows,String(i),{name:'Box',quantity:3,minimum:1,secret:'ignored'});
  assert.throws(()=>upsertRecord(spec,rows,'100',{name:'Box',quantity:3,minimum:1}));
  const output=JSON.parse(exportApplication({...spec,code:'not exported'},rows));
  assert.equal(output.spec.code,undefined);
  assert.equal(output.records[0].secret,undefined);
  assert.equal(output.schema,'orqevia.application.v1');
});

test('shared portable application fixture and legacy Django wrapper import',()=>{
  const raw=readFileSync(new URL('./fixtures/orqevia-portable-inventory-v1.json',import.meta.url),'utf8');
  const fixture=JSON.parse(raw);
  const {spec,records}=importApplication(raw);
  assert.deepEqual(JSON.parse(exportApplication(spec,records)),fixture);
  assert.deepEqual(importApplication(JSON.stringify({format:'orqevia-application-v1',application:{spec,records}})),{spec,records});
  assert.throws(()=>importApplication(JSON.stringify({...fixture,format:'orqevia-application-v1'})));
  assert.throws(()=>importApplication(JSON.stringify({format:'orqevia-application-v1',application:{spec,records:[...records,...records]}})));
});


test('portable scalar normalization matches the Python import contract',()=>{
  const fixture=JSON.parse(readFileSync(new URL('./fixtures/orqevia-portable-inventory-v1.json',import.meta.url),'utf8'));
  fixture.spec.title='\uFEFF库存\u00A0';
  fixture.spec.version=1.0;
  fixture.records[0].quantity=12.0;
  const payload=importApplication(JSON.stringify(fixture));
  assert.equal(payload.spec.title,'库存');
  assert.equal(payload.records[0].quantity,12);
  assert.deepEqual(importApplication(JSON.stringify({format:'orqevia-application-v1',application:payload})),payload);
  for(const invalid of [true,1.5,-1,1000000001]){
    fixture.records[0].quantity=invalid;
    assert.throws(()=>importApplication(JSON.stringify(fixture)));
  }
  fixture.records[0].quantity=12;
  for(const invalid of ['\u0000','\uD800']){
    fixture.records[0].name='unsafe'+invalid;
    assert.throws(()=>importApplication(JSON.stringify(fixture)));
  }
  fixture.records[0].name='示例 📦';
  assert.equal(importApplication(JSON.stringify(fixture)).records[0].name,'示例 📦');
});
