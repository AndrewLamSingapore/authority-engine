"""Install the exact locally reproduced editorial cut after objective media checks."""
import hashlib,json,shutil,subprocess,sys
from pathlib import Path
src=Path(sys.argv[1]);out=Path('public/cinematic-assets')
receipt=json.loads((out/'frontier-media-receipt.json').read_text())
edit=json.loads((src/'editorial-receipt.json').read_text())
assert edit['source_sha256']=='694cd4258b99c8c72c6ecf9c3360ab257ae0babb9442391bfac72d2124fa41ad'
assert edit['shot_count']==35 and edit['new_ai_visuals']==0
assert edit['source_audio_preserved_in_master']
old=out/'frontier-full.mp4'
assert hashlib.sha256(old.read_bytes()).hexdigest()==edit['source_sha256']
def ff(*args):subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*map(str,args)],check=True)
def audiohash(p):return subprocess.check_output(['ffmpeg','-v','error','-i',str(p),'-map','0:a:0','-c:a','copy','-f','hash','-hash','sha256','-']).decode().strip()
assert audiohash(old)==audiohash(src/'Beyond-Boundaries-Editorial-Review.mp4'),'Master narration or score changed'
files={}
for source,name in [('Beyond-Boundaries-Editorial-Review.mp4','frontier-full.mp4'),('Beyond-Boundaries-Editorial-iPhone.mp4','frontier-iphone-light.mp4')]:
 p=src/source;b=p.read_bytes();assert hashlib.sha256(b).hexdigest()==edit['files'][source]['sha256']
 shutil.copyfile(p,out/name);files[name]=edit['files'][source]
webm=out/'frontier-compatible.webm'
ff('-i',out/'frontier-iphone-light.mp4','-c:v','libvpx-vp9','-b:v','150k','-deadline','good','-cpu-used','4','-c:a','libopus','-b:a','64k',webm)
for name in ['frontier-full.mp4','frontier-iphone-light.mp4','frontier-compatible.webm']:
 p=out/name;ff('-xerror','-i',p,'-f','null','-')
 raw=p.read_bytes()
 j=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(p)]))
 assert abs(float(j['format']['duration'])-156)<.25
 assert {s['codec_name'] for s in j['streams']}==({'vp9','opus'} if name.endswith('webm') else {'h264','aac'})
 if name.endswith('mp4'):assert 0<raw.find(b'moov')<raw.find(b'mdat')
 log=subprocess.run(['ffmpeg','-hide_banner','-i',str(p),'-vn','-af','loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json','-f','null','-'],capture_output=True,text=True,check=True).stderr
 measurement=json.loads(log[log.rfind('{'):log.rfind('}')+1])
 assert -18<float(measurement['input_i'])<-14 and float(measurement['input_tp'])<-.3
 files[name]={'bytes':len(raw),'sha256':hashlib.sha256(raw).hexdigest(),'duration_seconds':float(j['format']['duration']),'decode_passed':True,'measured_audio':measurement}
assert files['frontier-iphone-light.mp4']['bytes']<4_500_000
ff('-ss','17.5','-i',out/'frontier-full.mp4','-frames:v','1',out/'frontier-poster.png')
receipt.update({'status':'OWNER_AUTHORIZED_EDITORIAL_RELEASE_CANDIDATE','editorial_source_sha256':edit['source_sha256'],'editorial_shot_count':35,'editorial_audio_packet_hash':audiohash(out/'frontier-full.mp4'),'editorial_source_audio_preserved':True,'new_ai_visuals':0,'fresh_real_world_footage':0,'owner_authorization':'Owner explicitly approved final acceptance, merge and publication; no independent physical-device or human-listening result inferred.','physical_iphone_acceptance':'PENDING','production_publication':'PENDING','files':files})
(out/'frontier-media-receipt.json').write_text(json.dumps(receipt,indent=2)+'\n')
print(json.dumps(receipt))
