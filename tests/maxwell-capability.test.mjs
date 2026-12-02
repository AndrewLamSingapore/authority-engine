import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Maxwell printable company statement includes confirmed scope and privacy boundaries',()=>{
 const html=read('public/maxwell-capability.html'),page=read('src/pages/MaxwellExcel.jsx');
 for(const value of ['202441264C','8 October 2024','391 anonymised container jobs','7 reporting periods','20ft and 40ft','+6594452260','maxwell1008acc@gmail.com','documented publication permission','not named customers','No fixed rates','@media print','window.print()','/contact?source=maxwell-excel'])assert.ok(html.includes(value),value);
 assert.match(page,/href="\/maxwell-capability.html"/);
 assert.doesNotMatch(html,/localStorage|sessionStorage|fetch\(/);
});
test('internal workflow is explicitly not a deployed CRM',()=>{
 const doc=read('docs/MAXWELL-COMMERCIAL-READINESS-V2.md');
 assert.match(doc,/not a deployed CRM/);
 assert.match(doc,/access-controlled business workspace/);
 assert.match(doc,/never promote its output automatically to a quotation/);
 assert.match(doc,/without submitting real customer messages/);
});
