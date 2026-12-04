import { verifyPinnedSyntheticReceipt } from './shared-synthetic-receipt.js';
// Dated synthetic vector from ORQEVIA Actions run 47299747905. No production trust.
export const SAMPLE = Object.freeze({fields:Object.freeze(["orqevia.genesis.synthetic-receipt.v1","fixed-scale-experiment-001","SYNTHETIC_ONLY","read-only-numerical-experiment","0282dd1166621aef59b505a3a533113fdebd0758","175613436cb503fc1ec9f6a61df56315697c0b0b1456bde99cbf6bb62dc95244"]),artifact:"[\"genesis.synthetic-experiment.v1\",\"100\",\"200\",\"1000\",\"100\",\"800\",\"Exploratory numerical comparison only; no inference of intention, lost civilisation or statistical significance.\"]",signature:'c835bfdc47c71676165a57e8322fc14cfc5e4420acceba62daba82593350b2cf424cb569a4c24ea9a3b2457999e35f18b83410db3b023d01d970654386e16a06',key:'12a77c81dfaf40f16695f34a2e48080a08804d40744f6756a0d16c775cc43a51'});
export async function verifyGenesis(fields, artifact, signature, subtle=globalThis.crypto?.subtle) {
  return verifyPinnedSyntheticReceipt(SAMPLE, "numerical experiment", fields, artifact, signature, subtle);
}
