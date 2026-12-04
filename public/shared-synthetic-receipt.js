// Common verifier for immutable, six-field synthetic fixtures only.
// This is not the separate thirteen-field Trust Fabric protocol or a production trust root.
const encoder = new TextEncoder();
const hex = bytes => Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
const unhex = value => Uint8Array.from(value.match(/../g), byte => parseInt(byte, 16));
const exactHex = (value, length) => typeof value === 'string' && value.length === length && !/[^a-f0-9]/.test(value);
const invalid = reason => ({ verdict: 'INVALID', reason });
const unknown = reason => ({ verdict: 'UNKNOWN', reason });

export async function verifyPinnedSyntheticReceipt(sample, label, fields, artifact, signature, subtle=globalThis.crypto?.subtle) {
  // Iterate the pinned fields, not the supplied array: sparse arrays must fail.
  // Snapshot accepted values before awaiting crypto to avoid mutation races.
  if (!Array.isArray(fields) || fields.length !== 6 ||
      !sample.fields.every((value, index) => Object.hasOwn(fields, index) && fields[index] === value) ||
      typeof artifact !== 'string' || artifact.length > 4096 || !exactHex(signature, 128)) {
    return invalid('Outside fixed synthetic receipt scope or malformed input.');
  }
  if (artifact !== sample.artifact) return invalid('Artifact differs from the pinned canonical ' + label + ' bytes.');
  if (!subtle) return unknown('Secure Web Crypto unavailable.');
  const signedBytes = encoder.encode(JSON.stringify(sample.fields));
  const artifactBytes = encoder.encode(artifact);
  const signatureBytes = unhex(signature);
  try {
    const digest = hex(await subtle.digest('SHA-256', artifactBytes));
    if (digest !== sample.fields[5]) return invalid('Artifact SHA-256 mismatch.');
    const pub = await subtle.importKey('raw', unhex(sample.key), {name:'Ed25519'}, false, ['verify']);
    const valid = await subtle.verify({name:'Ed25519'}, pub, signatureBytes, signedBytes);
    return valid ? {verdict:'VALID', reason:'Canonical ' + label + ' and receipt signature match the pinned demonstration key.'} :
      invalid('Signature verification failed.');
  } catch {
    return unknown('Ed25519 verification could not complete in this browser.');
  }
}
