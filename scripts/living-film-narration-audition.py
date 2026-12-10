"""Generic neural voice audition, not approved narration or the owner's voice."""
import hashlib,json,re,sys
from pathlib import Path
import numpy as np
import soundfile as sf
from kokoro import KPipeline
import torch

def main(out):
 out=Path(out);out.mkdir(parents=True,exist_ok=False)
 source=Path('docs/LIVING-FILM-DOCUMENTARY-EDITORIAL.md').read_text()
 rows=[r.split('|')[1:-1] for r in source.splitlines() if re.match(r'^\| [a-z-]+ \| \d+–\d+ \|',r)]
 ids='opening operations learning living-water accountable-intelligence discovery imagined-worlds genesis continuity closing'.split()
 assert [r[0].strip() for r in rows]==ids
 torch.manual_seed(43120);torch.set_num_threads(2)
 pipe=KPipeline(lang_code='b',repo_id='hexgrad/Kokoro-82M',device='cpu')
 parts=[]; ranges=[];sr=24000;clock=0
 for row in rows:
  id,_,line,*_=map(str.strip,row)
  chunks=[]
  for _,_,audio in pipe(line,voice='bm_george',speed=.97,split_pattern=r'\n+'):
   if hasattr(audio,'detach'):audio=audio.detach().cpu().numpy()
   chunks.append(np.asarray(audio,dtype=np.float32).reshape(-1))
  if not chunks:raise RuntimeError('Empty voice scene '+id)
  clip=np.concatenate(chunks)
  active=np.flatnonzero(np.abs(clip)>.002)
  if not active.size:raise RuntimeError('Silent voice scene '+id)
  clip=clip[max(0,active[0]-1200):min(len(clip),active[-1]+2400)]
  if not np.isfinite(clip).all():raise ValueError('Invalid audio')
  edge=min(240,len(clip)//4)
  clip[:edge]*=np.linspace(0,1,edge);clip[-edge:]*=np.linspace(1,0,edge)
  ranges.append({'scene':id,'start':clock/sr,'end':(clock+len(clip))/sr,'text':line})
  parts.extend([clip,np.zeros(int(sr*(.5 if id!='closing' else 1.6)),dtype=np.float32)])
  clock+=sum(len(p) for p in parts[-2:])
 path=out/'narration-audition.wav';sf.write(path,np.concatenate(parts),sr,subtype='PCM_24')
 with path.open('rb') as f:digest=hashlib.file_digest(f,'sha256').hexdigest()
 (out/'receipt.json').write_text(json.dumps({'publication_authorized':False,'voice':'generic Kokoro bm_george, not founder voice','model':'hexgrad/Kokoro-82M','sample_rate':sr,'sha256':digest,'seconds':clock/sr,'scene_ranges':ranges,'human_listening':'pending','pronunciation':'pending','caption_alignment':'pending','model_and_voice_rights_review':'pending'},indent=2))
if __name__=='__main__':main(sys.argv[1])
