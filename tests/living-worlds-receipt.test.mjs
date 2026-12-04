import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {SAMPLE,verifyLivingWorlds} from '../public/living-worlds-receipt.js';
test('actual CI receipt verifies',async()=>assert.equal((await verifyLivingWorlds(SAMPLE.fields,SAMPLE.artifact,SAMPLE.signature,webcrypto.subtle)).verdict,'VALID'));
test('tampering fails closed',async()=>{const f=[...SAMPLE.fields];f[2]='PRODUCTION';for(const args of [[f,SAMPLE.artifact,SAMPLE.signature],[SAMPLE.fields,SAMPLE.artifact+'!',SAMPLE.signature],[SAMPLE.fields,SAMPLE.artifact,'0'.repeat(128)]])assert.equal((await verifyLivingWorlds(...args,webcrypto.subtle)).verdict,'INVALID');});
test('unavailable crypto is unknown',async()=>assert.equal((await verifyLivingWorlds(SAMPLE.fields,SAMPLE.artifact,SAMPLE.signature,null)).verdict,'UNKNOWN'));
test('sparse fields are rejected',async()=>assert.equal((await verifyLivingWorlds(new Array(6),SAMPLE.artifact,SAMPLE.signature,webcrypto.subtle)).verdict,'INVALID'));
test('unsupported simulation authority is invalid',async()=>{const modified=SAMPLE.artifact.replace('"E1","false","false"','"E5","true","true"');assert.notEqual(modified,SAMPLE.artifact);assert.equal((await verifyLivingWorlds(SAMPLE.fields,modified,SAMPLE.signature,webcrypto.subtle)).verdict,'INVALID');});
