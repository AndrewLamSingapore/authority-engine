// Dated synthetic vector from ORQEVIA Actions run 47299747905. No production trust.
export const SAMPLE = Object.freeze({fields:Object.freeze(["orqevia.genesis.synthetic-receipt.v1","fixed-scale-experiment-001","SYNTHETIC_ONLY","read-only-numerical-experiment","0282dd1166621aef59b505a3a533113fdebd0758","175613436cb503fc1ec9f6a61df56315697c0b0b1456bde99cbf6bb62dc95244"]),artifact:"[\"genesis.synthetic-experiment.v1\",\"100\",\"200\",\"1000\",\"100\",\"800\",\"Exploratory numerical comparison only; no inference of intention, lost civilisation or statistical significance.\"]",signature:'c835bfdc47c71676165a57e8322fc14cfc5e4420acceba62daba82593350b2cf424cb569a4c24ea9a3b2457999e35f18b83410db3b023d01d970654386e16a06',key:'12a77c81dfaf40f16695f34a2e48080a08804d40744f6756a0d16c775cc43a51'});
const enc=new TextEncoder();
const hex=bytes=>Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
const unhex=value=>Uint8Array.from(value.match(/../g),x=>parseInt(x,16));
export async function verifyGenesis(fields,artifact,signature,subtle=globalThis.crypto?.subtle){
  if(!Array.isArray(fields)||fields.length!==6||!SAMPLE.fields.every((x,i)=>x===fields[i])||typeof artifact!=='string'||artifact.length>4096||typeof signature!=='string'||signature.length!==128||/[^a-f0-9]/.test(signature))return {verdict:'INVALID',reason:'Outside fixed synthetic receipt scope or malformed input.'};
  if(artifact!==SAMPLE.artifact)return {verdict:'INVALID',reason:'Artifact differs from the pinned canonical numerical experiment bytes.'};
  if(!subtle)return {verdict:'UNKNOWN',reason:'Secure Web Crypto unavailable.'};
  try{
    const digest=hex(await subtle.digest('SHA-256',enc.encode(artifact)));
    if(digest!==fields[5])return {verdict:'INVALID',reason:'Artifact SHA-256 mismatch.'};
    const pub=await subtle.importKey('raw',unhex(SAMPLE.key),{name:'Ed25519'},false,['verify']);
    const signed=await subtle.verify({name:'Ed25519'},pub,unhex(signature),enc.encode(JSON.stringify(fields)));
    return signed?{verdict:'VALID',reason:'Canonical numerical experiment and receipt signature match the pinned demonstration key.'}:{verdict:'INVALID',reason:'Signature verification failed.'};
  }catch{return {verdict:'UNKNOWN',reason:'Ed25519 verification could not complete in this browser.'};}
}
