"""Reproduce the owner-approved editorial recut from verified existing footage.
No generated images, new voice or new soundtrack. Keep the original audio track.
"""
import cv2,hashlib,json,subprocess,sys
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import numpy as np
src=Path(sys.argv[1]);out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
expected='694cd4258b99c8c72c6ecf9c3360ab257ae0babb9442391bfac72d2124fa41ad'
assert hashlib.sha256(src.read_bytes()).hexdigest()==expected
W,H,FPS=960,540,24
shots=[(0,4,0,4,'wide','',''),(4,8.5,5,9.5,'wide','',''),(8.5,14,15,20.5,'screen','The work behind the questions','Public interface capture | 3 Dec 2026')]
chapters=[(14,28,'Operations | real evidence','391 anonymised jobs | recorded revenue is not profit or savings'),(28,40,'Experience meets learning','Completed applied AI study | ongoing cloud study'),(40,52,'See the signal','Synthetic risk demonstration | not a validated prediction'),(52,64,'VELYQUA | living water','Public prototype | observations, manual tests and care history'),(64,74,'ORQEVIA | accountable intelligence','Public walkthrough | not private runtime evidence'),(74,86,'THE PORTAL | inquiry','Research hypotheses | not established discoveries'),(86,98,'Living Worlds | choices','Public illustrated practice | imagined worlds'),(98,111,'Sky Tablet | Project Genesis','Exploratory research | not verified science')]
for a,b,t,d in chapters:
    shots.extend([(a,a+2.75,a+.7,a+3.45,'wide','',''),(a+2.75,b-3.1,a+3.45,b-3.25,'screen',t,d),(b-3.1,b,b-3.9,b-.8,'detail',t,d)])
shots.extend([(111,119,111.45,118.55,'wide','',''),(119,127,119.45,126.55,'wide','',''),(127,135,127.45,134.55,'wide','',''),(135,138.6,16.1,19.7,'screen','Observe carefully','Public operating-evidence interface capture'),(138.6,142.2,65.1,68.7,'screen','Ask better questions','Public ORQEVIA walkthrough'),(142.2,146,99.0,102.8,'screen','Keep learning','Public research interface | exploratory'),(146,150,89.3,93.3,'screen','Explore the work','Public Living Worlds interface | imagined narrative'),(150,156,147.3,153.3,'wide','','')])
assert round(shots[0][0]*FPS)==0 and round(shots[-1][1]*FPS)==156*FPS
for x,y in zip(shots,shots[1:]):assert x[1]==y[0]
cv2.setNumThreads(1)
font='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';ft=ImageFont.truetype(bold,22);fs=ImageFont.truetype(font,15)
video=out/'Beyond-Boundaries-Editorial-Review.mp4'
proc=subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',str(src),'-map','0:v','-map','1:a:0','-c:v','libx264','-threads','3','-preset','veryfast','-crf','20','-profile:v','baseline','-level','3.1','-pix_fmt','yuv420p','-c:a','copy','-t','156','-movflags','+faststart',str(video)],stdin=subprocess.PIPE)
cap=cv2.VideoCapture(str(src));assert cap.isOpened();assert abs(cap.get(cv2.CAP_PROP_FPS)-24)<.01
for a,b,u,v,mode,title,disclosure in shots:
    n=round(b*FPS)-round(a*FPS)
    if mode!='wide':
        back=Image.new('RGB',(W,H),(9,19,29));d=ImageDraw.Draw(back);d.text((22,6),title,font=ft,fill=(235,240,239));d.text((22,515),disclosure,font=fs,fill=(203,213,217));base=cv2.cvtColor(np.asarray(back),cv2.COLOR_RGB2BGR)
    cur=-1;frame=None
    for i in range(n):
        idx=int(round((u+(v-u)*i/n)*FPS))
        if cur<0 or idx<cur or idx-cur>8:
            cap.set(cv2.CAP_PROP_POS_FRAMES,idx);ok,frame=cap.read();assert ok,(idx,mode);cur=idx
        else:
            while cur<idx:
                ok,frame=cap.read();assert ok,(idx,mode);cur+=1
        if mode=='wide':img=frame
        else:
            crop=frame[95:457,351:929] if mode=='screen' else frame[129:443,389:907]
            h,w=crop.shape[:2];ratio=min(904/w,472/h);nw,nh=round(w*ratio),round(h*ratio);c=cv2.resize(crop,(nw,nh),interpolation=cv2.INTER_CUBIC)
            img=base.copy();left=(W-nw)//2;top=36+(472-nh)//2;img[top:top+nh,left:left+nw]=c
        proc.stdin.write(np.ascontiguousarray(img).tobytes())
    print(f'{a:6.2f}-{b:6.2f} {mode} {title}',flush=True)
cap.release();proc.stdin.close();assert proc.wait()==0
light=out/'Beyond-Boundaries-Editorial-iPhone.mp4'
subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(video),'-vf','scale=640:360:flags=lanczos','-c:v','libx264','-threads','3','-profile:v','baseline','-level','3.0','-preset','fast','-b:v','140k','-maxrate','230k','-bufsize','460k','-pix_fmt','yuv420p','-c:a','aac','-ac','2','-ar','44100','-b:a','64k','-movflags','+faststart',str(light)],check=True)
receipt={'status':'REVIEW_ONLY','source_sha256':expected,'source_audio_preserved_in_master':True,'new_ai_visuals':0,'fresh_real_world_footage':0,'shot_count':len(shots),'output_duration_seconds':156,'original_captured_interface_width_px':578,'reframed_interface_width_px':754,'shot_plan':shots,'files':{}}
for p in (video,light):
    raw=p.read_bytes();assert 0<raw.find(b'moov')<raw.find(b'mdat');j=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(p)]));assert abs(float(j['format']['duration'])-156)<.25;assert {s['codec_name'] for s in j['streams']}=={'h264','aac'}
    subprocess.run(['ffmpeg','-v','error','-xerror','-i',str(p),'-f','null','-'],check=True)
    receipt['files'][p.name]={'bytes':len(raw),'sha256':hashlib.sha256(raw).hexdigest(),'decode_passed':True,'duration_seconds':float(j['format']['duration'])}
assert light.stat().st_size<4_500_000
(out/'editorial-receipt.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps(receipt['files']),flush=True)
