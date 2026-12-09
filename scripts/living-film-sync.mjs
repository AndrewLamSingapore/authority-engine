// LF-002: read-only public GitHub evidence inventory. No film/publication writes.
import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const OWNER = 'AndrewLamSingapore';
const SHA = /^[a-f0-9]{40}$/;
const NAME = /^[A-Za-z0-9_.-]+$/;
const validName = (s) => typeof s === 'string' && NAME.test(s) && s !== '.' && s !== '..';
const byName = (a,b) => a.repository < b.repository ? -1 : a.repository > b.repository ? 1 : 0;

export async function github(path) {
  const response = await fetch('https://api.github.com' + path, {
    headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28',
      ...(process.env.GH_TOKEN ? { Authorization: 'Bearer ' + process.env.GH_TOKEN } : {}) },
    redirect: 'error', signal: AbortSignal.timeout(30000)
  });
  if (!response.ok) throw new Error('GitHub HTTP ' + response.status + ' for ' + path);
  return response.json();
}

export function validateSnapshot(snapshot) {
  if (snapshot?.schema !== 1 || snapshot.owner !== OWNER || !Array.isArray(snapshot.repositories))
    throw new Error('Invalid snapshot');
  const seen = new Set();
  for (const r of snapshot.repositories) {
    if (!validName(r.repository) || seen.has(r.repository.toLowerCase()) ||
        !SHA.test(r.sha) || typeof r.branch !== 'string' || !r.branch ||
        typeof r.archived !== 'boolean')
      throw new Error('Invalid repository record');
    seen.add(r.repository.toLowerCase());
  }
  if (!seen.has('authority-engine')) throw new Error('Authority Engine missing from inventory');
  return snapshot;
}

export async function collect(get = github) {
  const repositories = [];
  for (let page = 1; ; page++) {
    if (page > 100) throw new Error('Inventory pagination limit reached');
    const rows = await get('/users/' + OWNER + '/repos?type=owner&per_page=100&page=' + page);
    if (!Array.isArray(rows)) throw new Error('Invalid inventory page');
    for (const row of rows) {
      // Never read private repositories, collaborator repositories or arbitrary URLs.
      if (row.private !== false || row.owner?.login?.toLowerCase() !== OWNER.toLowerCase()) continue;
      if (!validName(row.name) || typeof row.default_branch !== 'string' || !row.default_branch)
        throw new Error('Invalid public repository metadata');
      const head = await get('/repos/' + OWNER + '/' + encodeURIComponent(row.name) +
        '/branches/' + encodeURIComponent(row.default_branch));
      const sha = head?.commit?.sha;
      if (!SHA.test(sha)) throw new Error('Invalid head for ' + row.name);
      repositories.push({ repository: row.name, branch: row.default_branch, sha, archived: row.archived === true });
    }
    if (rows.length < 100) break;
  }
  return validateSnapshot({ schema: 1, owner: OWNER, repositories: repositories.sort(byName) });
}

export function diff(previous, current) {
  validateSnapshot(current);
  if (previous) validateSnapshot(previous);
  const old = new Map((previous?.repositories ?? []).map(r => [r.repository, r]));
  const changes = [];
  for (const r of current.repositories) {
    const before = old.get(r.repository);
    old.delete(r.repository);
    if (!before || before.sha !== r.sha || before.branch !== r.branch || before.archived !== r.archived)
      changes.push({ repository: r.repository, type: !previous ? 'baseline' : !before ? 'discovered' : 'changed',
        previous: before ?? null, current: r,
        evidence_url: 'https://github.com/' + OWNER + '/' + r.repository + '/commit/' + r.sha,
        classification: 'source-observed', editorial_status: 'review-required' });
  }
  for (const r of old.values()) changes.push({repository:r.repository,type:'no-longer-observed',
    previous:r,current:null,evidence_url:null,classification:'source-observed',editorial_status:'review-required'});
  return { schema:1, owner:OWNER, baseline:!previous, changes:changes.sort(byName),
    publication_authorized:false, note:'A source change is not a completed achievement, deployment or validated outcome.' };
}

async function main() {
  const [previousPath, outputPath] = process.argv.slice(2);
  if (!previousPath || !outputPath) throw new Error('Usage: node scripts/living-film-sync.mjs <previous.json|--bootstrap> <output-directory>');
  const previous = previousPath === '--bootstrap' ? null : validateSnapshot(JSON.parse(await readFile(previousPath, 'utf8')));
  const current = await collect();
  const output = resolve(outputPath);
  await mkdir(output, { recursive: true });
  for (const [name, value] of [['snapshot.json',current], ['changes.json',diff(previous,current)]]) {
    const target = resolve(output,name);
    await mkdir(dirname(target), {recursive:true});
    await writeFile(target + '.tmp', JSON.stringify(value,null,2)+'\n');
    await rename(target + '.tmp',target);
  }
  console.log('Observed ' + current.repositories.length + ' public repositories; ' + diff(previous,current).changes.length + ' review candidates.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
