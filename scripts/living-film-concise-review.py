"""Concise evidence-led review film. Never publish automatically."""
import hashlib,json,math,subprocess,sys,textwrap
from pathlib import Path
import numpy as np
import soundfile as sf
from kokoro import KPipeline
import torch

SR=24000
FPS=24
# Each spoken sentence is rendered independently to record real cue boundaries.
SCENES=[
 ("opening","Beyond Boundaries","Actual application captures",["Every good decision starts with something we notice.","What matters is what we do next."]),
 ("operations","Maxwell | Workload lab","Invented teaching inputs; not measured commercial performance",["From container operations, Maxwell turns illustrative workload scenarios into transparent, repeatable estimates."]),
 ("learning","Learning | SQLite","Pinned public source; isolated disposable database",["Learning becomes tangible: a real database transaction commits, rolls back, or rejects a duplicate."]),
 ("living-water","VELYQUA | Living water","Fictional scenario; no live sensing or diagnosis",["VELYQUA asks what changes when evidence is missing.","It does not invent a measurement."]),
 ("accountable-intelligence","ORQEVIA | Governed intelligence","Synthetic public receipt lab; not private ORQEVIA runtime",["A synthetic receipt passes verification.","Tamper with it, and the same test rejects it."]),
 ("discovery","The Portal | Inquiry","Deterministic templates; zero model calls; untested hypotheses",["The Portal drafts hypotheses locally.","The ideas still need evidence, better questions, and testing."]),
 ("imagined-worlds","Living Worlds | Choices","Browser-only character example; not a hosted campaign",["Living Worlds lets choices change a character's behaviour.","Here, the example runs entirely in the browser."]),
 ("genesis","Sky Tablet | Project Genesis","Illustrative geometry; not proof of ancient intent",["Sky Tablet tests how assumptions change a geometric result.","Numerical proximity does not establish ancient intent."]),
 ("continuity","Authority Engine | Evidence","Earlier captures revisited; no additional outcome claims",["Authority Engine connects these experiments to their sources, so people can investigate for themselves."]),
 ("closing","Beyond Boundaries","Explore the evidence. Keep learning.",["Keep learning, keep building, and make the next decision better."])
]
# Opening and closing deliberately revisit real footage, not fictitious human footage.
MONTAGE={
 "opening":[("operations",2.0),("living-water",3.0),("accountable-intelligence",4.0)],
 "continuity":[("learning",5.0),("discovery",3.0),("genesis",5.0)],
 "closing":[("imagined-worlds",4.0),("living-water",3.0),("operations",6.0)]
}
def run(args): subprocess.run(args,check=True)
def digest(p):
 with p.open("rb") as f:return hashlib.file_digest(f,"sha256").hexdigest()
def seconds(p):
 return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(p)],text=True))
def stamp(n):
 ms=round(n*1000/SR);h,ms=divmod(ms,3600000);m,ms=divmod(ms,60000);s,ms=divmod(ms,1000)
 return f"{h:02}:{m:02}:{s:02}.{ms:03}"
def load_receipts(paths):
 shots={}
 for directory in paths:
  for record in json.loads((directory/"capture-receipts.json").read_text())["results"]:
   f=directory/record["file"]
   if not record["capture_succeeded"] or digest(f)!=record["sha256"]:raise ValueError("Invalid capture "+record["id"])
   shots[record["id"]]=(f,record)
 if set(shots)!={s[0] for s in SCENES if s[0] not in MONTAGE}:raise ValueError("Missing or extra action captures")
 return shots
def voice_sentence(pipe,sentence):
 chunks=[]
 for _,_,a in pipe(sentence,voice="bm_george",speed=0.97,split_pattern=r"\n+"):
  if hasattr(a,"detach"):a=a.detach().cpu().numpy()
  chunks.append(np.asarray(a,dtype=np.float32).reshape(-1))
 if not chunks:raise ValueError("Empty sentence")
 clip=np.concatenate(chunks);active=np.flatnonzero(np.abs(clip)>.002)
 if not len(active) or not np.isfinite(clip).all():raise ValueError("Invalid narration")
 clip=clip[max(0,active[0]-1200):min(len(clip),active[-1]+2400)]
 edge=min(240,len(clip)//4);clip[:edge]*=np.linspace(0,1,edge);clip[-edge:]*=np.linspace(1,0,edge)
 return clip
def main(out,paths):
 out=Path(out).resolve();out.mkdir(parents=True,exist_ok=False)
 work=out/"work";work.mkdir()
 shots=load_receipts(paths)
 torch.manual_seed(43120);torch.set_num_threads(2)
 pipe=KPipeline(lang_code="b",repo_id="hexgrad/Kokoro-82M",device="cpu")
 audio=[]; cues=[]; timeline=[]; clock=0; allclips=[]
 font="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
 for id,title,scope,sentences in SCENES:
  parts=[];local=0;scene_start=clock
  for sentence in sentences:
   a=voice_sentence(pipe,sentence)
   cues.append((clock+local,clock+local+len(a),sentence))
   parts.extend([a,np.zeros(int(.16*SR),dtype=np.float32)])
   local+=len(a)+int(.16*SR)
  narration=np.concatenate(parts)
  if id in MONTAGE:
   # Each montage shot is an actual contiguous excerpt, with the source scope indicated.
   frame_count=max(144,math.ceil((len(narration)/SR+.4)*FPS))
   counts=[frame_count//3,frame_count//3,frame_count-2*(frame_count//3)]
   sources=[(shot,offset,frames) for (shot,offset),frames in zip(MONTAGE[id],counts)]
  else:
   file=shots[id][0]
   avail=seconds(file)-.5
   # Keep the actual complete action chronology, remove only startup.
   frame_count=max(math.floor(avail*FPS),math.ceil((len(narration)/SR+.35)*FPS))
   if frame_count/FPS>avail+1.25:raise ValueError("Narration needs more genuine visual coverage: "+id)
   sources=[(id,.25,frame_count)]
  total_samples=frame_count*SR//FPS
  if total_samples<len(narration):raise ValueError("Speech exceeds scene")
  audio.append(np.pad(narration,(0,total_samples-len(narration))))
  for idx,(source,offset,frames) in enumerate(sources):
   f,record=shots[source];duration=frames/FPS
   # Never play beyond available footage. A brief final result hold is explicit.
   available=max(0,seconds(f)-offset)
   hold=max(0,duration-available)
   if hold>1.25:raise ValueError("Excessive result hold")
   target=work/f"{id}-{idx}.mp4"
   titlefile=work/f"{id}-{idx}-title.txt";titlefile.write_text(title)
   scopefile=work/f"{id}-{idx}-scope.txt"
   actual_scope=next(s[2] for s in SCENES if s[0]==source)
   scopefile.write_text(actual_scope if id in MONTAGE else scope)
   # Preserve original aspect ratio; use a readable evidence frame, not fake motion.
   vf=("fps=24,scale=1024:640:force_original_aspect_ratio=decrease,"
       "pad=1280:720:(ow-iw)/2:40:color=0x101820,"
       f"tpad=stop_mode=clone:stop_duration={hold+.05:.4f},"
       f"drawtext=fontfile={font}:textfile={titlefile}:fontsize=24:fontcolor=white:x=32:y=7,"
       f"drawtext=fontfile={font}:textfile={scopefile}:fontsize=19:fontcolor=0xd2e2e6:x=32:y=689,"
       "format=yuv420p")
   run(["ffmpeg","-v","error","-y","-ss",str(offset),"-i",str(f),"-an","-vf",vf,"-frames:v",str(frames),"-c:v","libx264","-preset","fast","-crf","20",str(target)])
   actual=int(subprocess.check_output(["ffprobe","-v","error","-select_streams","v:0","-count_frames","-show_entries","stream=nb_read_frames","-of","csv=p=0",str(target)],text=True))
   if actual!=frames:raise ValueError(f"Incorrect frames {id}: {actual} != {frames}")
   allclips.append(target)
  timeline.append({"scene":id,"start":scene_start/SR,"end":(clock+total_samples)/SR,"sentences":sentences,"source_shots":[{"id":source,"offset":offset,"frames":frames,"sha256":shots[source][1]["sha256"]} for source,offset,frames in sources]})
  clock+=total_samples
 wav=out/"concise-narration.wav";sf.write(wav,np.concatenate(audio),SR,subtype="PCM_24")
 vtt=out/"captions.vtt"
 vtt.write_text("WEBVTT\n\n"+"\n\n".join(f"{stamp(a)} --> {stamp(b)}\n"+textwrap.fill(t,42) for a,b,t in cues)+"\n")
 # Use the original hand-authored score. Fit by resampling its duration with atempo, not looping.
 score=work/"score.wav"
 run([sys.executable,"scripts/living-film-score.py",str(score)])
 duration=clock/SR
 ratio=seconds(score)/duration
 factors=[]
 while ratio>2:factors.append("atempo=2");ratio/=2
 while ratio<.5:factors.append("atempo=0.5");ratio*=2
 factors.append(f"atempo={ratio:.8f}")
 mix=out/"audio-review.wav"
 graph=f"[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[voice][key];[1:a]{','.join(factors)},volume=0.20,apad,atrim=duration={duration:.8f}[music];[music][key]sidechaincompress=threshold=0.02:ratio=5:attack=25:release=250[duck];[voice][duck]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[out]"
 run(["ffmpeg","-v","error","-y","-i",str(wav),"-i",str(score),"-filter_complex",graph,"-map","[out]","-c:a","pcm_s24le",str(mix)])
 manifest=work/"concat.txt";manifest.write_text("".join("file '"+p.name+"'\n" for p in allclips))
 film=out/"concise-review.mp4"
 run(["ffmpeg","-v","error","-y","-f","concat","-safe","0","-i",str(manifest),"-i",str(mix),"-i",str(vtt),"-map","0:v","-map","1:a","-map","2:s","-c:v","copy","-c:a","aac","-b:a","160k","-c:s","mov_text","-metadata:s:s:0","language=eng","-movflags","+faststart",str(film)])
 run(["ffmpeg","-v","error","-xerror","-i",str(film),"-map","0:v","-map","0:a","-f","null","-"])
 probe=json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(film)],text=True))
 assert int(next(s for s in probe["streams"] if s["codec_type"]=="video")["nb_frames"])==clock*FPS//SR
 (out/"receipt.json").write_text(json.dumps({"publication_authorized":False,"review_only":True,"duration_seconds":duration,"video_sha256":digest(film),"audio_sha256":digest(mix),"caption_sha256":digest(vtt),"timeline":timeline,"narration":"generic Kokoro audition; not founder voice","caption_timing":"actual per-sentence audio extent; listening verification pending","limitations":["720p edit from actual browser recordings","No human/environmental footage","No independent viewing or subjective listening acceptance","No production release"],"ffprobe":probe},indent=2))
if __name__=="__main__":main(sys.argv[1],[Path(p).resolve() for p in sys.argv[2:]])
