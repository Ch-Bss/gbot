# instruments : échantillons du domaine public, accordés d'après leur hauteur mesurée
import numpy as np, soundfile as sf, re, os, glob, json, functools
from scipy.signal import resample_poly, butter, sosfilt, sosfiltfilt
SR=44100; B='/home/claude/musique/ech/'
NOTE={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def midi(n):
    m=re.match(r'([A-Ga-g])([#b]?)(-?\d)',n); return NOTE[m[1].upper()]+{'#':1,'b':-1,'':0}[m[2]]+12*(int(m[3])+1)
hz=lambda m: 440*2**((m-69)/12)
@functools.lru_cache(400)
def lit(f):
    x,sr=sf.read(f,dtype='float32',always_2d=True)
    if sr!=SR:
        from math import gcd
        g=gcd(sr,SR); x=resample_poly(x,SR//g,sr//g,axis=0).astype(np.float32)
    if x.shape[1]==1: x=np.repeat(x,2,1)
    x=x[:,:2]; e=np.abs(x).max(1); p=e.max() or 1; i=int(np.argmax(e>p*.02)); i=max(0,i-60); return x[i:].copy()
def hauteur(x,f0):
    """fréquence réelle autour de f0 (en Hz), par autocorrélation"""
    a=int(.12*SR); y=x[a:a+int(.6*SR)].mean(1); 
    if len(y)<4000: y=x[:int(.4*SR)].mean(1)
    y=y-y.mean(); n=1<<int(np.ceil(np.log2(len(y)*2))); F=np.fft.rfft(y*np.hanning(len(y)),n); r=np.fft.irfft(np.abs(F)**2)
    lo,hi=int(SR/(f0*1.12)),int(SR/(f0*.89))+1; k=lo+int(np.argmax(r[lo:hi])); 
    if 0<k<len(r)-1: a0,b0,c0=r[k-1],r[k],r[k+1]; d=(a0-c0)/(2*(a0-2*b0+c0)+1e-12); k=k+np.clip(d,-1,1)
    return SR/k, r[int(round(k))]/ (r[0]+1e-9)
class Notes:
    """instrument accordé : choisit l'échantillon le plus proche en hauteur et en force"""
    def __init__(s,motif,rex,octave=0,vel=None,coupe=None):
        s.z=[]; 
        for f in sorted(glob.glob(B+motif)):
            m=re.search(rex,os.path.basename(f)); 
            if not m: continue
            n=midi(m[1])+12*octave; v=(vel or {}).get(m[2],.7) if m.lastindex and m.lastindex>1 else .7; s.z.append([n,v,f,None])
        if not s.z: raise ValueError(motif)
    def choisit(s,m,v,alt=0):
        d=sorted(s.z,key=lambda z:(abs(z[0]-m)*1.0+abs(z[1]-v)*4.5)); z=d[0]
        if alt and len(d)>1 and abs(d[1][0]-m)<=2: z=d[1] if alt%2 else z
        if z[3] is None: x=lit(z[2]); f,q=hauteur(x,hz(z[0])); z[3]=(f,q)
        return z
if __name__=='__main__':
    V={'mf':.45,'f':.7,'ff':1.0}
    T={'koto':Notes('VCSL/Chordophones/Zithers/Dan Tranh/Normal/*.wav',r'^([A-Gb]#?\d)_(mf|ff|f)_',0,V),'strum':Notes('VCSL/Chordophones/Composite Chordophones/Strumstick/**/*Main*.wav',r'Main_([A-G]#?\d)_(vl\d)',0,{'vl2':.6,'vl3':1.0}) if glob.glob(B+'VCSL/Chordophones/Composite Chordophones/Strumstick/*Main*.wav') else None}
    print(glob.glob(B+'VCSL/Chordophones/Composite Chordophones/Strumstick/*')[:4])
    for k,t in T.items():
        if not t: continue
        for z in t.z[:60:3]:
            x=lit(z[2]); f,q=hauteur(x,hz(z[0])); print(k,os.path.basename(z[2]),z[0],'écart %.0f cents'%(1200*np.log2(f/hz(z[0]))),'q %.2f'%q,'%.1fs'%(len(x)/SR),'crête %.2f'%np.abs(x).max())
