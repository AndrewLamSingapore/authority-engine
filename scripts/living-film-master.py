"""Review-only documentary master builder. Requires local, rights-reviewed inputs."""
import hashlib, json, math, re, subprocess, sys, tempfile
from pathlib import Path

IDS='opening operations learning living-water accountable-intelligence discovery imagined-worlds genesis continuity closing'.split()
def run(*args):
    return subprocess.run(args,check=True,capture_output=True,text=True,timeout=1800).stdout

def probe(path):
    return json.loads(run('ffprobe','-v','error','-show_streams','-show_format','-of','json',str(path)))
def duration(path):
    d=float(probe(path)['format']['duration'])
    if not math.isfinite(d) or d<=0: raise ValueError('invalid duration')
    return d

def receipt(path):
    with open(path,'rb') as f: digest=hashlib.file_digest(f,'sha256').hexdigest()
    return {'file':path.name,'sha256':digest,'bytes':path.stat().st_size}
def ff(*args):
    run('ffmpeg','-nostdin','-hide_banner','-loglevel','error','-xerror','-n',*map(str,args))
def verify_vtt(path,total):
    text=path.read_text(encoding='utf-8-sig')
    if not text.startswith('WEBVTT'): raise ValueError('missing WEBVTT header')
    def seconds(s):
        h,m,x=s.split(':');return int(h)*3600+int(m)*60+float(x)
    stamps=re.findall(r'(?m)^(\d\d:\d\d:\d\d\.\d{3}) --> (\d\d:\d\d:\d\d\.\d{3})[^\n]*\n([^\n]+)',text)
    if not stamps: raise ValueError('no caption cues')
    prev=0
    for a,b,_ in stamps:
        start,end=seconds(a),seconds(b)
        if not prev<=start<end<=total+.05: raise ValueError('caption timing out of order or bounds')
        prev=end
    return len(stamps)

def main(manifest,out):
    manifest=Path(manifest).resolve(); root=manifest.parent; out=Path(out).resolve()
    m=json.loads(manifest.read_text()); scenes=m['scenes']
    if m.get('publication_authorized') is not False or [s['id'] for s in scenes]!=IDS: raise ValueError('review-only ten-scene manifest required')
    def asset(a):
        if not a.get('provenance') or not a.get('rights_basis'): raise ValueError('asset provenance and rights basis required')
        p=(root/a['file']).resolve()
        if not p.is_relative_to(root) or not p.is_file(): raise ValueError('asset outside manifest directory or missing')
        return p
    clips=[asset(s) for s in scenes]; voice=asset(m['narration']); score=asset(m['score']); captions=asset(m['captions'])
    times=[s['seconds'] for s in scenes]
    if any(type(t) not in (int,float) or not math.isfinite(t) or not 1<=t<=120 or abs(t*24-round(t*24))>1e-6 for t in times): raise ValueError('scene lengths must be whole 24fps frames')
    total=sum(times)
    if not total<=600 or not total-.05<=duration(voice)<=total+.05 or duration(score)<total-.05: raise ValueError('voice must match timeline; score must cover it')
    if any(duration(p)<t-.02 for p,t in zip(clips,times)): raise ValueError('scene shorter than its timeline; no freeze padding')
    cues=verify_vtt(captions,total)
    out.mkdir(parents=True,exist_ok=False)
    with tempfile.TemporaryDirectory() as td:
        td=Path(td)
        for i,(clip,t) in enumerate(zip(clips,times)):
            ff('-i',clip,'-map','0:v:0','-an','-vf','fps=24,scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p','-frames:v',round(t*24),'-c:v','libx264','-preset','fast','-crf',19,'-threads',2,td/f'{i}.mp4')
            v=probe(td/f'{i}.mp4')['streams'][0]
            if int(v['nb_frames'])!=round(t*24): raise ValueError('normalized clip frame mismatch')
        listing=td/'clips.txt'; listing.write_text(''.join(f"file '{i}.mp4'\n" for i in range(10)))
        # Normalize dialogue and duck instrumental against the same continuous voice track.
        mix='[1:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-19:TP=-2:LRA=7,asplit=2[v][key];[2:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.20[m];[m][key]sidechaincompress=threshold=0.025:ratio=6:attack=40:release=700[duck];[v][duck]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000[a]'
        master=out/'master-review.mp4'; mobile=out/'mobile-review.mp4'
        ff('-f','concat','-safe',1,'-i',listing,'-i',voice,'-i',score,'-filter_complex',mix,'-map','0:v:0','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-t',total,'-movflags','+faststart',master)
        ff('-i',master,'-vf','scale=1280:720','-c:v','libx264','-preset','fast','-crf',23,'-threads',2,'-c:a','copy','-movflags','+faststart',mobile)
    for p,w,h in [(master,1920,1080),(mobile,1280,720)]:
        data=probe(p); v,a=data['streams']
        if (v['codec_name'],v['width'],v['height'],a['codec_name'])!=('h264',w,h,'aac') or abs(duration(p)-total)>.08 or int(v['nb_frames'])!=round(total*24): raise ValueError('output contract failed')
        run('ffmpeg','-nostdin','-v','error','-xerror','-i',str(p),'-f','null','-')
    vtt=out/'captions.vtt'; vtt.write_bytes(captions.read_bytes())
    result={'publication_authorized':False,'status':'technical-review-only','seconds':total,'caption_cues':cues,'input_manifest':m,'inputs':[receipt(p) for p in clips+[voice,score,captions]],'outputs':[receipt(p) for p in [master,mobile,vtt]],'gates_outstanding':['editorial and rights verification','human listening and subtitle alignment','owner approval','physical devices','qualified production deployment','independent public acceptance']}
    (out/'receipt.json').write_text(json.dumps(result,indent=2)+'\n')
if __name__=='__main__': main(*sys.argv[1:])
