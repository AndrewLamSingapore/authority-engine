// Server-only composition boundary. No public HTTP route or identity provider is enabled.
import { randomUUID } from 'node:crypto';
import { exportApplication, importApplication, MAX_APPLICATION_FILE_BYTES } from '../../src/lib/orqevia-creation-engine.mjs';

const idPattern=/^[A-Za-z0-9_-]{1,80}$/;
const validId=value=>typeof value==='string'&&idPattern.test(value);
const validGeneration=value=>typeof value==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value);
const validRevision=value=>Number.isSafeInteger(value)&&value>=1&&value<=Number.MAX_SAFE_INTEGER;
const failure=code=>({ok:false,code});
const disabled=()=>failure('CLOUD_STORAGE_DISABLED');
export const MAX_CLOUD_APPLICATION_BYTES=MAX_APPLICATION_FILE_BYTES;

function validatedApplication(value) {
  if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('Invalid application');
  return importApplication(exportApplication(value.spec,value.records));
}
function validRow(row,ownerId,applicationId) {
  return row&&row.ownerId===ownerId&&row.applicationId===applicationId&&validGeneration(row.generation)&&validRevision(row.revision);
}

// authenticate must verify a trusted provider session and revocation policy server-side.
// repository must enforce the same owner predicate in storage; compare-and-swap of generation and revision is atomic.
// No service credentials, account identifier, or enabling flag may come from request payloads.
export function createAccountStorage({enabled=false,authenticate,repository}={}) {
  const methods=['readOwned','createOwned','replaceOwned','deleteOwned'];
  const active=enabled===true&&typeof authenticate==='function'&&methods.every(key=>typeof repository?.[key]==='function');
  async function owner(session) {
    try{
      const account=await authenticate(session);
      return account?.verified===true&&validId(account.id)?account.id:null;
    }catch{return null;}
  }
  async function run(request,operation) {
    if(!active)return disabled();
    const ownerId=await owner(request?.session);
    if(!ownerId)return failure('AUTH_REQUIRED');
    if(!validId(request.applicationId))return failure('INVALID_APPLICATION_ID');
    try{return await operation(ownerId,request.applicationId);}
    catch{return failure('STORAGE_UNAVAILABLE');}
  }
  return Object.freeze({
    read(request={}) {
      return run(request,async(ownerId,applicationId)=>{
        const row=await repository.readOwned({ownerId,applicationId});
        if(!validRow(row,ownerId,applicationId))return failure('NOT_FOUND');
        return {ok:true,applicationId,generation:row.generation,revision:row.revision,application:validatedApplication(row.application)};
      });
    },
    create(request={}) {
      return run(request,async(ownerId,applicationId)=>{
        let application;
        try{application=validatedApplication(request.application);}catch{return failure('INVALID_APPLICATION');}
        const generation=randomUUID();
        const row=await repository.createOwned({ownerId,applicationId,generation,application});
        if(!validRow(row,ownerId,applicationId)||row.generation!==generation||row.revision!==1)return failure('WRITE_NOT_ACCEPTED');
        return {ok:true,applicationId,generation:row.generation,revision:row.revision,application:validatedApplication(row.application)};
      });
    },
    replace(request={}) {
      return run(request,async(ownerId,applicationId)=>{
        if(!validRevision(request.expectedRevision)||request.expectedRevision===Number.MAX_SAFE_INTEGER)return failure('INVALID_REVISION');
        let application;
        try{application=validatedApplication(request.application);}catch{return failure('INVALID_APPLICATION');}
        if(!validGeneration(request.expectedGeneration))return failure('INVALID_GENERATION');
        const row=await repository.replaceOwned({ownerId,applicationId,expectedGeneration:request.expectedGeneration,expectedRevision:request.expectedRevision,application});
        if(!validRow(row,ownerId,applicationId)||row.generation!==request.expectedGeneration||row.revision!==request.expectedRevision+1)return failure('WRITE_NOT_ACCEPTED');
        return {ok:true,applicationId,generation:row.generation,revision:row.revision,application:validatedApplication(row.application)};
      });
    },
    remove(request={}) {
      return run(request,async(ownerId,applicationId)=>{
        if(!validRevision(request.expectedRevision))return failure('INVALID_REVISION');
        if(!validGeneration(request.expectedGeneration))return failure('INVALID_GENERATION');
        const deleted=await repository.deleteOwned({ownerId,applicationId,expectedGeneration:request.expectedGeneration,expectedRevision:request.expectedRevision});
        if(!validRow(deleted,ownerId,applicationId)||deleted.generation!==request.expectedGeneration||deleted.revision!==request.expectedRevision)return failure('WRITE_NOT_ACCEPTED');
        return {ok:true,applicationId,deleted:true};
      });
    }
  });
}
