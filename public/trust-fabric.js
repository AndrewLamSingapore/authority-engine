// Synthetic-only, fixed-schema interoperability reference. No production trust.
export const PUBLIC_KEY = 'd9a57094396423101ecd7c0f4778af3c6ce7c41a9c251f21bcf195a32c3d9d75';
export const SAMPLE = Object.freeze({"fields":Object.freeze(["orqevia.demo.receipt.v1","synthetic-demo-001","demo-issuer-v1","SYNTHETIC_ONLY","2026-12-04T00:00:00Z","eb00f375d5df3d8b4dd720e4065df2716b4e01c32933e75ae41be7dfa37ad39d"]),"artifact":"Synthetic workload review: 12 tasks, 3 flagged for manual review.","signature":"ad6b345c5fb030351c7bea909c077d80e2428ed060a049d82c133aebf0448b0ffae34fe2b34df5161ae7c78ce6db37311658f207a69fe2377a3a56df518dae01"});
const enc = new TextEncoder();
const hex = bytes => Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2,'0')).join('');
const unhex = value => Uint8Array.from(value.match(/../g), x => parseInt(x,16));
const valid = (f,s,a) => Array.isArray(f) && f.length===6 && f[0]==='orqevia.demo.receipt.v1' && typeof f[1]==='string' && f[1].length>=1 && f[1].length<=64 && !/[^a-z0-9-]/.test(f[1]) && f[2]==='demo-issuer-v1' && f[3]==='SYNTHETIC_ONLY' && f[4]==='2026-12-04T00:00:00Z' && typeof f[5]==='string' && f[5].length===64 && !/[^a-f0-9]/.test(f[5]) && typeof s==='string' && s.length===128 && !/[^a-f0-9]/.test(s) && typeof a==='string' && enc.encode(a).length<=4096 && Array.from(a).every(c=>c.length!==1 || c.charCodeAt(0)<0xd800 || c.charCodeAt(0)>0xdfff);
export async function verifyReceipt(fields,signature,artifact,subtle=globalThis.crypto?.subtle) {
  if(!valid(fields,signature,artifact)) return {verdict:'INVALID',schema:false,digest:null,signature:null,reason:'Malformed or unsupported synthetic receipt.'};
  if(!subtle) return {verdict:'UNKNOWN',schema:true,digest:null,signature:null,reason:'Secure Web Crypto is unavailable.'};
  let digest=null;
  try {
    digest=hex(await subtle.digest('SHA-256',enc.encode(artifact)))===fields[5];
    const key=await subtle.importKey('raw',unhex(PUBLIC_KEY),{name:'Ed25519'},false,['verify']);
    const signed=await subtle.verify({name:'Ed25519'},key,unhex(signature),enc.encode(JSON.stringify(fields)));
    return {verdict:digest&&signed?'VALID':'INVALID',schema:true,digest,signature:signed,reason:digest&&signed?'Synthetic artifact and signed fields match the pinned demo key.':'Artifact or signature does not match.'};
  } catch {
    return {verdict:digest===false?'INVALID':'UNKNOWN',schema:true,digest,signature:null,reason:'Ed25519 verification could not complete in this browser.'};
  }
}
