"""Prepare both verified Intelligence Frontier encodes from the approved review artifact."""
import hashlib,json,shutil,subprocess,sys
from pathlib import Path
src=Path(sys.argv[1]);out=Path('public/cinematic-assets')
full=src/'beyond-boundaries-intelligence-frontier-review.mp4'
expected='b667cbb2503e7e493e7a090b8346e0aa53f2e416fd84a5140666a745628fa7ac'
assert hashlib.sha256(full.read_bytes()).hexdigest()==expected,'Review artifact integrity mismatch'
light=out/'frontier-iphone-light.mp4'
shutil.copyfile(full,out/'frontier-full.mp4')
shutil.copyfile(src/'review.vtt',out/'frontier-captions.vtt')
shutil.copyfile(src/'interlude-poster.png',out/'frontier-poster.png')
subprocess.run(['ffmpeg','-y','-v','error','-i',str(full),'-vf','scale=640:360:flags=lanczos,fps=24','-c:v','libx264','-profile:v','baseline','-level','3.0','-pix_fmt','yuv420p','-preset','slow','-b:v','130k','-maxrate','220k','-bufsize','440k','-c:a','aac','-profile:a','aac_low','-ac','2','-ar','44100','-b:a','64k','-movflags','+faststart',str(light)],check=True)
receipt={'source_run':47337281148,'source_sha256':expected,'files':{},'physical_device_acceptance':'NOT_TESTED','new_media_provider_calls':0}
for name in ['frontier-full.mp4','frontier-iphone-light.mp4']:
 p=out/name;b=p.read_bytes();assert 0<b.find(b'moov')<b.find(b'mdat')
 j=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(p)]))
 assert abs(float(j['format']['duration'])-156)<.25
 assert {s['codec_name'] for s in j['streams']}=={'h264','aac'}
 subprocess.run(['ffmpeg','-v','error','-xerror','-i',str(p),'-f','null','-'],check=True)
 receipt['files'][name]={'bytes':len(b),'sha256':hashlib.sha256(b).hexdigest(),'duration_seconds':float(j['format']['duration']),'decoded':True}
assert light.stat().st_size<5_000_000
(out/'frontier-media-receipt.json').write_text(json.dumps(receipt,indent=2)+'\n')
print(json.dumps(receipt))
