"""Reproduce the accepted contextual edit from immutable review inputs, not its exact encoded bytes."""
import hashlib,json,subprocess as sp
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
from functools import lru_cache
P=Path.cwd();S=P/"inputs/concise";C=P/"inputs/context";W=P/"release-work";W.mkdir(exist_ok=False)
O=P/"public/cinematic-assets/living-frontier-20261210";O.mkdir(parents=True,exist_ok=False)
src=S/"concise-review.mp4"
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
assert sha(src)=="08b269e6b8cf563a133c44fc65c12a8e04e22bd6265be023174c1df5ca20e593"
assert sha(C/"rauma.webm")=="ea6ea1b7e91486e9a7e8e913d3be3641741e898b3e6b9f9fbd3fc8ea733f40b2"
assert sha(C/"aquarium.webm")=="0b9dfa3c08da5627e6a87d27cb38b3bc5d741fb437a4cfdd87a13340b1726165"
r=json.loads((S/"receipt.json").read_text());assert sha(S/"captions.vtt")==r["caption_sha256"]
N=2087;FPS=24;assert round(r["duration_seconds"]*FPS)==N
@lru_cache(None)
def font(sz,b=False):return ImageFont.truetype("/usr/share/fonts/truetype/lato/Lato-"+("Heavy" if b else "Regular")+".ttf",sz)
BG="#10191f";INK="#f2f5f4";MUTE="#abbec5";DIM="#344951";PANEL="#17252b"
scenes=[
("Beyond Boundaries","The Living Intelligence Frontier","#8de5ce","Actual application excerpts.",[("NOTICE","A change"),("QUESTION","What does it mean?"),("DECIDE","What happens next?")]),
("Maxwell","Container workload lab","#efbd81","Invented teaching inputs · estimated worker-hours, not business performance.",[("800 CARTONS","14.350 h"),("400 CARTONS","7.550 h")]),
("Learning","SQLite transaction laboratory","#c2e98c","Disposable local database · pinned public source, not live coursework.",[("COMMIT","1 → 2 records"),("ROLLBACK","1 → 1 record"),("CONSTRAINT","Duplicate rejected")]),
("VELYQUA","Missing evidence changes the decision","#72d9e8","Fictional sample · no live sensing, diagnosis or equipment control.",[("SAMPLE READING","6.7 mg/L"),("MEASUREMENT MISSING","Unavailable")]),
("ORQEVIA","Evidence before trust","#abbbf8","Synthetic receipt verification · not the protected runtime.",[("ORIGINAL RECEIPT","VALID"),("ARTIFACT ALTERED","INVALID")]),
("The Portal","Turn questions into testable ideas","#f4cd81","Deterministic local scaffold · weak word-based hypothesis, not a discovery.",[("MODEL CALLS","0"),("ARCHIVE MATCHES","0"),("NEXT STEP","Test the hypothesis")]),
("Living Worlds","Choices change fictional state","#c9b2fa","Browser-only character example · no hosted campaign or live AI.",[("GUARD TRUST","0 → 3"),("ABSENT MERCHANT","Trust stays 0")]),
("Sky Tablet","Test the assumptions","#e0c29b","Rounded geometry example · numerical proximity does not prove ancient intent.",[("SCALE 43,200","6,328.8 km"),("SCALE 40,000","5,860 km")]),
("Authority Engine","Make the evidence inspectable","#8de5ce","Earlier source captures revisited · no additional outcome claims.",[("SOURCE","Inspect"),("ACTION","Reproduce"),("LIMIT","Challenge")]),
("Beyond Boundaries","Make the next decision better","#8de5ce","Actual application excerpts.",[("OBSERVE","Connect."),("BUILD","Learn."),("NEXT","Explore the evidence.")])]
def txt(d,x,y,t,sz=24,color=INK,b=False):d.text((x,y),t,font=font(sz,b),fill=color)
def fit(d,t,sz,w,b=False):
 while d.textlength(t,font=font(sz,b))>w and sz>14:sz-=1
 return sz
def ease(x):
 x=max(0,min(1,x));return x*x*(3-2*x)
def ff(a):sp.run(["ffmpeg","-v","error","-y","-threads","2","-filter_threads","2","-filter_complex_threads","2",*a],check=True)
def count(p):return int(sp.check_output(["ffprobe","-v","error","-select_streams","v:0","-count_frames","-show_entries","stream=nb_read_frames","-of","csv=p=0",str(p)],text=True))
def packet(p,t):return sp.check_output(["ffmpeg","-v","error","-i",str(p),"-map",f"0:{t}","-c","copy","-f","hash","-hash","sha256","-"],text=True).strip()
def encode():return ["-c:v","libx264","-preset","veryfast","-crf","19","-threads","4","-pix_fmt","yuv420p"]
backgrounds=[];cards=[]
for i,(a,b,c,scope,items) in enumerate(scenes):
 im=Image.new("RGB",(1280,720),BG);d=ImageDraw.Draw(im);d.rectangle((0,0,1280,5),fill=c)
 txt(d,34,22,"BEYOND BOUNDARIES / EVIDENCE EDIT",16,c,True);txt(d,34,48,a,39,INK,True);txt(d,52+d.textlength(a,font=font(39,True)),62,b,23,MUTE);txt(d,1160,24,f"{i+1:02d} / 10",19,MUTE,True)
 d.rectangle((33,108,794,584),outline=DIM,width=2);txt(d,34,590,"ACTUAL RECORDED INTERFACE",15,MUTE,True);d.rounded_rectangle((817,109,1246,584),radius=18,fill=PANEL,outline=DIM);txt(d,843,130,"EDITORIAL EVIDENCE SUMMARY",15,c,True)
 txt(d,34,626,scope,fit(d,scope,22,1210),MUTE);d.line((34,666,1246,666),fill=DIM,width=2)
 for j,z in enumerate(r["timeline"]):
  x=34+int(z["start"]/r["duration_seconds"]*1212);xx=34+int(z["end"]/r["duration_seconds"]*1212)-3;d.rectangle((x,676,xx,680),fill=c if j==i else ("#63827c" if j<i else DIM))
 txt(d,34,688,"SOURCE AND LIMITATIONS RETAINED",14,MUTE,True);backgrounds.append(im)
 rh=117 if len(items)==3 else 168;row=[]
 for j,(label,value) in enumerate(items):
  card=Image.new("RGB",(377,rh-13),"#22333a");dc=ImageDraw.Draw(card);txt(dc,18,11,label,16,c,True);txt(dc,18,38,value,fit(dc,value,36,341,True),INK,True)
  if i==1:dc.rounded_rectangle((18,rh-43,357,rh-31),radius=6,fill=DIM)
  row.append(card)
 cards.append(row)
base=W/"base.mp4"
read=sp.Popen(["ffmpeg","-v","error","-threads","2","-i",str(src),"-map","0:v","-vf","crop=1024:640:128:40,scale=760:475","-f","rawvideo","-pix_fmt","rgb24","-threads","1","-"],stdout=sp.PIPE)
write=sp.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s","1280x720","-r","24","-i","-","-an",*encode(),str(base)],stdin=sp.PIPE)
i=0
for n in range(N):
 data=read.stdout.read(760*475*3);assert len(data)==760*475*3
 t=n/FPS
 while i<9 and t>=r["timeline"][i]["end"]-1e-7:i+=1
 z=r["timeline"][i];a,b,c,scope,items=scenes[i];dur=z["end"]-z["start"];p=(t-z["start"])/dur
 im=backgrounds[i].copy();im.paste(Image.frombytes("RGB",(760,475),data),(34,109));d=ImageDraw.Draw(im);rh=117 if len(items)==3 else 168
 for j,card in enumerate(cards[i]):
  threshold=0 if j==0 else (.40 if len(items)==2 else j*.27);q=ease((p-threshold)*dur/.65);y=176+j*rh
  if q<=0:continue
  yy=y+int(10*(1-q));im.paste(card,(843,yy))
  if i==1:
   end=861+int(339*[1,7.550/14.350][j]*q)
   if end>863:d.rounded_rectangle((861,yy+rh-43,end,yy+rh-31),6,fill=c)
  elif i in (3,4,6,7):d.rectangle((861,yy+rh-40,861+int(75*q),yy+rh-37),fill=c)
 write.stdin.write(im.tobytes())
read.stdout.close();assert read.wait()==0;write.stdin.close();assert write.wait()==0;assert count(base)==N
# Same documented four contextual shots, with source-specific disclosure.
shots=[("rauma",134,81,"Beyond Boundaries","The Living Intelligence Frontier"),("aquarium",37,82,"Beyond Boundaries","The Living Intelligence Frontier"),("base",163,1780,"",""),("rauma",145,72,"Keep learning.","Keep building."),("aquarium",74,72,"Make the next decision better.","Explore Authority Engine")]
segments=[];assert sum(z[2] for z in shots)==N
for j,(name,offset,n,title,sub) in enumerate(shots):
 p=W/f"shot{j}.mp4";segments.append(p)
 if name=="base":
  ff(["-i",str(base),"-an","-vf",f"trim=start_frame={offset}:end_frame={offset+n},setpts=PTS-STARTPTS","-frames:v",str(n),*encode(),str(p)])
 else:
  im=Image.new("RGBA",(1280,720));d=ImageDraw.Draw(im)
  d.rectangle((0,0,1280,106),fill=(16,24,32,225));d.rectangle((0,430,1280,556),fill=(16,24,32,200))
  if name=="rauma":
   credit="CONTEXT FOOTAGE · PORT OF RAUMA, FINLAND · 2015";by="Work With Sounds / Leena Ahonen / Teemu Ahola · CC BY 3.0 · edited, muted";scope="Not Maxwell operations"
  else:
   credit="CONTEXT FOOTAGE · HOME AQUARIUM, RAIPUR, INDIA · 2026";by="Chandroshni · CC0 1.0 · edited, muted";scope="Not a VELYQUA aquarium or sensor record"
  txt(d,32,15,credit,22,INK,True);txt(d,32,44,by,19);txt(d,32,70,scope,19,"#D0E8E0");txt(d,40,444,title,47,INK,True);txt(d,42,507,sub,28,"#DCF1E9")
  overlay=W/f"credit{j}.png";im.save(overlay)
  ff(["-ss",str(offset),"-i",str(C/f"{name}.webm"),"-i",str(overlay),"-filter_complex","[0:v]fps=24,scale=1280:720,setsar=1[b];[b][1:v]overlay=repeatlast=1[v]","-map","[v]","-an","-frames:v",str(n),*encode(),str(p)])
 assert count(p)==n
args=[]
for p in segments:args.extend(["-i",str(p)])
graph=";".join(f"[{j}:v]setpts=PTS-STARTPTS[v{j}]" for j in range(5))+";"+"".join(f"[v{j}]" for j in range(5))+"concat=n=5:v=1:a=0,setpts=N/(24*TB)[v]"
ctx=W/"contextual.mp4";ff([*args,"-filter_complex",graph,"-map","[v]","-an",*encode(),"-r","24",str(ctx)]);assert count(ctx)==N
# Restore the credited picture panels for the two substantive chapters.
specs=[("operations",163,418,"rauma",51,"#efbd81","CONTEXT · PORT OF RAUMA, FINLAND","Work With Sounds · CC BY 3.0","Video: Leena Ahonen · Sound: Teemu Ahola","Edited, muted · not Maxwell operations","ILLUSTRATIVE ESTIMATED WORKER-HOURS","800 cartons","14.350 h","400 cartons","7.550 h"),("living-water",705,882,"aquarium",28,"#72d9e8","CONTEXT · HOME AQUARIUM, INDIA","Chandroshni · CC0 1.0","Edited, muted · third-party aquarium","Not VELYQUA monitoring or sensor evidence","FICTIONAL SAMPLE · NO VALUE INFERRED","Sample reading","6.7 mg/L","Missing reading","Unavailable")]
for name,start,end,source,offset,accent,heading,by,line,scope,summary,l1,v1,l2,v2 in specs:
 im=Image.new("RGB",(429,475),PANEL);d=ImageDraw.Draw(im)
 txt(d,14,10,heading,17,accent,True);txt(d,14,267,by,18,INK,True);txt(d,14,291,line,16);txt(d,14,314,scope,16);d.line((14,341,415,341),fill="#49606a",width=2);txt(d,14,352,summary,15,accent,True)
 txt(d,14,382,l1,18);txt(d,14,405,v1,33,INK,True);txt(d,222,382,l2,18);txt(d,222,405,v2,30,INK,True);im.save(W/f"{name}.png")
 f=f"[0:v]trim=start_frame={start}:end_frame={end},setpts=PTS-STARTPTS[b];[1:v]fps=24,scale=400:225,setsar=1[ctx];[b][2:v]overlay=817:109:repeatlast=1[p];[p][ctx]overlay=831:146:shortest=1[v]"
 ff(["-i",str(ctx),"-ss",str(offset),"-i",str(C/f"{source}.webm"),"-i",str(W/f"{name}.png"),"-filter_complex",f,"-map","[v]","-frames:v",str(end-start),"-an",*encode(),str(W/f"{name}.mp4")])
 assert count(W/f"{name}.mp4")==end-start
f="[0:v]split=3[b0][b1][b2];[b0]trim=start_frame=0:end_frame=163,setpts=PTS-STARTPTS[a];[b1]trim=start_frame=418:end_frame=705,setpts=PTS-STARTPTS[c];[b2]trim=start_frame=882:end_frame=2087,setpts=PTS-STARTPTS[e];[1:v]setpts=PTS-STARTPTS[b];[2:v]setpts=PTS-STARTPTS[d];[a][b][c][d][e]concat=n=5:v=1:a=0,setpts=N/(24*TB)[v]"
film=O/"film.mp4"
ff(["-i",str(ctx),"-i",str(W/"operations.mp4"),"-i",str(W/"living-water.mp4"),"-i",str(src),"-filter_complex",f,"-map","[v]","-map","3:a","-map","3:s",*encode(),"-r","24","-c:a","copy","-c:s","copy","-movflags","+faststart",str(film)])
light=O/"film-480p.mp4";ff(["-i",str(film),"-map","0:v","-map","0:a","-map","0:s","-vf","scale=854:480","-c:v","libx264","-preset","fast","-crf","24","-c:a","copy","-c:s","copy","-movflags","+faststart",str(light)])
for p in [film,light]:
 assert count(p)==N;ff(["-xerror","-i",str(p),"-map","0:v","-map","0:a","-f","null","-"]);assert packet(p,"a")==packet(src,"a");assert packet(p,"s")==packet(src,"s")
(O/"captions.vtt").write_bytes((S/"captions.vtt").read_bytes())
ff(["-ss","1.5","-i",str(film),"-frames:v","1","-vf","scale=960:540","-q:v","3",str(O/"poster.jpg")])
credits=[{"source":"Container reach stacker, Port of Rauma","author":"Work With Sounds; video Leena Ahonen; sound Teemu Ahola","license":"https://creativecommons.org/licenses/by/3.0/","url":"https://commons.wikimedia.org/wiki/File:Container_reach_stacker,_Port_of_Rauma.webm","sha256":sha(C/"rauma.webm"),"changes":"trimmed, muted, scaled, credited titles/panel; not Maxwell operations"},{"source":"The artificial aquatic ecosystem","author":"Chandroshni","license":"https://creativecommons.org/publicdomain/zero/1.0/","url":"https://commons.wikimedia.org/wiki/File:The_artificial_aquatic_ecosystem.webm","sha256":sha(C/"aquarium.webm"),"changes":"trimmed, muted, scaled, credited titles/panel; not VELYQUA monitoring"}]
receipt={"kind":"owner-requested public preview release candidate; not independent UX acceptance","source_film_sha256":sha(src),"frozen_local_reference_sha256":"b9bb07e4bcd7997d3c26ee61bf99e9355aea2a5ba8af4f82ba2304f4f4fa2bd4","reproduction":"same source, chronology, evidence and audio; renderer/credit layout may differ; do not claim byte-identical","frames":N,"duration_seconds":N/FPS,"audio_packet_hash":packet(film,"a"),"subtitle_packet_hash":packet(film,"s"),"files":{p.name:{"sha256":sha(p),"bytes":p.stat().st_size} for p in [film,light,O/"captions.vtt",O/"poster.jpg"]},"timeline":r["timeline"],"credits":credits,"voice":"Generic Kokoro bm_george synthetic narration; not Andrew Lam's voice. Model Apache-2.0: https://huggingface.co/hexgrad/Kokoro-82M","limitations":["720p browser evidence edit; not native 1080p","Third-party contextual footage, no founder footage","Independent viewer, physical-device and listening acceptance not established"]}
(O/"receipt.json").write_text(json.dumps(receipt,indent=2)+"\n")
# Contact sheet to inspect actual reproduction before deploying.
thumb=Image.new("RGB",(960,1350),BG)
for j,z in enumerate(r["timeline"]):
 p=W/f"thumb{j}.jpg";ff(["-ss",str((z["start"]+z["end"])/2),"-i",str(film),"-frames:v","1","-vf","scale=480:270",str(p)]);thumb.paste(Image.open(p),(j%2*480,j//2*270))
thumb.save(W/"contact.jpg",quality=91)
print(json.dumps(receipt,indent=2))
