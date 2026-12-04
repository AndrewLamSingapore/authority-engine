// Dated synthetic vector from ORQEVIA Actions run 47297897581. No production trust.
export const SAMPLE = Object.freeze({fields:Object.freeze(["orqevia.velyqua.synthetic-receipt.v1","fixed-bench-frame-001","SYNTHETIC_ONLY","read-only-acquisition-integrity","b676a77e46fb28f6af559175d2edd741ef6d9a08","61400395878ac80829248f789a378c72fd48c9c367076b1c6d9936d39c1fe57c"]),artifact:"[\"velyqua.synthetic-acquisition.v1\",\"010304002a0100da6b\",\"42\",\"256\",\"8217fa9e1e1d4af45def3bc14dbd8e03968e702cb52ddd76f842940a8ca13a6d\",\"9\",\"synthetic-capture-001\",\"synthetic-attempt-001\",\"synthetic-bench\"]",signature:'5b5c875014d000df8a5f45e59c80b9819c5125fc83ba6be523f3637350520e4cfb6d3bffcfc23a13c989500c92310bd09a8a826a51ead280d7069274aa00d20d',key:'c3e5919704add8f684f3bf251032cd36bc92c9c25b9ed6b0cdf2f07ef3e24658'});
const enc=new TextEncoder();
const hex=bytes=>Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
const unhex=value=>Uint8Array.from(value.match(/../g),x=>parseInt(x,16));
export async function verifyVelyqua(fields,artifact,signature,subtle=globalThis.crypto?.subtle){
  if(!Array.isArray(fields)||fields.length!==6||!SAMPLE.fields.every((x,i)=>x===fields[i])||typeof artifact!=='string'||artifact.length>4096||typeof signature!=='string'||signature.length!==128||/[^a-f0-9]/.test(signature))return {verdict:'INVALID',reason:'Outside fixed synthetic receipt scope or malformed input.'};
  if(artifact!==SAMPLE.artifact)return {verdict:'INVALID',reason:'Artifact differs from the pinned canonical acquisition bytes.'};
  if(!subtle)return {verdict:'UNKNOWN',reason:'Secure Web Crypto unavailable.'};
  try{
    const digest=hex(await subtle.digest('SHA-256',enc.encode(artifact)));
    if(digest!==fields[5])return {verdict:'INVALID',reason:'Artifact SHA-256 mismatch.'};
    const pub=await subtle.importKey('raw',unhex(SAMPLE.key),{name:'Ed25519'},false,['verify']);
    const signed=await subtle.verify({name:'Ed25519'},pub,unhex(signature),enc.encode(JSON.stringify(fields)));
    return signed?{verdict:'VALID',reason:'Canonical acquisition and receipt signature match the pinned demonstration key.'}:{verdict:'INVALID',reason:'Signature verification failed.'};
  }catch{return {verdict:'UNKNOWN',reason:'Ed25519 verification could not complete in this browser.'};}
}
