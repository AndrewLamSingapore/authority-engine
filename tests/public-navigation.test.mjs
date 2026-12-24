import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { projects } from '../src/data/projects.js';

const read = path => readFileSync(new URL('../'+path, import.meta.url),'utf8');
const profiles = JSON.parse(read('src/data/repository-profiles.json'));

test('one public repository directory with ten distinct source destinations', () => {
  assert.equal(profiles.length,10);
  assert.equal(new Set(profiles.map(p=>p.repository)).size,10);
  for(const p of profiles) assert.equal(p.repository,'https://github.com/AndrewLamSingapore/'+p.slug);
  const home=read('src/v2/pages/HomeV2.jsx');
  const about=read('src/v2/pages/AboutV2.jsx');
  assert.equal((home.match(/<RepositoryDirectory \/>/g)||[]).length,1);
  assert.doesNotMatch(about,/<RepositoryDirectory\b/);
  assert.match(about,/id="repositories"[^\n]+\/#repositories/);
  assert.match(home,/className="v2-metric-link" href="#repositories"/);
  assert.match(home,/View all \$\{repositoryProfiles.length\} repositories/);
  assert.match(home,/products.map\(/);
  assert.match(home,/Public projects are not necessarily fully qualified products or verified integrations/);
  for(const project of projects) assert.ok(profiles.some(p=>p.details===project.path),project.path);
  const directory=read('src/v2/components/RepositoryDirectory.jsx');
  assert.match(directory,/href=\{repository\}/);
  assert.match(directory,/Inspect GitHub source: \$\{name\}/);
  const shell=read('src/v2/components/V2Shell.jsx');
  assert.match(shell,/href="#greater-vision"/);
  assert.match(shell,/to="\/#repositories"/);
  assert.doesNotMatch(shell,/insightsCaseStudies/);
  assert.match(read('public/ecosystem-architecture.html'),/href="\/#repositories"/);
  assert.match(read('src/pages/DocumentaryPlayer.jsx'),/href="\/watch-beyond-boundaries\.html"/);
});
