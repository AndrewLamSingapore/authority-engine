// Dated synthetic vector from ORQEVIA Actions run 47300614706. No production trust.
export const SAMPLE = Object.freeze({fields:Object.freeze(["orqevia.living-worlds.synthetic-receipt.v1","fixed-simulation-001","SYNTHETIC_ONLY","read-only-deterministic-simulation","aaf25c87c81ae0b135aa0afdf089f037e53bef7b","11dee068da14bede52faeec1e01a2cdeac365a40eda12d63c847dfc2b347ffac"]),artifact:"[\"living-worlds.synthetic-simulation.v1\",\"synthetic-interop-001\",\"16\",\"10\",\"2\",\"1\",\"68719476736\",\"721798014688\",\"611758836000\",\"729274281760\",\"783660835360\",\"578169633184\",\"843592432928\",\"E1\",\"false\",\"false\"]",signature:'aa3ec913b2c64e32b78cf8f50563e1a7a30962b52bbfdbbfa88f55c8c96fbf38a2dc3835bad7807d516d3b9b188ff4923186982dead14e4149294c804a18620f',key:'d49ed655127204158c30e08e889d820665b23a6a55eda96f5f4969be4fbe5408'});
const enc=new TextEncoder();
const hex=bytes=>Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
const unhex=value=>Uint8Array.from(value.match(/../g),x=>parseInt(x,16));
export async function verifyLivingWorlds(fields,artifact,signature,subtle=globalThis.crypto?.subtle){
  if(!Array.isArray(fields)||fields.length!==6||!SAMPLE.fields.every((x,i)=>x===fields[i])||typeof artifact!=='string'||artifact.length>4096||typeof signature!=='string'||signature.length!==128||/[^a-f0-9]/.test(signature))return {verdict:'INVALID',reason:'Outside fixed synthetic receipt scope or malformed input.'};
  if(artifact!==SAMPLE.artifact)return {verdict:'INVALID',reason:'Artifact differs from the pinned canonical simulation bytes.'};
  if(!subtle)return {verdict:'UNKNOWN',reason:'Secure Web Crypto unavailable.'};
  try{
    const digest=hex(await subtle.digest('SHA-256',enc.encode(artifact)));
    if(digest!==fields[5])return {verdict:'INVALID',reason:'Artifact SHA-256 mismatch.'};
    const pub=await subtle.importKey('raw',unhex(SAMPLE.key),{name:'Ed25519'},false,['verify']);
    const signed=await subtle.verify({name:'Ed25519'},pub,unhex(signature),enc.encode(JSON.stringify(fields)));
    return signed?{verdict:'VALID',reason:'Canonical simulation and receipt signature match the pinned demonstration key.'}:{verdict:'INVALID',reason:'Signature verification failed.'};
  }catch{return {verdict:'UNKNOWN',reason:'Ed25519 verification could not complete in this browser.'};}
}
