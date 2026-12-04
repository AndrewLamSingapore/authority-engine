import { verifyPinnedSyntheticReceipt } from './shared-synthetic-receipt.js';
// Dated synthetic vector from ORQEVIA Actions run 47294327220. No production trust.
export const SAMPLE = Object.freeze({fields:Object.freeze(["orqevia.maxwell.synthetic-receipt.v1","fixed-workload-001","SYNTHETIC_ONLY","read-only-educational-estimator","50a07f7d538092b3af882f88ac42c870de801756","b4db7b08b8bec32f729cd895b27729824565c4025526848e9d1ad60ef342ecb0"]),artifact:"[\"maxwell.synthetic-workload.v1\",\"unstuff\",\"40ft\",\"700\",\"1\",\"5\",\"false\",\"10.750\",\"2.5\",\"12.5\"]",signature:'af9be94e9390b4e34eef727e8101df9ae8c7f79dc15cb2172e0e4382acfb2e03b6f88d1a0dae11980ebc2442f1468cd0a4c4443bc5d4df9cf212c316f63c7403',key:'de30fdf18a808f9da7d9c2e55672aaf8d4f594c6ad3168e771827e1cd1ee30e9'});
export async function verifyMaxwell(fields, artifact, signature, subtle=globalThis.crypto?.subtle) {
  return verifyPinnedSyntheticReceipt(SAMPLE, "workload", fields, artifact, signature, subtle);
}
