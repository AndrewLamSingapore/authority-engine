import { exportApplication, importApplication, MAX_APPLICATION_FILE_BYTES } from './orqevia-creation-engine.mjs';

import { validateHistory, MAX_HISTORY_BYTES } from './orqevia-version-history.mjs';

function validateDeviceCopy(raw) {
  if (typeof raw !== 'string' || raw.length > MAX_HISTORY_BYTES + MAX_APPLICATION_FILE_BYTES ||
      new TextEncoder().encode(raw).length > MAX_HISTORY_BYTES + MAX_APPLICATION_FILE_BYTES) throw new Error('Device copy exceeds its size limit.');
  const parsed=JSON.parse(raw);
  if (!parsed || !Object.hasOwn(parsed,'history')) return importApplication(raw);
  const application=importApplication(JSON.stringify({schema:parsed.schema,spec:parsed.spec,records:parsed.records}));
  const history=validateHistory(parsed.history);
  if(history.versions.some(version=>version.application.spec.template!==application.spec.template)) throw new Error('Saved checkpoint template mismatch.');
  return {...application,history};
}

// Explicitly opted-in, unencrypted single-browser storage. No customer identity or cloud sync.
export const DEVICE_APPLICATION_KEY = 'orqevia.creation.application.v1';
export function readDeviceApplication(storage) {
  const raw = storage.getItem(DEVICE_APPLICATION_KEY);
  if (raw === null) return {raw:null,application:null};
  return {raw,application:validateDeviceCopy(raw)};
}
function requireExpected(storage,expected) {
  if (storage.getItem(DEVICE_APPLICATION_KEY) !== expected) {
    throw new Error('Saved copy changed in another tab. Export your work and reload before saving again.');
  }
}
export function saveDeviceApplication(storage, expected, spec, records, history) {
  const application=exportApplication(spec,records);
  const raw=history===undefined?application:JSON.stringify({...JSON.parse(application),history:validateHistory(history)});
  // Round-trip validation before writing; no implicit acceptance of unknown data.
  validateDeviceCopy(raw);
  requireExpected(storage,expected);
  storage.setItem(DEVICE_APPLICATION_KEY,raw);
  if (storage.getItem(DEVICE_APPLICATION_KEY) !== raw) throw new Error('Device save could not be verified.');
  return raw;
}
export function clearDeviceApplication(storage,expected) {
  requireExpected(storage,expected);
  storage.removeItem(DEVICE_APPLICATION_KEY);
  if (storage.getItem(DEVICE_APPLICATION_KEY) !== null) throw new Error('Device removal could not be verified.');
}
