#!/usr/bin/env python3
"""Render a local, reproducible portfolio trailer from existing authorised site assets.
No model calls. Inputs from other owned repositories are pinned by the rendering workflow.
"""
from pathlib import Path
import subprocess, tempfile, json, hashlib, sys
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public/cinematic-assets/authority-film-v2.mp4'
CAP=ROOT/'public/cinematic-assets/authority-film-v2.vtt'
MEDIA=Path(sys.argv[1]).resolve()
W,H,FPS=1280,720,30
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
REG='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
scenes=[
 ('public/maxwell-container-operations-collage.webp','20+ YEARS IN OPERATIONS','Experience is the starting point.','Operating work and learning',5),
 ('aquascape.webp','VELYQUA','What can living water teach us?','Concept illustration',5),
 ('public/cinematic-assets/orqevia.png','ORQEVIA','Intelligence needs accountability.','Official symbol / public concept',4),
 ('public/cinematic-assets/portal.webp','THE PORTAL','Curiosity becomes a question.','Research concept illustration',5),
 ('public/cinematic-assets/ashen.webp','LIVING WORLDS','Imagine a world shaped by choices.','Narrative concept illustration',5),
 ('ishtar-gate.mp4','PROJECT GENESIS','Explore the past. Question the future.','Interpretive cinematic artwork',5),
 ('public/cinematic-assets/sky.webp','FROM EXPERIENCE TO POSSIBILITY','Andrew Lam  /  Singapore & China','Explore the work and the evidence',5),
]
def run(*args):
 subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*map(str,args)],check=True)
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def ts(t):return f'00:{t//60:02d}:{t%60:02d}.000'
with tempfile.TemporaryDirectory() as directory:
 tmp=Path(directory)
 parts=[]
 cues=['WEBVTT','']
 time=0
 for i,(asset,title,line,classification,seconds) in enumerate(scenes):
  source=ROOT/asset if asset.startswith('public/') else MEDIA/asset
  if not source.is_file():raise FileNotFoundError(source)
  target=tmp/f'{i:02d}.mp4'
  texts=[]
  for name,value in [('title',title),('line',line),('note',classification)]:
   f=tmp/f'{i}-{name}.txt';f.write_text(value,encoding='utf-8');texts.append(f)
  if source.suffix=='.mp4':
   args=['-stream_loop','-1','-i',source]
   visual=f'scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS}'
  elif source.suffix=='.png':
   args=['-loop','1','-framerate',str(FPS),'-i',source]
   visual=f'scale=330:330:force_original_aspect_ratio=decrease,pad={W}:{H}:(ow-iw)/2:82:color=0x10252e,setsar=1'
  else:
   args=['-i',source]
   visual=f'scale=2560:1440:force_original_aspect_ratio=increase,crop=2560:1440,zoompan=z=\'min(1.00+on*0.0011,1.17)\':x=\'iw/2-iw/zoom/2\':y=\'ih/2-ih/zoom/2\':d={seconds*FPS}:s={W}x{H}:fps={FPS}'
  filters=[visual,'setsar=1','format=yuv420p','drawbox=x=0:y=420:w=iw:h=300:color=0x090d12@0.87:t=fill',
   'drawbox=x=58:y=457:w=85:h=4:color=0xe2bd81:t=fill',
   f'drawtext=fontfile={FONT}:textfile={texts[0]}:fontsize=44:fontcolor=0xf7f2e8:x=58:y=480',
   f'drawtext=fontfile={REG}:textfile={texts[1]}:fontsize=33:fontcolor=0xf7f2e8:x=58:y=546',
   f'drawtext=fontfile={REG}:textfile={texts[2]}:fontsize=22:fontcolor=0xe2bd81:x=58:y=634',
   'fade=t=in:st=0:d=0.35',f'fade=t=out:st={seconds-0.35}:d=0.35']
  run(*args,'-filter_threads','1','-vf',','.join(filters),'-t',seconds,'-an','-c:v','libx264','-threads','2','-preset','fast','-crf','23','-pix_fmt','yuv420p',target)
  parts.append(target)
  cues.extend([f'{ts(time)} --> {ts(time+seconds)}',title+' — '+line+' ('+classification+')','']);time+=seconds
 listing=tmp/'parts.txt';listing.write_text(''.join("file '"+str(x)+"'\n" for x in parts))
 run('-f','concat','-safe','0','-i',listing,'-stream_loop','-1','-i',ROOT/'public/authority-theme-v1.mp3','-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','96k','-af',f'volume=0.65,afade=t=in:st=0:d=1.0,afade=t=out:st={time-2}:d=2','-t',time,'-movflags','+faststart',OUT)
 CAP.write_text('\n'.join(cues),encoding='utf-8')
 probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(OUT)]))
 assert abs(float(probe['format']['duration'])-time)<0.2
 assert any(s['codec_type']=='video' and s['codec_name']=='h264' for s in probe['streams'])
 assert any(s['codec_type']=='audio' and s['codec_name']=='aac' for s in probe['streams'])
 assert OUT.stat().st_size<12*1024*1024
 print(f'PASS {time}s H264/AAC trailer, {OUT.stat().st_size} bytes, SHA256 {digest(OUT)}')
