import { exportApplication, importApplication } from './orqevia-creation-engine.mjs';

// Explicitly opted-in, unencrypted single-browser storage. No customer identity or cloud sync.
export const DEVICE_APPLICATION_KEY = 'orqevia.creation.application.v1';
export function readDeviceApplication(storage) {
  const raw = storage.getItem(DEVICE_APPLICATION_KEY);
  if (raw === null) return {raw:null,application:null};
  return {raw,application:importApplication(raw)};
}
function requireExpected(storage,expected) {
  if (storage.getItem(DEVICE_APPLICATION_KEY) !== expected) {
    throw new Error('Saved copy changed in another tab. Export your work and reload before saving again.');
  }
}
export function saveDeviceApplication(storage, expected, spec, records) {
  const raw = exportApplication(spec,records);
  // Round-trip validation before writing; no implicit acceptance of unknown data.
  importApplication(raw);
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
