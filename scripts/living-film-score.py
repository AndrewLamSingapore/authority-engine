"""Original procedural instrumental audition, not a licensed recording or approved final score."""
import numpy as np
import soundfile as sf
from pathlib import Path
import sys
sr=48000
D=float(sys.argv[2]) if len(sys.argv)>2 else 183.0
if not 20<=D<=600: raise ValueError('duration must be 20–600 seconds')
n=int(sr*D); out=np.zeros((n,2),np.float32)
beat=D/224
chords=[(45,52,60,64),(41,48,57,60),(48,55,60,64),(43,50,59,62),(45,52,57,64),(41,48,60,64),(48,55,62,67),(43,50,57,62)]
def hz(m): return 440*2**((m-69)/12)
def add(start,dur,note,amp,pan,kind):
 i=int(start*sr); size=min(int(dur*sr),n-i)
 if size<=0:return
 t=np.arange(size,dtype=np.float32)/sr; f=hz(note); ph=2*np.pi*f*t
 if kind=='keys':
  y=(np.sin(ph)+.26*np.sin(2.002*ph)*np.exp(-t*1.7)+.09*np.sin(3.01*ph)*np.exp(-t*3))*np.exp(-t*1.65)*(1-np.exp(-t*85))
 elif kind=='pad':
  y=(np.sin(ph)+.35*np.sin(ph*1.003+.4)+.17*np.sin(ph*2+.8)) * np.minimum(1,t/.9)*np.minimum(1,np.maximum(0,(dur-t)/1.5))
 else:
  y=np.sin(ph+.11*np.sin(2*np.pi*3.4*t))*np.exp(-t*2.1)*(1-np.exp(-t*45))
 y=y*amp*np.minimum(1,np.maximum(0,(dur-t)/.18))
 out[i:i+size,0]+=y*np.sqrt((1-pan)/2);out[i:i+size,1]+=y*np.sqrt((1+pan)/2)
for bar in range(56):
 start=bar*4*beat; p=bar/55
 lift=np.interp(p,[0,.18,.38,.57,.76,.88,1],[.25,.46,.58,.69,.88,1,.32])
 chord=chords[bar%8] if bar<52 else [(41,48,57,60),(43,50,59,62),(45,52,60,64),(45,52,57,64)][bar-52]
 for j,m in enumerate(chord): add(start,4*beat+.75,m,.020*lift,(-.55+j*.36),'pad')
 for k,j in enumerate([0,2,1,3,2,1,3,2]):
  if bar<5 and k%2:continue
  if bar>52 and k%2:continue
  add(start+k*.5*beat,2.0,chord[j]+(12 if j==3 else 0),.048*lift*(1 if k in [0,4] else .63),-.28+.56*(j%2),'keys')
 if 12<=bar<=49:
  for k in [0,2]:add(start+k*beat,1.8,chord[0]-12,.033*lift,0,'bass')
 if 31<=bar<=49 and bar%2==0:
  add(start+beat,2.6,chord[-1]+12,.015*lift,.35,'keys')
for delay,gain in [(0.091,.13),(.173,.09),(.251,.045)]:
 d=int(delay*sr);out[d:]+=gain*out[:-d,::-1]
out[:int(sr*1.5)]*=np.linspace(0,1,int(sr*1.5))[:,None]
out[-int(sr*5):]*=np.linspace(1,0,int(sr*5))[:,None]
out*=.56/max(np.max(np.abs(out)),1e-6)
sf.write(Path(sys.argv[1]),out,sr,subtype='PCM_24')
