"""Original animated Genesis research sequence. No media provider calls."""
import math, random, subprocess, sys, wave
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import numpy as np
W,H,FPS,DURATION=960,540,24,24
out=Path(sys.argv[1] if len(sys.argv)>1 else 'frontier-output');out.mkdir(parents=True,exist_ok=True)
font=lambda n,b=False:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if b else '')+'.ttf',n)
f14,f20,f36=font(14),font(20),font(36,True)
white=(235,243,241);gold=(238,190,112);teal=(109,215,200);muted=(155,184,193)
r=random.Random(43120);stars=[(r.random()*W,r.random()*H,r.uniform(.4,2),r.randrange(60,185)) for _ in range(210)]
y,x=np.mgrid[0:H,0:W];g=np.exp(-((x-710)**2/135000+(y-230)**2/80000));base=Image.fromarray(np.stack([5+13*g,12+27*g,22+35*g],axis=-1).astype(np.uint8))
texts=[(('What if a marker','were only one key?'),('Geometry establishes a frame.','A unique address needs more.')),(('An external','reference.'),('Simulated signals and celestial','cycles constrain a model.')),(('Evidence before','conclusions.'),('Python compares competing keys.','Uncertainty is part of the answer.'))]
def frame(t):
 im=base.copy();d=ImageDraw.Draw(im,'RGBA');b=min(2,int(t/8));q=t%8;cx,cy=704,250;a=t*.18
 for sx,sy,rr,op in stars:
  px=(sx+t*rr*3)%W;py=(sy+t*.6)%H;d.ellipse((px-rr/2,py-rr/2,px+rr/2,py+rr/2),fill=(205,226,238,op))
 if b==0:
  for z in (95,130,170):d.ellipse((cx-z,cy-z*.65,cx+z,cy+z*.65),outline=(109,215,200,60),width=1)
  pts=[(cx+140*math.cos(a+i*math.pi/2),cy+62*math.sin(a+i*math.pi/2)+60) for i in range(4)]
  for i in sorted(range(4),key=lambda i:pts[i][1]+pts[(i+1)%4][1]):d.polygon([(cx,cy-140),pts[i],pts[(i+1)%4]],fill=(95+i*22,106+i*14,107+i*8),outline=gold)
  d.line((cx,cy-170,cx,cy+165),fill=teal,width=1);d.text((cx+8,cy-170),'REFERENCE AXIS',font=f14,fill=teal)
 elif b==1:
  for i in range(8):
   px=cx+155*math.cos(i*math.pi/4+a);py=cy+120*math.sin(i*math.pi/4+a);d.line((px,py,cx,cy),fill=(109,215,200,100),width=2)
   s=(q*.35+i*.13)%1;bx=px+(cx-px)*s;by=py+(cy-py)*s;d.ellipse((bx-4,by-4,bx+4,by+4),fill=gold);d.ellipse((px-5,py-5,px+5,py+5),fill=teal)
  for rr in (24,45,65):d.ellipse((cx-rr,cy-rr,cx+rr,cy+rr),outline=(238,190,112,100),width=1)
  d.ellipse((cx-12,cy-12,cx+12,cy+12),fill=gold);d.text((cx-70,cy+155),'SYNTHETIC SIGNALS',font=f14,fill=muted)
 else:
  for j in range(9):
   for i in range(9):
    bx=cx-144+i*34;by=cy-144+j*34;op=int(35+200*math.exp(-((i-5)**2+(j-3)**2)/(6-4*min(q/6,1))))
    d.rounded_rectangle((bx,by,bx+26,by+26),radius=3,fill=(109,215,200,op),outline=(109,215,200,100))
  bx=cx-144+5*34;by=cy-144+3*34;d.rounded_rectangle((bx-3,by-3,bx+29,by+29),radius=5,outline=gold,width=2);d.text((cx-144,cy+170),'ILLUSTRATIVE CANDIDATE GRID',font=f14,fill=muted)
 d.rectangle((0,0,480,H),fill=(5,12,22,225));d.line((48,66,410,66),fill=teal,width=1);d.text((48,38),'PROJECT GENESIS  /  RESEARCH INTERLUDE',font=f14,fill=teal)
 for i,line in enumerate(texts[b][0]):d.text((48,151+i*47),line,font=f36,fill=white)
 for i,line in enumerate(texts[b][1]):d.text((48,276+i*30),line,font=f20,fill=muted)
 d.text((48,398),'HYPOTHESIS TESTING',font=f20,fill=gold);d.text((48,429),'Synthetic experiment; no ancient code established.',font=f14,fill=white)
 d.line((48,490,912,490),fill=(109,215,200,65),width=1);d.line((48,490,48+864*t/24,490),fill=teal,width=2);d.text((48,504),'AUTHORITY ENGINE  /  THE INTELLIGENCE FRONTIER',font=f14,fill=muted);d.text((855,504),f'{b+1:02d} / 03',font=f14,fill=muted)
 return Image.blend(Image.new('RGB',(W,H)),im,max(0,min(1,q/.35,(8-q)/.35)))
sr=48000;t=np.arange(sr*24)/sr;audio=np.zeros((len(t),2))
for j,ch in enumerate([(55,82.41,110,164.81),(55,87.31,130.81,174.61),(65.41,98,130.81,196)]):
 local=t-j*8;gate=np.clip(local/1.5,0,1)*np.clip((8-local)/1.5,0,1)
 for i,f in enumerate(ch):
  s=.0986*gate*np.sin(2*np.pi*f*t+.2*np.sin(2*np.pi*.12*t+i));audio[:,0]+=s*(1-i*.08);audio[:,1]+=s*(.73+i*.08)
with wave.open(str(out/'sound.wav'),'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((audio*32767).astype('<i2').tobytes())
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','960x540','-r','24','-i','-','-i',str(out/'sound.wav'),'-c:v','libx264','-preset','ultrafast','-crf','23','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart','-shortest',str(out/'genesis-interlude.mp4')],stdin=subprocess.PIPE)
for i in range(576):p.stdin.write(frame(i/24).tobytes())
p.stdin.close();assert p.wait()==0
(out/'sound.wav').unlink();frame(12).save(out/'interlude-poster.png')
