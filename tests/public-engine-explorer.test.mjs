import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const profiles=JSON.parse(readFileSync(new URL('../src/data/repository-profiles.json',import.meta.url),'utf8'));
const directory=readFileSync(new URL('../src/v2/components/RepositoryDirectory.jsx',import.meta.url),'utf8');
const cinematic=readFileSync(new URL('../src/pages/CinematicShowcase.jsx',import.meta.url),'utf8');
test('all ten repositories expose ordered public engine explanations and source links',()=>{
  assert.deepEqual(profiles.map(p=>p.slug),['maxwell-operations-toolkit','lam-flask-portfolio','velyqua','velyqua-website','orqevia','the-portal','living-worlds','sky-tablet','authority-engine','AndrewLamSingapore']);
  for(const p of profiles){
    assert.equal(p.repository,'https://github.com/AndrewLamSingapore/'+p.slug);
    for(const field of ['input','logic','boundary','source','guide','ref']) assert.ok(p.engine[field]?.length>0,p.slug+': '+field);
    for(const field of ['source','guide','ref']) assert.doesNotMatch(p.engine[field],/https?:|\.\.|[?#]/);
    assert.ok(p.displayDescription);
  }
  assert.match(directory,/<details/); assert.match(directory,/<summary>Inspect the engine and decision logic/);
  assert.match(directory,/engine\.boundary/); assert.match(directory,/Inspect test history/);
  assert.match(cinematic,/living between Singapore and China/); assert.match(cinematic,/\/about#repositories/);
});
