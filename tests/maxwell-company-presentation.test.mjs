import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
const page = read('src/pages/MaxwellExcel.jsx');
const clients = read('src/components/MaxwellClientsPartners.jsx');

test('Maxwell company navigation exposes the services, clients and quotation pathways',()=>{
  assert.match(page,/aria-label=\{t\("Maxwell company navigation"\)\}/);
  assert.match(page,/"Maxwell company navigation": "Maxwell 公司导航"/);
  assert.match(page,/to=\{contactUrl\('maxwell-excel'\)\}/);
  assert.match(page,/const contactUrl = source => '\/contact\?source=' \+ source \+ \(zh \? '&lang=zh-CN' : ''\)/);
  for(const id of ['maxwell-home','maxwell-company','maxwell-services','maxwell-approach']){
    assert.ok(page.includes('href="#'+id+'"'));
    assert.ok(page.includes('id="'+id+'"'));
  }
  assert.match(page,/href="#maxwell-clients-partners"/);
  assert.match(clients,/id="maxwell-clients-partners"/);
  assert.match(page,/<MaxwellClientsPartners \/>/);
  assert.ok(page.indexOf('<MaxwellClientsPartners />')<page.indexOf('<MaxwellToolkitDemo />'));
  assert.ok(clients.includes("to={'/contact?source=maxwell-excel'+(zh?'&lang=zh-CN':'')}"));
  assert.match(clients,/href="tel:\+6594452260"/);
});
test('client references require permission and evidence is not customer endorsement',()=>{
  assert.match(clients,/not a list of existing customers or endorsements/);
  assert.match(clients,/without documented permission/);
  assert.match(clients,/not customer count, satisfaction, capacity or delivery performance/);
  assert.match(clients,/391/);
  assert.match(clients,/20ft \/ 40ft/);
  assert.match(clients,/\/evidence\?grade=real/);
  assert.match(page,/202441264C/);
  assert.match(page,/not a claim that Maxwell currently delivers a commercial AI product/);
});
