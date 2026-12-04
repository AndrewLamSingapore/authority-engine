"""Install only the exact hash-pinned natural film render. Retain historical source in Git."""
import hashlib,json,shutil,subprocess,sys
from pathlib import Path
src=Path(sys.argv[1]);out=Path('public/cinematic-assets')
receipt=json.loads((src/'receipt.json').read_text())
expected={'Beyond-Boundaries-Natural-Review.mp4':('frontier-full.mp4','694cd4258b99c8c72c6ecf9c3360ab257ae0babb9442391bfac72d2124fa41ad'),'Beyond-Boundaries-Natural-iPhone.mp4':('frontier-iphone-light.mp4','91ede4ba6da9b1c5658e752cca16a3f5e444437f975f061dc49f57b561063da0')}
files={}
for old,(new,digest) in expected.items():
 raw=(src/old).read_bytes();assert hashlib.sha256(raw).hexdigest()==digest
 assert receipt['files'][old]['sha256']==digest
 shutil.copyfile(src/old,out/new);files[new]=receipt['files'][old]
shutil.copyfile(src/'captions.vtt',out/'frontier-captions.vtt')
def ff(*args):subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*map(str,args)],check=True)
webm=out/'frontier-compatible.webm'
ff('-i',out/'frontier-iphone-light.mp4','-c:v','libvpx-vp9','-b:v','150k','-deadline','good','-cpu-used','4','-c:a','libopus','-b:a','64k',webm)
ff('-xerror','-i',webm,'-f','null','-')
p=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(webm)]))
assert abs(float(p['format']['duration'])-156)<.25
assert {s['codec_name'] for s in p['streams']}=={'vp9','opus'}
raw=webm.read_bytes();files[webm.name]={'bytes':len(raw),'sha256':hashlib.sha256(raw).hexdigest(),'duration_seconds':float(p['format']['duration']),'decode_passed':True}
# Use the existing recorded opening, not a new synthetic still.
ff('-ss','2.5','-i',out/'frontier-full.mp4','-frames:v','1',out/'frontier-poster.png')
receipt.update({'status':'OWNER_AUTHORIZED_RELEASE_CANDIDATE','source_run':47341766999,'files':files,'owner_authorization':'Owner explicitly approved proceeding on 4 December 2026; physical viewing and listening not independently established.','physical_iphone_acceptance':'PENDING','production_publication':'PENDING'})
(out/'frontier-media-receipt.json').write_text(json.dumps(receipt,indent=2)+'\n')
print(json.dumps(receipt))
