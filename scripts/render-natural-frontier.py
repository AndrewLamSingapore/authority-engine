"""Natural documentary review: existing pictures, one narrator, original continuous score.
No new generated visuals, voice cloning, music-generation service or automatic publication.
Optional human recordings: --human-dir containing 01.wav through 14.wav.
The neural voice is a temporary audition only.
"""
import argparse, hashlib, json, math, subprocess, tempfile, textwrap
from pathlib import Path
import numpy as np
import soundfile as sf

ap=argparse.ArgumentParser()
ap.add_argument("--output",default="natural-film-review")
ap.add_argument("--human-dir",type=Path)
args=ap.parse_args()
out=Path(args.output);out.mkdir(parents=True,exist_ok=True)
spec=json.loads(Path("src/data/frontier-narration.json").read_text())
source=Path("public/cinematic-assets/frontier-full.mp4")
expected="b667cbb2503e7e493e7a090b8346e0aa53f2e416fd84a5140666a745628fa7ac"
assert hashlib.sha256(source.read_bytes()).hexdigest()==expected
SR=48000;D=spec["duration_seconds"];N=SR*D
voice=np.zeros(N,dtype=np.float32);starts=[];ends=[];captions=["WEBVTT",""]
def ff(*a):subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y",*map(str,a)],check=True)
def timestamp(t):
    ms=round(t*1000);h,r=divmod(ms,3600000);m,r=divmod(r,60000);s,z=divmod(r,1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{z:03d}"
def caption(text,start,end):
    words=text.split();parts=[]
    for i in range(0,len(words),10):parts.append(" ".join(words[i:i+10]))
    total=sum(len(x) for x in parts);t=start
    for i,p in enumerate(parts):
        u=end if i==len(parts)-1 else t+(end-start)*len(p)/total
        captions.extend([f"{timestamp(t)} --> {timestamp(u)}",textwrap.fill(p,width=43),""]);t=u
if args.human_dir is None:
    from kokoro import KPipeline
    import torch
    torch.manual_seed(43120);torch.set_num_threads(2)
    pipe=KPipeline(lang_code=spec["language"],repo_id="hexgrad/Kokoro-82M",device="cpu")
with tempfile.TemporaryDirectory() as td:
    tmp=Path(td)
    for i,(a,b,line) in enumerate(spec["scenes"],1):
        assert a==0 if i==1 else a==spec["scenes"][i-2][1]
        target=b-a-(1.0 if i<len(spec["scenes"]) else 1.8)
        raw=tmp/"raw.wav";converted=tmp/"converted.wav"
        if args.human_dir:
            inp=args.human_dir/f"{i:02}.wav";assert inp.is_file(),inp
            ff("-i",inp,"-ac","1","-ar","24000",raw)
        else:
            chunks=[]
            for _,_,samples in pipe(line,voice=spec["voice"],speed=.98,split_pattern=r"\n+"):
                if hasattr(samples,"detach"):samples=samples.detach().cpu().numpy()
                chunks.extend([np.asarray(samples,dtype=np.float32).reshape(-1),np.zeros(2400,dtype=np.float32)])
            assert chunks,"Empty narration"
            sf.write(raw,np.concatenate(chunks),24000,subtype="PCM_16")
        dur=sf.info(raw).duration
        # Preserve performance; only modest timing adjustments. Longer recordings require re-takes.
        factor=max(.85,min(1.20,dur/target)) if not args.human_dir else max(.95,min(1.05,dur/target))
        ff("-i",raw,"-af",f"highpass=f=75,atempo={factor:.6f},acompressor=threshold=0.1:ratio=2:attack=12:release=180","-ac","1","-ar",SR,converted)
        arr,_=sf.read(converted,dtype="float32")
        active=np.where(np.abs(arr)>.002)[0];assert len(active),i
        arr=arr[max(0,active[0]-int(.07*SR)):min(len(arr),active[-1]+int(.12*SR))]
        assert len(arr)/SR<=b-a-.30,(i,"Retake or shorten narration; no hard speech cut",len(arr)/SR,b-a)
        rms=np.sqrt(np.mean(arr**2));arr*=min(.095/(rms+1e-9),.82/(np.max(np.abs(arr))+1e-9))
        edge=min(480,len(arr)//4);arr[:edge]*=np.linspace(0,1,edge);arr[-edge:]*=np.linspace(1,0,edge)
        start=a+.18;off=round(start*SR);voice[off:off+len(arr)]=arr
        end=start+len(arr)/SR;starts.append(start);ends.append(end);caption(line,start,end)
        print("VOICE",i,round(start,3),round(end,3),"tempo",round(factor,3),flush=True)
    # Hand-authored tonal score: no generative music model. Soft sustained harmony,
    # gentle felt-piano-like tones, restrained dynamics; chord changes overlap.
    # Key D minor/F major, resolution on F. One score throughout all chapters.
    chords=[(50,57,62,65),(46,53,60,65),(53,60,65,69),(48,55,60,64),
            (50,57,65,69),(46,53,62,65),(53,60,67,69),(48,55,64,67),
            (50,57,62,69),(46,53,65,69),(53,60,65,69),(48,55,60,67),(53,60,65,69)]
    score=np.zeros((N,2),dtype=np.float32)
    def note(midi,start,dur,amp,pan,kind):
        k=int(start*SR);length=min(int(dur*SR),N-k)
        if length<=0:return
        t=np.arange(length,dtype=np.float32)/SR;f=440*2**((midi-69)/12)
        if kind=="pad":
            env=np.minimum(1,t/2.4)*np.clip((dur-t)/2.8,0,1)
            x=np.sin(2*np.pi*f*t+.06*np.sin(2*np.pi*.18*t))+.17*np.sin(2*np.pi*f*2*t)+.045*np.sin(2*np.pi*f*3*t)
        else:
            env=np.minimum(1,t/.025)*np.exp(-t/1.25)*np.clip((dur-t)/.35,0,1)
            x=np.sin(2*np.pi*f*t)+.28*np.exp(-t*1.7)*np.sin(2*np.pi*f*2.003*t)+.11*np.exp(-t*3)*np.sin(2*np.pi*f*3.009*t)
        s=(amp*env*x).astype(np.float32);score[k:k+length,0]+=s*math.sqrt((1-pan)/2);score[k:k+length,1]+=s*math.sqrt((1+pan)/2)
    for i,ch in enumerate(chords):
        a=i*12;rise=.88+.25*math.exp(-((a-121)/32)**2)
        for j,m in enumerate(ch):
            note(m,a,15,.012*rise,(-.28,-.1,.12,.28)[j],"pad")
        for j,offset in enumerate((1.5,4.5,7.5,10.5)):
            note(ch[(j+1)%4]+(12 if j==2 else 0),a+offset,3.4,.013*rise,(-.2,.2,.1,-.1)[j],"piano")
    for delay,level in [(int(.13*SR),.10),(int(.31*SR),.06)]:
        score[delay:]+=score[:-delay,::-1]*level
    # Smooth speech ducking over 50ms blocks, no abrupt chapter boundaries.
    block=2400
    rms=np.sqrt(np.mean(voice.reshape(-1,block)**2,axis=1))
    duck=np.empty(len(rms),dtype=np.float32);level=1.
    for i,r in enumerate(rms):
        desired=.45 if r>.012 else .8
        level+=(desired-level)*(.38 if desired<level else .11);duck[i]=level
    env=np.interp(np.arange(N),np.arange(len(duck))*block,duck).astype(np.float32)
    score*=env[:,None]
    fade_in=SR*2;fade_out=SR*4
    score[:fade_in]*=np.linspace(0,1,fade_in)[:,None];score[-fade_out:]*=np.linspace(1,0,fade_out)[:,None]
    mix=score+voice[:,None]*.86
    if np.max(np.abs(mix))>.96:mix*=.96/np.max(np.abs(mix))
    sf.write(tmp/"mix.wav",mix,SR,subtype="PCM_24")
    master=out/"Beyond-Boundaries-Natural-Review.mp4"
    ff("-i",source,"-i",tmp/"mix.wav","-map","0:v:0","-map","1:a:0","-c:v","copy","-af","loudnorm=I=-16:TP=-1.5:LRA=9","-ar",48000,"-ac",2,"-c:a","aac","-b:a","160k","-t",D,"-movflags","+faststart",master)
    light=out/"Beyond-Boundaries-Natural-iPhone.mp4"
    ff("-i",master,"-vf","scale=640:360:flags=lanczos,fps=24","-c:v","libx264","-profile:v","baseline","-level","3.0","-pix_fmt","yuv420p","-preset","fast","-b:v","130k","-maxrate","220k","-bufsize","440k","-c:a","aac","-profile:a","aac_low","-ac",2,"-ar",44100,"-b:a","64k","-movflags","+faststart",light)
    ff("-i",master,"-vn","-c:a","aac","-b:a","96k",out/"Narration-and-score-review.m4a")
    (out/"captions.vtt").write_text("\n".join(captions),encoding="utf-8")
    receipt={"status":"REVIEW_ONLY","source_sha256":expected,"voice":"human provided recordings" if args.human_dir else "generic Kokoro synthetic audition; not the owner's voice","score":"original hand-authored procedural music, not an AI-generated music service","new_visuals":0,"paid_media_calls":0,"scene_speech_ranges":list(zip(starts,ends)),"max_between_scene_gap_seconds":round(max(a-b for a,b in zip(starts[1:],ends[:-1])),3),"human_listening_acceptance":"PENDING","physical_iphone_acceptance":"PENDING","files":{}}
    for p in (master,light):
        raw=p.read_bytes();assert 0<raw.find(b"moov")<raw.find(b"mdat")
        j=json.loads(subprocess.check_output(["ffprobe","-v","error","-show_format","-show_streams","-of","json",str(p)]))
        assert abs(float(j["format"]["duration"])-D)<.25
        assert {s["codec_name"] for s in j["streams"]}=={"h264","aac"}
        ff("-xerror","-i",p,"-f","null","-")
        log=subprocess.run(["ffmpeg","-hide_banner","-i",str(p),"-vn","-af","loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json","-f","null","-"],capture_output=True,text=True,check=True).stderr
        measurement=json.loads(log[log.rfind("{"):log.rfind("}")+1])
        assert float(measurement["input_tp"])<-.3,measurement
        receipt["files"][p.name]={"bytes":len(raw),"sha256":hashlib.sha256(raw).hexdigest(),"duration_seconds":float(j["format"]["duration"]),"decode_passed":True,"measured_audio":measurement}
    assert light.stat().st_size<4_200_000
    (out/"receipt.json").write_text(json.dumps(receipt,indent=2)+"\n")
    print(json.dumps(receipt),flush=True)
