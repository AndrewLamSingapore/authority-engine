import {SAMPLE,verifyGenesis} from './genesis-receipt.js';
const by=id=>document.getElementById(id);
let epoch=0;
function load(mode='valid'){
  epoch++;
  const fields=[...SAMPLE.fields];
  if(mode==='scope')fields[2]='PRODUCTION';
  by('artifact-data').value=mode==='interpretation'?SAMPLE.artifact.replace("Exploratory numerical comparison only; no inference of intention, lost civilisation or statistical significance.",'Proven historical intention'):SAMPLE.artifact+(mode==='artifact'?'!':'');
  by('receipt').value=JSON.stringify(fields,null,2);
  by('signature-data').value=mode==='signature'?(SAMPLE.signature[0]==='a'?'b':'a')+SAMPLE.signature.slice(1):SAMPLE.signature;
  by('verdict').textContent='Ready to verify';
  by('reason').textContent='Choose Verify receipt.';
  by('verify').disabled=false;
}
for(const mode of ['valid','artifact','scope','signature','interpretation'])by(mode).addEventListener('click',()=>load(mode));
by('verify').addEventListener('click',async()=>{
  const ticket=++epoch;by('verify').disabled=true;
  by('verdict').textContent='Verifying…';
  const result=await verifyGenesis(JSON.parse(by('receipt').value),by('artifact-data').value,by('signature-data').value);
  if(ticket!==epoch)return;
  by('verdict').textContent=result.verdict;by('reason').textContent=result.reason;by('verify').disabled=false;
});
load();
