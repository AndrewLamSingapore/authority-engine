import { verifyPinnedSyntheticReceipt } from './shared-synthetic-receipt.js';
// Dated synthetic vector from ORQEVIA Actions run 47300614706. No production trust.
export const SAMPLE = Object.freeze({fields:Object.freeze(["orqevia.living-worlds.synthetic-receipt.v1","fixed-simulation-001","SYNTHETIC_ONLY","read-only-deterministic-simulation","aaf25c87c81ae0b135aa0afdf089f037e53bef7b","11dee068da14bede52faeec1e01a2cdeac365a40eda12d63c847dfc2b347ffac"]),artifact:"[\"living-worlds.synthetic-simulation.v1\",\"synthetic-interop-001\",\"16\",\"10\",\"2\",\"1\",\"68719476736\",\"721798014688\",\"611758836000\",\"729274281760\",\"783660835360\",\"578169633184\",\"843592432928\",\"E1\",\"false\",\"false\"]",signature:'aa3ec913b2c64e32b78cf8f50563e1a7a30962b52bbfdbbfa88f55c8c96fbf38a2dc3835bad7807d516d3b9b188ff4923186982dead14e4149294c804a18620f',key:'d49ed655127204158c30e08e889d820665b23a6a55eda96f5f4969be4fbe5408'});
export async function verifyLivingWorlds(fields, artifact, signature, subtle=globalThis.crypto?.subtle) {
  return verifyPinnedSyntheticReceipt(SAMPLE, "simulation", fields, artifact, signature, subtle);
}
