// Dated synthetic vector from ORQEVIA Actions run 47298938593. No production trust.
export const SAMPLE = Object.freeze({fields:Object.freeze(["orqevia.portal.synthetic-receipt.v1","fixed-research-snapshot-001","SYNTHETIC_ONLY","read-only-research-provenance","192be83268dc72d6f686e3570e3d400fc2df0ec8","82d420782f390965fbfcfa9267fac6622c1f4e3dabff3662bbcdf864ca1da021"]),artifact:"{\"artifact\":{\"evidence_level\":\"CONCEPTUAL-INFERENCE\",\"id\":\"synthetic-portal-001\",\"lifecycle\":[{\"evidence_basis\":\"AI-GENERATED-HYPOTHESIS\"}],\"provenance\":\"Invented offline fixture; no external observation.\",\"status\":\"EXPLORING\",\"title\":\"Synthetic research hypothesis\"},\"artifact_id\":\"synthetic-portal-001\",\"digest\":{\"algorithm\":\"SHA-256\",\"canonical_encoding\":\"portal-canonical-json-v1\",\"value\":\"bea95c8be6120872a700c3b6f7288f241e04a6f0c9c41fdc186fa89545b93a40\"},\"export_mode\":\"LOCAL_USER_INITIATED\",\"exported_at_utc\":\"2026-12-04T00:00:00.000Z\",\"notice\":\"This snapshot preserves the exact displayed artifact. Its digest detects byte-level semantic changes; it does not promote a claim or prove historical truth.\",\"provenance\":\"Invented offline fixture; no external observation.\",\"qualification_status\":\"CONCEPTUAL-INFERENCE\",\"schema_version\":\"portal-artifact-snapshot-v1\",\"uncertainty_labels\":[\"CONCEPTUAL-INFERENCE\",\"EXPLORING\",\"AI-GENERATED-HYPOTHESIS\"]}",signature:'0cc960c7ae5a60473ade8cb23613e83c0eaed83cdfb03cf213039c43415ec9100d7898eacee510148909b101d524a8b3f15caf105fa87d2cce7ee8a322fa3406',key:'1ffd6cfb92e31e1084cdda8ae4ce248418558636d4ca14a6ece6be3da79ebeb3'});
const enc=new TextEncoder();
const hex=bytes=>Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
const unhex=value=>Uint8Array.from(value.match(/../g),x=>parseInt(x,16));
export async function verifyPortal(fields,artifact,signature,subtle=globalThis.crypto?.subtle){
  if(!Array.isArray(fields)||fields.length!==6||!SAMPLE.fields.every((x,i)=>x===fields[i])||typeof artifact!=='string'||artifact.length>4096||typeof signature!=='string'||signature.length!==128||/[^a-f0-9]/.test(signature))return {verdict:'INVALID',reason:'Outside fixed synthetic receipt scope or malformed input.'};
  if(artifact!==SAMPLE.artifact)return {verdict:'INVALID',reason:'Artifact differs from the pinned canonical research snapshot bytes.'};
  if(!subtle)return {verdict:'UNKNOWN',reason:'Secure Web Crypto unavailable.'};
  try{
    const digest=hex(await subtle.digest('SHA-256',enc.encode(artifact)));
    if(digest!==fields[5])return {verdict:'INVALID',reason:'Artifact SHA-256 mismatch.'};
    const pub=await subtle.importKey('raw',unhex(SAMPLE.key),{name:'Ed25519'},false,['verify']);
    const signed=await subtle.verify({name:'Ed25519'},pub,unhex(signature),enc.encode(JSON.stringify(fields)));
    return signed?{verdict:'VALID',reason:'Canonical research snapshot and receipt signature match the pinned demonstration key.'}:{verdict:'INVALID',reason:'Signature verification failed.'};
  }catch{return {verdict:'UNKNOWN',reason:'Ed25519 verification could not complete in this browser.'};}
}
