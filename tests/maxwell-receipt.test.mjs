import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {SAMPLE,verifyMaxwell} from '../public/maxwell-receipt.js';
test('actual CI receipt verifies',async()=>assert.equal((await verifyMaxwell(SAMPLE.fields,SAMPLE.artifact,SAMPLE.signature,webcrypto.subtle)).verdict,'VALID'));
test('tampering fails closed',async()=>{const f=[...SAMPLE.fields];f[2]='PRODUCTION';for(const args of [[f,SAMPLE.artifact,SAMPLE.signature],[SAMPLE.fields,SAMPLE.artifact+'!',SAMPLE.signature],[SAMPLE.fields,SAMPLE.artifact,'0'.repeat(128)]])assert.equal((await verifyMaxwell(...args,webcrypto.subtle)).verdict,'INVALID');});
test('unavailable crypto is unknown',async()=>assert.equal((await verifyMaxwell(SAMPLE.fields,SAMPLE.artifact,SAMPLE.signature,null)).verdict,'UNKNOWN'));
