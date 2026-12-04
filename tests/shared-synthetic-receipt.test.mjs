import test from 'node:test';
import assert from 'node:assert/strict';
import { webcrypto, createHash } from 'node:crypto';
import {SAMPLE as s0, verifyMaxwell} from '../public/maxwell-receipt.js';
import {SAMPLE as s1, verifyVelyqua} from '../public/velyqua-receipt.js';
import {SAMPLE as s2, verifyPortal} from '../public/portal-receipt.js';
import {SAMPLE as s3, verifyGenesis} from '../public/genesis-receipt.js';
import {SAMPLE as s4, verifyLivingWorlds} from '../public/living-worlds-receipt.js';
const vectors=[["maxwell",s0,verifyMaxwell],["velyqua",s1,verifyVelyqua],["portal",s2,verifyPortal],["genesis",s3,verifyGenesis],["living-worlds",s4,verifyLivingWorlds]];
for (const [name,sample,verify] of vectors) {
  test(name+' immutable vector and scope checks',async()=>{
    const run=(f=sample.fields,a=sample.artifact,s=sample.signature,c=webcrypto.subtle)=>verify(f,a,s,c);
    assert.equal(createHash('sha256').update(sample.artifact).digest('hex'),sample.fields[5]);
    assert.equal((await run()).verdict,'VALID');
    assert.equal((await run(new Array(6))).verdict,'INVALID');
    const holes=[...sample.fields];delete holes[3];
    assert.equal((await run(holes)).verdict,'INVALID');
    const prototypeFields=Object.create(Array.prototype);Object.defineProperty(prototypeFields,'3',{value:sample.fields[3]});
    Object.setPrototypeOf(holes,prototypeFields);
    assert.equal((await run(holes)).verdict,'INVALID');
    for(let i=0;i<6;i++){const changed=[...sample.fields];changed[i]='changed';assert.equal((await run(changed)).verdict,'INVALID');}
    assert.equal((await run(sample.fields,sample.artifact+'!')).verdict,'INVALID');
    assert.equal((await run(sample.fields,sample.artifact,'0'.repeat(128))).verdict,'INVALID');
    assert.equal((await run(sample.fields,sample.artifact,sample.signature+'\n')).verdict,'INVALID');
    assert.equal((await run(sample.fields,sample.artifact,sample.signature,null)).verdict,'UNKNOWN');
    for(const [otherName,other] of vectors)if(otherName!==name)assert.equal((await run(other.fields,other.artifact,other.signature)).verdict,'INVALID');
  });
  test(name+' accepted fields are snapshotted across async boundary',async()=>{
    const fields=[...sample.fields];
    const result=verify(fields,sample.artifact,sample.signature,webcrypto.subtle);
    fields[0]='changed after invocation';
    assert.equal((await result).verdict,'VALID');
  });
}
