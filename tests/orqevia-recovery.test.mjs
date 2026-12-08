import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createAppSpec, upsertRecord, exportApplication, importApplication, MAX_APPLICATION_FILE_BYTES} from '../src/lib/orqevia-creation-engine.mjs';

test('saved application restores exact specification and records for each template',()=>{
  for(const [type,record] of [['inventory',{name:'Box',quantity:10,minimum:5}],['tasks',{name:'Review',owner:'Demo',done:true}],['contacts',{name:'Demo',company:'Example',email:'demo@example.com'}]]){
    const spec=createAppSpec(type);
    const rows=upsertRecord(spec,[],'demo-1',record);
    assert.deepEqual(importApplication(exportApplication(spec,rows)),{spec,records:rows});
  }
});
test('invalid, oversized and incompatible files fail closed',()=>{
  for(const raw of [null,'bad JSON','{}','null','[]',JSON.stringify({schema:'orqevia.application.v2'}),' '.repeat(MAX_APPLICATION_FILE_BYTES+1),'é'.repeat(MAX_APPLICATION_FILE_BYTES)]){
    assert.throws(()=>importApplication(raw));
  }
});
test('restore rejects duplicate identifiers and invalid data; strips unknown execution metadata',()=>{
  const spec=createAppSpec('inventory');
  const row={id:'demo-1',name:'Box',quantity:10,minimum:5};
  const payload={schema:'orqevia.application.v1',spec:{...spec,code:'alert(1)'},records:[{...row,script:'alert(1)'}],execution:'authorized'};
  assert.deepEqual(importApplication(JSON.stringify(payload)),{spec,records:[row]});
  assert.throws(()=>importApplication(JSON.stringify({...payload,records:[row,row]})));
  assert.throws(()=>importApplication(JSON.stringify({...payload,records:[{...row,quantity:-1}]})));
});
