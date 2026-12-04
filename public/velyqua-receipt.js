import { verifyPinnedSyntheticReceipt } from './shared-synthetic-receipt.js';
// Dated synthetic vector from ORQEVIA Actions run 47297897581. No production trust.
export const SAMPLE = Object.freeze({fields:Object.freeze(["orqevia.velyqua.synthetic-receipt.v1","fixed-bench-frame-001","SYNTHETIC_ONLY","read-only-acquisition-integrity","b676a77e46fb28f6af559175d2edd741ef6d9a08","61400395878ac80829248f789a378c72fd48c9c367076b1c6d9936d39c1fe57c"]),artifact:"[\"velyqua.synthetic-acquisition.v1\",\"010304002a0100da6b\",\"42\",\"256\",\"8217fa9e1e1d4af45def3bc14dbd8e03968e702cb52ddd76f842940a8ca13a6d\",\"9\",\"synthetic-capture-001\",\"synthetic-attempt-001\",\"synthetic-bench\"]",signature:'5b5c875014d000df8a5f45e59c80b9819c5125fc83ba6be523f3637350520e4cfb6d3bffcfc23a13c989500c92310bd09a8a826a51ead280d7069274aa00d20d',key:'c3e5919704add8f684f3bf251032cd36bc92c9c25b9ed6b0cdf2f07ef3e24658'});
export async function verifyVelyqua(fields, artifact, signature, subtle=globalThis.crypto?.subtle) {
  return verifyPinnedSyntheticReceipt(SAMPLE, "acquisition", fields, artifact, signature, subtle);
}
