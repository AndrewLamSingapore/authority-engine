// LF-003: deterministic editorial planning, not a publication authority.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { validateSnapshot, diff, github } from './living-film-sync.mjs';

const OWNER='AndrewLamSingapore';
const shaPattern=/^[a-f0-9]{40}$/;
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const SCENES=[
  {id:'opening', repositories:[], purpose:'Observe, learn and build: one continuous journey.'},
  {id:'operations',repositories:['maxwell-operations-toolkit'],purpose:'Practical operational questions and applied learning.'},
  {id:'learning',repositories:['lam-flask-portfolio'],purpose:'Learning through implementation and testing, not certification claims.'},
  {id:'living-water',repositories:['velyqua','velyqua-website'],purpose:'Observe living water; distinguish software from unvalidated sensing.'},
  {id:'accountable-intelligence',repositories:['orqevia'],purpose:'Governed intelligence; distinguish source from protected runtime.'},
  {id:'discovery',repositories:['the-portal'],purpose:'Explore competing hypotheses, not established discoveries.'},
  {id:'imagined-worlds',repositories:['living-worlds'],purpose:'Explore choice and narrative; distinguish practice from hosted persistence.'},
  {id:'genesis',repositories:['sky-tablet'],purpose:'Explore history and research without claims of scientific discovery.'},
  {id:'continuity',repositories:['authority-engine','AndrewLamSingapore'],purpose:'Connect the work, public evidence and future questions.'},
  {id:'closing',repositories:[],purpose:'Invite examination of evidence and collaboration.'}
];
export const sceneIds=SCENES.map(s=>s.id);
const mapped=new Set(SCENES.flatMap(s=>s.repositories));
function sameRepository(a,b){return a.toLowerCase()===b.toLowerCase()}

export async function verifySource(record,get=github){
  if(!record||!shaPattern.test(record.sha)||!/^[-A-Za-z0-9_.]+$/.test(record.repository)||['.','..'].includes(record.repository))throw Error('Invalid source record');
  const repo='/repos/'+OWNER+'/'+encodeURIComponent(record.repository);
  const metadata=await get(repo);
  if(metadata?.private!==false||metadata.owner?.login?.toLowerCase()!==OWNER.toLowerCase()||!sameRepository(metadata.name||'',record.repository))throw Error('Repository is not verified public owner source');
  const commit=await get(repo+'/commits/'+record.sha);
  if(commit?.sha!==record.sha)throw Error('Commit mismatch');
  // Read exact-revision CI. An empty list or inaccessible API is never success.
  const result=await get(repo+'/actions/runs?head_sha='+record.sha+'&per_page=100');
  if(!Array.isArray(result?.workflow_runs))throw Error('Invalid CI response');
  const runs=result.workflow_runs.filter(x=>x.head_sha===record.sha && ['push','workflow_dispatch','schedule'].includes(x.event))
    .filter(x=>Number.isSafeInteger(x.id)&&x.id>0)
    .map(x=>({id:x.id,status:x.status,conclusion:x.conclusion??null,
      url:'https://github.com/'+OWNER+'/'+record.repository+'/actions/runs/'+x.id}));
  const ci=runs.length&&runs.every(x=>x.status==='completed'&&x.conclusion==='success')&&result.total_count===result.workflow_runs.length?'observed-success':
    runs.some(x=>x.status==='completed'&&x.conclusion!=='success')?'not-all-success':'unestablished';
  return {repository:record.repository,sha:record.sha,source:'observed',ci,runs,publication_authorized:false};
}
export function buildStoryboard(current,previous=null,verified=[]){
  validateSnapshot(current);
  if(previous)validateSnapshot(previous);
  const changes=diff(previous,current).changes;
  const map=new Map(current.repositories.map(x=>[x.repository.toLowerCase(),x]));
  const verifiedMap=new Map(verified.map(x=>[x.repository.toLowerCase()+':'+x.sha,x]));
  const scenes=SCENES.map(scene=>{
    const sources=scene.repositories.map(n=>map.get(n.toLowerCase())).filter(Boolean).map(x=>{
      const v=verifiedMap.get(x.repository.toLowerCase()+':'+x.sha);
      return {repository:x.repository,sha:x.sha,evidence_url:'https://github.com/'+OWNER+'/'+x.repository+'/commit/'+x.sha,source_status:v?.source==='observed'?'observed':'inventory-only',ci:v?.source==='observed'&&v.ci==='observed-success'?'observed-success':'unestablished'};
    });
    const changed=changes.filter(x=>scene.repositories.some(n=>sameRepository(n,x.repository)));
    return {id:scene.id,purpose:scene.purpose,sources,dependency_hash:hash({id:scene.id,purpose:scene.purpose,sources:sources.map(({repository,sha})=>({repository,sha}))}),
      render_status:!previous?'baseline-review':changed.length?'review-required':'unchanged',
      changes:changed.map(x=>({repository:x.repository,type:x.type})),
      narration:null,publication_authorized:false};
  });
  const unmapped=current.repositories.filter(x=>![...mapped].some(n=>sameRepository(n,x.repository))).map(x=>({repository:x.repository,sha:x.sha,action:'editorial-mapping-required'}));
  return {schema:1,title:'Beyond Boundaries — The Living Intelligence Frontier',scenes,unmapped,
    publication_authorized:false, editorial_status:'review-required',
    evidence_boundary:'Source observation or CI success does not establish deployment, business impact, independent scientific validation or completed achievements.'};
}
async function main(){
  const [currentPath,previousPath,outputPath]=process.argv.slice(2);
  if(!currentPath||!previousPath||!outputPath)throw Error('Usage: node scripts/living-film-storyboard.mjs <snapshot.json> <previous.json|--bootstrap> <storyboard.json>');
  const current=validateSnapshot(JSON.parse(await readFile(currentPath,'utf8')));
  const previous=previousPath==='--bootstrap'?null:validateSnapshot(JSON.parse(await readFile(previousPath,'utf8')));
  const evidence=[];
  for(const candidate of diff(previous,current).changes){
    if(!candidate.current)continue;
    try{evidence.push(await verifySource(candidate.current));}
    catch{evidence.push({repository:candidate.current.repository,sha:candidate.current.sha,source:'unestablished',ci:'unestablished',runs:[],publication_authorized:false});}
  }
  const board=buildStoryboard(current,previous,evidence);
  await writeFile(outputPath,JSON.stringify({...board,verification:evidence},null,2)+'\n',{flag:'wx'});
  console.log('Storyboard candidate: '+board.scenes.length+' scenes; '+board.unmapped.length+' unmapped repositories; publication blocked.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)main().catch(e=>{console.error(e.message);process.exitCode=1;});
