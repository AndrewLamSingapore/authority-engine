import {SAMPLE,verifyLivingWorlds} from './living-worlds-receipt.js';
const by=id=>document.getElementById(id);
let epoch=0;
function load(mode='valid'){
  epoch++;
  const fields=[...SAMPLE.fields];
  if(mode==='scope')fields[2]='PRODUCTION';
  by('artifact-data').value=mode==='authority'?SAMPLE.artifact.replace('"E1","false","false"','"E5","true","true"'):SAMPLE.artifact+(mode==='artifact'?'!':'');
  by('receipt').value=JSON.stringify(fields,null,2);
  by('signature-data').value=mode==='signature'?(SAMPLE.signature[0]==='a'?'b':'a')+SAMPLE.signature.slice(1):SAMPLE.signature;
  by('verdict').textContent='Ready to verify';
  by('reason').textContent='Choose Verify receipt.';
  by('verify').disabled=false;
}
for(const mode of ['valid','artifact','scope','signature','authority'])by(mode).addEventListener('click',()=>load(mode));
by('verify').addEventListener('click',async()=>{
  const ticket=++epoch;by('verify').disabled=true;
  by('verdict').textContent='Verifying…';
  const result=await verifyLivingWorlds(JSON.parse(by('receipt').value),by('artifact-data').value,by('signature-data').value);
  if(ticket!==epoch)return;
  by('verdict').textContent=result.verdict;by('reason').textContent=result.reason;by('verify').disabled=false;
});
load();
