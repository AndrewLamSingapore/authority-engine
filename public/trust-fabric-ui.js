import { SAMPLE, verifyReceipt } from './trust-fabric.js';
const by=id=>document.getElementById(id);
const artifact=by('artifact'),receipt=by('receipt'),signature=by('signature'),verify=by('verify');
let epoch=0;
const mark=v=>v===null?'Not established':v?'PASS':'FAIL';
function resetResult(){epoch++;verify.disabled=false;by('verdict').textContent='Ready to verify';by('reason').textContent='Inputs changed. Verify again.';for(const id of ['schema','digest','signed'])by(id).textContent='Not checked';}
function load(mode='valid'){const f=[...SAMPLE.fields];artifact.value=SAMPLE.artifact;signature.value=SAMPLE.signature;if(mode==='artifact')artifact.value+=' Modified.';if(mode==='receipt')f[1]='synthetic-demo-tampered';if(mode==='signature')signature.value=(SAMPLE.signature[0]==='a'?'b':'a')+SAMPLE.signature.slice(1);receipt.value=JSON.stringify(f,null,2);resetResult();}
by('sample').addEventListener('click',()=>load());by('tamper-artifact').addEventListener('click',()=>load('artifact'));by('tamper-receipt').addEventListener('click',()=>load('receipt'));by('tamper-signature').addEventListener('click',()=>load('signature'));
for(const el of [artifact,receipt,signature])el.addEventListener('input',resetResult);
verify.addEventListener('click',async()=>{const ticket=++epoch;verify.disabled=true;by('verdict').textContent='Verifying…';let f=null;try{if(receipt.value.length<=2048)f=JSON.parse(receipt.value)}catch{ /* invalid input is handled by the verifier */ }const result=await verifyReceipt(f,signature.value,artifact.value);if(ticket!==epoch)return;by('verdict').textContent=result.verdict;by('reason').textContent=result.reason;by('schema').textContent=mark(result.schema);by('digest').textContent=mark(result.digest);by('signed').textContent=mark(result.signature);verify.disabled=false;});
load();
