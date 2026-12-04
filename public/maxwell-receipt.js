// Dated synthetic vector from ORQEVIA Actions run 47294327220. No production trust.
export const SAMPLE = Object.freeze({fields:Object.freeze(["orqevia.maxwell.synthetic-receipt.v1","fixed-workload-001","SYNTHETIC_ONLY","read-only-educational-estimator","50a07f7d538092b3af882f88ac42c870de801756","b4db7b08b8bec32f729cd895b27729824565c4025526848e9d1ad60ef342ecb0"]),artifact:"[\"maxwell.synthetic-workload.v1\",\"unstuff\",\"40ft\",\"700\",\"1\",\"5\",\"false\",\"10.750\",\"2.5\",\"12.5\"]",signature:'af9be94e9390b4e34eef727e8101df9ae8c7f79dc15cb2172e0e4382acfb2e03b6f88d1a0dae11980ebc2442f1468cd0a4c4443bc5d4df9cf212c316f63c7403',key:'de30fdf18a808f9da7d9c2e55672aaf8d4f594c6ad3168e771827e1cd1ee30e9'});
const enc=new TextEncoder();
const hex=bytes=>Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
const unhex=value=>Uint8Array.from(value.match(/../g),x=>parseInt(x,16));
export async function verifyMaxwell(fields,artifact,signature,subtle=globalThis.crypto?.subtle){
  if(!Array.isArray(fields)||fields.length!==6||!fields.every((x,i)=>x===SAMPLE.fields[i])||typeof artifact!=='string'||artifact.length>4096||typeof signature!=='string'||signature.length!==128||/[^a-f0-9]/.test(signature))return {verdict:'INVALID',reason:'Outside fixed synthetic receipt scope or malformed input.'};
  if(artifact!==SAMPLE.artifact)return {verdict:'INVALID',reason:'Artifact differs from the pinned canonical workload bytes.'};
  if(!subtle)return {verdict:'UNKNOWN',reason:'Secure Web Crypto unavailable.'};
  try{
    const digest=hex(await subtle.digest('SHA-256',enc.encode(artifact)));
    if(digest!==fields[5])return {verdict:'INVALID',reason:'Artifact SHA-256 mismatch.'};
    const pub=await subtle.importKey('raw',unhex(SAMPLE.key),{name:'Ed25519'},false,['verify']);
    const signed=await subtle.verify({name:'Ed25519'},pub,unhex(signature),enc.encode(JSON.stringify(fields)));
    return signed?{verdict:'VALID',reason:'Canonical workload and receipt signature match the pinned demonstration key.'}:{verdict:'INVALID',reason:'Signature verification failed.'};
  }catch{return {verdict:'UNKNOWN',reason:'Ed25519 verification could not complete in this browser.'};}
}
