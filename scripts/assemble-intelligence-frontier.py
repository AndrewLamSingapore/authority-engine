"""Build a separate 156-second review cut. Never overwrite approved media."""
import hashlib,json,re,subprocess,sys
from pathlib import Path
out=Path(sys.argv[1] if len(sys.argv)>1 else 'frontier-output');out.mkdir(exist_ok=True)
root=Path('public/cinematic-assets')
manifest=json.loads(Path('src/data/approved-film.json').read_text())
asset=next(x for x in manifest['assets'] if x['name']=='beyond-boundaries-live-evidence.mp4')
source=root/asset['name'];raw=source.read_bytes()
assert len(raw)==asset['bytes'] and hashlib.sha256(raw).hexdigest()==asset['sha256']
interlude=out/'genesis-interlude.mp4'
def probe(p):
 return json.loads(subprocess.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(p)]))
assert abs(float(probe(source)['format']['duration'])-132)<.5
assert abs(float(probe(interlude)['format']['duration'])-24)<.1
# 111 s is in the original narration gap between Genesis and the conclusion.
video='scale=960:540:force_original_aspect_ratio=decrease,pad=960:540:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=24,format=yuv420p'
audio='aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo'
f=(f'[0:v]trim=0:111,setpts=PTS-STARTPTS,{video},fade=t=out:st=110.7:d=0.3[v0];'
   f'[0:a]atrim=0:111,asetpts=PTS-STARTPTS,{audio},afade=t=out:st=110.7:d=0.3[a0];'
   f'[1:v]trim=0:24,setpts=PTS-STARTPTS,{video}[v1];'
   f'[1:a]atrim=0:24,asetpts=PTS-STARTPTS,{audio}[a1];'
   f'[0:v]trim=111:132,setpts=PTS-STARTPTS,{video},fade=t=in:st=0:d=0.3[v2];'
   f'[0:a]atrim=111:132,asetpts=PTS-STARTPTS,{audio},afade=t=in:st=0:d=0.3[a2];'
   '[v0][a0][v1][a1][v2][a2]concat=n=3:v=1:a=1[v][a]')
target=out/'beyond-boundaries-intelligence-frontier-review.mp4'
subprocess.run(['ffmpeg','-y','-v','error','-i',str(source),'-i',str(interlude),'-filter_complex',f,'-map','[v]','-map','[a]','-c:v','libx264','-preset','fast','-crf','23','-profile:v','baseline','-level','3.1','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart',str(target)],check=True)
p=probe(target);assert abs(float(p['format']['duration'])-156)<.25
assert {x['codec_name'] for x in p['streams']}=={'h264','aac'}
subprocess.run(['ffmpeg','-v','error','-xerror','-i',str(target),'-f','null','-'],check=True)
def ms(ts):
 h,m,s=ts.split(':');return (int(h)*3600+int(m)*60)*1000+round(float(s)*1000)
def stamp(n):
 h,r=divmod(n,3600000);m,r=divmod(r,60000);s,z=divmod(r,1000);return f'{h:02d}:{m:02d}:{s:02d}.{z:03d}'
vtt=(root/manifest['captions']).read_text()
pattern=r'(\d\d:\d\d:\d\d\.\d\d\d) --> (\d\d:\d\d:\d\d\.\d\d\d)'
def shift(match):
 a,b=map(ms,match.groups());assert not a<111000<b
 return stamp(a+(24000 if a>=111000 else 0))+' --> '+stamp(b+(24000 if b>=111000 else 0))
vtt=re.sub(pattern,shift,vtt)
cue='00:01:51.000 --> 00:02:15.000\n[Instrumental research interlude; text displayed on screen]\n\n'
pos=vtt.index('00:02:15.700 -->');vtt=vtt[:pos]+cue+vtt[pos:]
(out/'review.vtt').write_text(vtt)
(out/'review-transcript.txt').write_text('At 01:51, a new 24-second instrumental research interlude begins.\nWhat if a marker were only one key? Geometry establishes a frame. A unique address needs more.\nAn external reference. Simulated signals and celestial cycles constrain a model.\nEvidence before conclusions. Python compares competing keys. Uncertainty is part of the answer.\nSynthetic experiment; no ancient code established.\nThe original narration resumes at 02:15.7. Original English captions are retained with shifted timestamps; approximate source timing is unchanged.\n')
receipt={'status':'REVIEW_ONLY','original_sha256':asset['sha256'],'duration_seconds':float(p['format']['duration']),'bytes':target.stat().st_size,'sha256':hashlib.sha256(target.read_bytes()).hexdigest(),'stream_codecs':[x['codec_name'] for x in p['streams']],'decode_passed':True,'new_media_provider_calls':0,'review_boundary':'Owner visual/audio acceptance and production release remain separate; existing approved film unchanged.'}
(out/'receipt.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps(receipt))
