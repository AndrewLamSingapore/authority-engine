import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createAccountStorage} from '../server/orqevia/account-storage.mjs';
import {createAppSpec} from '../src/lib/orqevia-creation-engine.mjs';

const application={spec:createAppSpec('inventory'),records:[{id:'demo',name:'Synthetic item',quantity:2,minimum:1}]};
function fixture(){
  const rows=new Map(), key=({ownerId,applicationId})=>JSON.stringify([ownerId,applicationId]);
  const repository={
    async readOwned(args){return rows.get(key(args));},
    async createOwned(args){const k=key(args);if(rows.has(k))return null;const row={...args,revision:1};rows.set(k,row);return row;},
    async replaceOwned(args){const k=key(args),old=rows.get(k);if(!old||old.generation!==args.expectedGeneration||old.revision!==args.expectedRevision)return null;const row={ownerId:args.ownerId,applicationId:args.applicationId,generation:old.generation,application:args.application,revision:old.revision+1};rows.set(k,row);return row;},
    async deleteOwned(args){const k=key(args),old=rows.get(k);if(!old||old.generation!==args.expectedGeneration||old.revision!==args.expectedRevision)return null;rows.delete(k);return old;}
  };
  const authenticate=async session=>session==='alice'||session==='bob'?{verified:true,id:session}:null;
  return {repository,authenticate,service:createAccountStorage({enabled:true,authenticate,repository})};
}
const req=(session,extra={})=>({session,applicationId:'app-one',...extra});
test('default off, unauthenticated and unverified identities fail closed',async()=>{
  const {repository,authenticate,service}=fixture();
  assert.equal((await createAccountStorage({authenticate,repository}).read(req('alice'))).code,'CLOUD_STORAGE_DISABLED');
  assert.equal((await service.create(req('bad',{application,ownerId:'alice'}))).code,'AUTH_REQUIRED');
  assert.equal((await createAccountStorage({enabled:true,repository,authenticate:async()=>({id:'alice',verified:false})}).read(req('alice'))).code,'AUTH_REQUIRED');
  assert.equal((await service.read(req('alice',{applicationId:'../escape'}))).code,'INVALID_APPLICATION_ID');
});
test('tenant isolation, ignored caller owner, and compare-and-swap update and deletion',async()=>{
  const {service}=fixture();
  const created=await service.create(req('alice',{application,ownerId:'bob'}));
  assert.equal(created.ok,true);assert.equal(created.revision,1);
  assert.equal((await service.read(req('bob',{ownerId:'alice'}))).code,'NOT_FOUND');
  assert.equal((await service.replace(req('bob',{application,expectedRevision:1,expectedGeneration:created.generation,ownerId:'alice'}))).code,'WRITE_NOT_ACCEPTED');
  assert.equal((await service.remove(req('bob',{expectedRevision:1,expectedGeneration:created.generation,ownerId:'alice'}))).code,'WRITE_NOT_ACCEPTED');
  assert.equal((await service.create(req('alice',{application}))).code,'WRITE_NOT_ACCEPTED');
  assert.equal((await service.create(req('bob',{application}))).ok,true);
  const changed={...application,records:[]};
  const results=await Promise.all([service.replace(req('alice',{application:changed,expectedRevision:1,expectedGeneration:created.generation})),service.replace(req('alice',{application,expectedRevision:1,expectedGeneration:created.generation}))]);
  assert.equal(results.filter(r=>r.ok).length,1);
  assert.equal((await service.read(req('alice'))).revision,2);
  assert.equal((await service.remove(req('alice',{expectedRevision:1,expectedGeneration:created.generation}))).code,'WRITE_NOT_ACCEPTED');
  assert.equal((await service.remove(req('alice',{expectedRevision:2,expectedGeneration:created.generation}))).ok,true);
  assert.equal((await service.read(req('alice'))).code,'NOT_FOUND');
  assert.deepEqual((await service.read(req('bob'))).application,application);
});
test('invalid payloads, foreign repository results and provider failure never certify success',async()=>{
  const {service,repository,authenticate}=fixture();
  assert.equal((await service.create(req('alice',{application:{...application,records:[{id:'bad',name:'invalid',quantity:-1,minimum:0}]}}))).code,'INVALID_APPLICATION');
  const clean=await service.create(req('alice',{application:{...application,script:'untrusted'}}));
  assert.deepEqual(clean.application,application);
  assert.equal((await service.replace(req('alice',{application,expectedRevision:0}))).code,'INVALID_REVISION');
  const foreign=createAccountStorage({enabled:true,authenticate,repository:{...repository,readOwned:async()=>({ownerId:'bob',applicationId:'app-one',revision:1,application})}});
  assert.equal((await foreign.read(req('alice'))).code,'NOT_FOUND');
  const failed=createAccountStorage({enabled:true,authenticate,repository:{...repository,readOwned:async()=>{throw Error('private database detail');}}});
  assert.deepEqual(await failed.read(req('alice')),{ok:false,code:'STORAGE_UNAVAILABLE'});
});

test('terminal revision rejects increment before storage mutation, but remains readable and deletable',async()=>{
  const {repository,authenticate}=fixture();
  const max=Number.MAX_SAFE_INTEGER;
  let writes=0;
  const generation='12345678-1234-4234-8234-123456789abc';
  const terminal={ownerId:'alice',applicationId:'app-one',generation,revision:max,application};
  const service=createAccountStorage({enabled:true,authenticate,repository:{...repository,
    readOwned:async()=>terminal,
    replaceOwned:async()=>{writes++;return terminal;},
    deleteOwned:async()=>terminal}});
  assert.equal((await service.read(req('alice'))).revision,max);
  assert.equal((await service.replace(req('alice',{application,expectedRevision:max,expectedGeneration:generation}))).code,'INVALID_REVISION');
  assert.equal(writes,0);
  assert.equal((await service.replace(req('alice',{application,expectedRevision:max-1,expectedGeneration:generation}))).ok,true);
  assert.equal(writes,1);
  assert.equal((await service.remove(req('alice',{expectedRevision:max,expectedGeneration:generation}))).ok,true);
});

test('stale generation cannot overwrite or delete a recreated application',async()=>{
  const {service}=fixture();
  const first=await service.create(req('alice',{application}));
  assert.equal(first.ok,true);
  assert.equal((await service.remove(req('alice',{expectedRevision:1,expectedGeneration:first.generation}))).ok,true);
  const second=await service.create(req('alice',{application}));
  assert.equal(second.ok,true);
  assert.notEqual(first.generation,second.generation);
  assert.equal((await service.replace(req('alice',{application,expectedRevision:1,expectedGeneration:first.generation}))).code,'WRITE_NOT_ACCEPTED');
  assert.equal((await service.remove(req('alice',{expectedRevision:1,expectedGeneration:first.generation}))).code,'WRITE_NOT_ACCEPTED');
  assert.equal((await service.remove(req('alice',{expectedRevision:1}))).code,'INVALID_GENERATION');
  assert.equal((await service.read(req('alice'))).generation,second.generation);
  assert.equal((await service.replace(req('alice',{application,expectedRevision:1,expectedGeneration:second.generation}))).ok,true);
});
