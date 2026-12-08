// Bounded, declarative checkpoints; no storage, provider or execution authority.
import { exportApplication } from './orqevia-creation-engine.mjs';

export const MAX_VERSIONS = 10;
export const MAX_HISTORY_BYTES = 5 * 1024 * 1024;
const schema = 'orqevia.history.v1';
const fail = message => { throw new RangeError(message); };
const validId = value => typeof value === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(value);
const cleanLabel = value => {
  if (typeof value !== 'string' || !value.trim() || value.length > 80) fail('Invalid checkpoint label.');
  return value.trim();
};
const validTime = value => {
  if (typeof value !== 'string' || value.length !== 24 || !Number.isFinite(Date.parse(value)) ||
      new Date(value).toISOString() !== value) fail('Invalid checkpoint timestamp.');
  return value;
};
const cleanApplication = value => {
  if (!value || value.schema !== 'orqevia.application.v1') fail('Invalid checkpoint application.');
  return JSON.parse(exportApplication(value.spec, value.records));
};
export function createHistory(applicationId) {
  if (!validId(applicationId)) fail('Invalid application identity.');
  return {schema, applicationId, versions:[]};
}
export function validateHistory(history) {
  if (!history || history.schema !== schema || !validId(history.applicationId) ||
      !Array.isArray(history.versions) || history.versions.length > MAX_VERSIONS) fail('Invalid version history.');
  const ids = new Set();
  const versions = history.versions.map(version => {
    if (!version || !validId(version.id) || ids.has(version.id)) fail('Invalid or duplicate checkpoint ID.');
    ids.add(version.id);
    return {id:version.id,label:cleanLabel(version.label),createdAt:validTime(version.createdAt),
      application:cleanApplication(version.application)};
  });
  const template = versions[0]?.application.spec.template;
  if (versions.some(version => version.application.spec.template !== template)) fail('Checkpoint template mismatch.');
  return {schema,applicationId:history.applicationId,versions};
}
export function addCheckpoint(history, {id,label,createdAt,spec,records}) {
  const clean = validateHistory(history);
  if (clean.versions.length >= MAX_VERSIONS) fail('Version limit reached. Export history or explicitly delete a checkpoint first.');
  return validateHistory({...clean,versions:[...clean.versions,{id,label,createdAt,
    application:JSON.parse(exportApplication(spec,records))}]});
}
export function restoreCheckpoint(history,id) {
  const version = validateHistory(history).versions.find(item=>item.id===id);
  if (!version) fail('Checkpoint not found.');
  // A detached application copy. The caller must confirm any replacement.
  return {spec:version.application.spec,records:version.application.records};
}
export function deleteCheckpoint(history,id) {
  const clean = validateHistory(history);
  if (!clean.versions.some(version=>version.id===id)) fail('Checkpoint not found.');
  return {...clean,versions:clean.versions.filter(version=>version.id!==id)};
}
export function exportHistory(history) {
  const raw = JSON.stringify(validateHistory(history),null,2)+'\n';
  if (new TextEncoder().encode(raw).length > MAX_HISTORY_BYTES) fail('Version archive exceeds the 5 MiB limit.');
  return raw;
}
export function importHistory(raw) {
  if (typeof raw !== 'string' || raw.length > MAX_HISTORY_BYTES ||
      new TextEncoder().encode(raw).length > MAX_HISTORY_BYTES) fail('Version archive exceeds the 5 MiB limit.');
  let parsed;
  try { parsed=JSON.parse(raw); } catch { fail('Version archive is not valid JSON.'); }
  return validateHistory(parsed);
}
