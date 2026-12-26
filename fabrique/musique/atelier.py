# atelier de musique : instruments, pistes, réverbération, mixage. Échantillons CC0 (VCSL, VSCO 2 CE), réglages maison
from instr import *
from scipy.signal import fftconvolve, sosfilt, butter, iirpeak, tf2sos
RNG=np.random.default_rng(7)
db=lambda d: 10**(d/20)
VEL={'mf':.45,'f':.7,'ff':1.0,'mp':.3,'p':.2,'pp':.1,'fff':1.0,'v1':.3,'v2':.6,'v3':1.0,'vl1':.3,'vl2':.6,'vl3':1.0,'mf1':.45,'f1':.7}
_I={}
def I(nom):
    if nom in _I: return _I[nom]
    C='VCSL/Chordophones/Zithers/Dan Tranh/'; W='VCSL/Aerophones/Edge-blown Aerophones/'; V='VSCO/Strings/'
    D={'koto':(C+'Normal/*.wav',r'^([A-Gb]#?\d)_(mf|ff|f)_',0),'koto_vib':(C+'Vibrato/*.wav',r'^([A-G]#?\d)_vib_(mf|ff)_',0),
     'strum':('VCSL/Chordophones/Composite Chordophones/Strumstick/Finger/**/*.wav',r'Main_([A-G]#?\d)_(vl\d)',0),
     'alto':(W+'Baroque Alto Recorder/Sustain/*.wav',r'Sus_([A-G]#?\d)_',0),'alto_st':(W+'Baroque Alto Recorder/Staccato/*.wav',r'Stac_([A-G]#?\d)_',0),'soprano':(W+'Baroque Soprano Recorder/Sustain/*.wav',r'Sus_([A-G]#?\d)_',0),'soprano_st':(W+'Baroque Soprano Recorder/Staccato/*.wav',r'Stac_([A-G]#?\d)_',0),
     'tenor':(W+'Baroque Tenor Recorder/Sustain/*.wav',r'Sus_([A-G]#?\d)_',0),
     'violons':(V+'Violin Section/susVib/*.wav',r'_([A-G]#?\d)_(v\d)',0),'altos':(V+'Viola Section/susvib/*.wav',r'_([A-G]#?\d)_(v\d)',0),'celli':(V+'Cello Section/susvib/*.wav',r'_([A-G]#?\d)_(v\d)',0),'violons_sp':(V+'Violin Section/Spic/*.wav',r'_([A-G]#?\d)_(v\d)',0),'celli_sp':(V+'Cello Section/spic/*.wav',r'_([A-G]#?\d)_(v\d)',0),
     'cb':(V+'Solo Contrabass/Pizz/*.wav',r'_([A-G]#?\d)_(v\d)',0),'flute':('VSCO/Woodwinds/Flute/expvib/*.wav',r'_([A-G]#?\d)_(v\d)',0),'flute_st':('VSCO/Woodwinds/Flute/stac/*.wav',r'_([A-G]#?\d)_(v\d)',0),'violons_tr':(V+'Violin Section/Trem/*.wav',r'_([A-G]#?\d)_(v\d)',0)}
    m,r,o=D[nom]; s=Notes.__new__(Notes); s.z=[]
    for f in sorted(glob.glob(B+m,recursive=True)):
        q=re.search(r,os.path.basename(f))
        if q: s.z.append([midi(q[1])+12*(o+1),VEL.get(q[2],.7) if q.lastindex>1 else .7,f,None])
    if not s.z: raise ValueError((nom,sorted(glob.glob(B+m,recursive=True))[:3]))
    _I[nom]=s; return s
def lecture(x,rate):
    """relit x à la vitesse rate (tableau) : interpolation cubique"""
    p=np.concatenate([[0],np.cumsum(rate[:-1])])+1; p=p[p<len(x)-3]; i=p.astype(np.int64); f=(p-i)[:,None].astype(np.float32)
    a,b,c,d=x[i-1],x[i],x[i+1],x[i+2]; return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
def biquad(x,genre,f,q=.7,g=0):
    w=2*np.pi*f/SR; al=np.sin(w)/(2*q); A=10**(g/40); c=np.cos(w)
    if genre=='pic': b=[1+al*A,-2*c,1-al*A]; a=[1+al/A,-2*c,1-al/A]
    elif genre=='haut': b=[(1+c)/2,-(1+c),(1+c)/2]; a=[1+al,-2*c,1-al]
    elif genre=='bas': b=[(1-c)/2,1-c,(1-c)/2]; a=[1+al,-2*c,1-al]
    elif genre=='bande': b=[al,0,-al]; a=[1+al,-2*c,1-al]
    elif genre in('grave','aigu'):
        s=2*np.sqrt(A)*al
        if genre=='grave': b=[A*((A+1)-(A-1)*c+s),2*A*((A-1)-(A+1)*c),A*((A+1)-(A-1)*c-s)]; a=[(A+1)+(A-1)*c+s,-2*((A-1)+(A+1)*c),(A+1)+(A-1)*c-s]
        else: b=[A*((A+1)+(A-1)*c+s),-2*A*((A-1)+(A+1)*c),A*((A+1)+(A-1)*c-s)]; a=[(A+1)-(A-1)*c+s,2*((A-1)-(A+1)*c),(A+1)-(A-1)*c-s]
    return sosfilt(np.array([[b[0]/a[0],b[1]/a[0],b[2]/a[0],1,a[1]/a[0],a[2]/a[0]]]),x,axis=0).astype(np.float32)
class Mixage:
    def __init__(s,duree,graine=7): s.n=int(duree*SR); s.p={}; s.r=np.random.default_rng(graine)
    def piste(s,nom,gain=0,pan=0,rev=.2,eq=(),larg=1.0):
        s.p[nom]=dict(b=np.zeros((s.n,2),np.float32),gain=gain,pan=pan,rev=rev,eq=eq,larg=larg); return nom
    def pose(s,nom,t,y,g=1.0):
        i=int(t*SR); b=s.p[nom]['b']
        if i<0: y=y[-i:]; i=0
        n=min(len(y),s.n-i)
        if n>0: b[i:i+n]+=y[:n]*g
    def rendu(s,ir,mouille=1.0,niveaux=None):
        """niveaux : force visée de chaque piste (dB, mesurée sur ses passages joués) ; à défaut, gain de la piste"""
        sec=np.zeros((s.n,2),np.float32); env=np.zeros((s.n,2),np.float32); s.niv={}
        for k,p in s.p.items():
            y=p['b']
            if niveaux and k in niveaux:
                z=y
                for e in p['eq']: z=biquad(z,*e)
                h=int(.2*SR); q=np.sqrt((z[:len(z)//h*h].reshape(-1,h,2)**2).mean((1,2))); q=q[q>q.max()*.12]; act=20*np.log10(np.sqrt((q**2).mean())+1e-9) if len(q) else -99; p['gain']=niveaux[k]-act
            for e in p['eq']: y=biquad(y,*e)
            if p['larg']!=1: m=y.mean(1,keepdims=True); y=m+(y-m)*p['larg']
            a=(p['pan']+1)*np.pi/4; y=y*np.array([np.cos(a),np.sin(a)],np.float32)*1.414*db(p['gain']); sec+=y; env+=y*p['rev']; s.niv[k]=20*np.log10(np.sqrt((y**2).mean())+1e-9)
        w=np.stack([fftconvolve(env[:,c],ir[:,c])[:s.n] for c in (0,1)],1); return sec+w*mouille
def salle(duree=2.4,pre=.018,brillance=5200,graine=3,premieres=True):
    """réponse d'une salle : premières réflexions puis bruit décroissant, les aigus s'éteignent plus vite"""
    r=np.random.default_rng(graine); n=int(duree*1.15*SR); t=np.arange(n)/SR; o=np.zeros((n,2),np.float32)
    for lo,hi,k in ((60,250,1.05),(250,1000,1.0),(1000,3000,.8),(3000,brillance,.55),(brillance,11000,.3)):
        b=sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),r.standard_normal((n,2)),axis=0); o+=(b*np.exp(-6.91*t/(duree*k))[:,None]).astype(np.float32)*(1 if hi<4000 else .7)
    o*=np.clip(t/.03,0,1)[:,None]; p=int(pre*SR); o=np.concatenate([np.zeros((p,2),np.float32),o])
    if premieres:
        for d,g in ((.011,.5),(.017,.42),(.023,.36),(.031,.3),(.043,.24),(.057,.18)):
            for c in (0,1): o[int((d+r.uniform(0,.004))*SR),c]+=g*3
    return o/np.sqrt((o**2).sum(0)).mean()*.9
# ---------- gestes ----------
def pince(M,piste,inst,t,m,v=.7,duree=None,declin=None,glisse=None,humain=.006,dt=0,vib=None,g=1.0):
    """corde pincée ; glisse = (demi-tons, début, durée) : la corde est tirée après l'attaque ; vib=(vitesse, cents, début)"""
    t=t+M.r.normal(0,humain)+dt; v=float(np.clip(v*(1+M.r.normal(0,.05)),.05,1.2)); z=I(inst).choisit(m,v,int(M.r.integers(0,2))); x=lit(z[2]); f=z[3][0]; n=int(min(len(x)*z[3][0]/hz(m) if False else 6.0,(duree or 4)+.35)*SR)
    r=np.full(n,hz(m)/f,np.float64); T=np.arange(n)/SR
    if glisse: d,a,b=glisse; r*=2**(d*np.clip((T-a)/b,0,1)**1.5/12) if d>=0 or True else 1
    if vib: r*=2**(vib[1]/1200*np.sin(2*np.pi*vib[0]*np.maximum(0,T-vib[2]))*np.clip((T-vib[2])/.3,0,1))
    y=lecture(x,r); T=T[:len(y)]; k=np.abs(x[:SR]).max() or 1; y=y/k*(v**1.25)
    if declin: y=y*np.exp(-T/declin)[:,None]
    if duree: y=y*np.clip(1-(T-duree)/.3,0,1)[:,None]**1.5
    M.pose(piste,t,y.astype(np.float32),g)
def souffle(M,piste,inst,t,m,duree,v=.7,attaque=.05,fin=.12,de=None,vib=(5.0,22,.45),amp=None,air=.12,corps=.0,tombe=None,humain=.004,g=1.0,saut=.06):
    """flûte : de = écart de départ en demi-tons (glissé d'attaque), tombe = chute finale en demi-tons, air = souffle"""
    t=t+M.r.normal(0,humain); z=I(inst).choisit(m,v); x=lit(z[2]); f=z[3][0]; n=int((duree+fin)*SR); T=np.arange(n)/SR; r=np.full(n,hz(m)/f,np.float64)
    if de: r*=2**(de*np.exp(-T/saut)/12)
    ph=vib[0]*(1+.05*np.sin(2*np.pi*.37*T+M.r.uniform(0,6))); pv=2*np.pi*np.cumsum(ph)/SR; mv=np.clip((T-vib[2])/.5,0,1); s=np.sin(pv)*mv; r*=2**(vib[1]*s/1200)*2**(M.r.normal(0,3)/1200)
    if tombe: r*=2**(tombe*np.clip((T-(duree-.16))/.26,0,1)**2/12)
    a0=int(.03*SR) if len(x)>SR else 0; y=lecture(x[a0:],r); 
    if len(y)<n: # prolonge la partie stable
        L=len(y); b=y[int(L*.35):int(L*.85)]; c=min(len(b)//3,int(.15*SR)); q=y[:int(L*.85)]
        while len(q)<n: w=np.linspace(0,1,c)[:,None]; q=np.concatenate([q[:-c],q[-c:]*(1-w)+b[:c]*w,b[c:]])
        y=q
    y=y[:n]; T=T[:len(y)]; k=np.sqrt((y[int(min(.1*SR,len(y)*.2)):int(.5*SR)]**2).mean())*3 or 1; y=y/k; e=np.clip(T/attaque,0,1)**.8*np.clip((duree+fin-T)/fin,0,1)**1.2; e=e*(1+.13*s[:len(y)])
    if amp is not None: e=e*np.interp(T/duree,np.linspace(0,1,len(amp)),amp)
    if corps: y=y+corps*(y**2-(y**2).mean())*1.2+corps*.7*y**3
    if air:
        w=M.r.standard_normal((len(y),1)).astype(np.float32); h=hz(m); q=sum(biquad(w,'bande',min(h*j,9000),4)*c for j,c in ((1,1.0),(2,.8),(3,.45)))+biquad(biquad(w,'haut',1800),'bas',6500)*.10
        ea=(np.exp(-T/.07)*2.0+.55)*np.clip(T/.012,0,1); y=y+np.repeat(q,2,1)*ea[:,None]*air
    M.pose(piste,t,(y*e[:,None]*(v**1.1)*.34).astype(np.float32),g)
def nappe(M,piste,inst,t,m,duree,v=.5,attaque=.6,fin=.9,g=1.0):
    z=I(inst).choisit(m,v); x=lit(z[2]); n=int((duree+fin)*SR); y=lecture(x,np.full(n,hz(m)/z[3][0]*2**(M.r.normal(0,4)/1200))); 
    if len(y)<n:
        L=len(y); a,b=int(L*.25),int(L*.8); c=min(int(.5*SR),(b-a)//3); q=y[:b]
        while len(q)<n: w=np.linspace(0,1,c)[:,None]; q=np.concatenate([q[:-c],q[-c:]*np.sqrt(1-w)+y[a:a+c]*np.sqrt(w),y[a+c:b]])
        y=q[:n]
    T=np.arange(len(y))/SR; k=np.sqrt((y[int(.3*SR):int(1.2*SR)]**2).mean())*3 or 1; e=np.clip(T/attaque,0,1)**1.4*np.clip((duree+fin-T)/fin,0,1)**1.4; M.pose(piste,t,(y/k*e[:,None]*v*.34).astype(np.float32),g)
def coup(M,piste,motif,t,v=.8,h=1.0,courbe=None,declin=None,humain=.004,g=1.0,debut=0,long=None):
    """percussion : motif de fichier (un tirage au sort s'il y en a plusieurs), h = vitesse de lecture, courbe = (h0,h1,durée) glissé de hauteur"""
    F=_fich(motif); f=F[int(M.r.integers(0,len(F)))]; x=lit(f); t=t+M.r.normal(0,humain); n=int(min(len(x)/h,(long or 9)*SR)); r=np.full(n,h*2**(M.r.normal(0,8)/1200),np.float64); T=np.arange(n)/SR
    if courbe: r*=courbe[0]+(courbe[1]-courbe[0])*np.clip(T/courbe[2],0,1)
    y=lecture(x,r); T=T[:len(y)]; y=y/(np.abs(x).max() or 1)*v**1.2
    if declin: y=y*np.exp(-T/declin)[:,None]
    if long: y=y*np.clip((long-T)/.05,0,1)[:,None]
    M.pose(piste,t,y.astype(np.float32),g)
@functools.lru_cache(200)
def _fich(m):
    F=sorted(f for q in m.split('|') for f in glob.glob(B+'VCSL/'+q,recursive=True))
    if not F: raise ValueError(m)
    return F
MB='Membranophones/Struck Membranophones/'; IS='Idiophones/Struck Idiophones/'
def odaiko(M,p,t,v=1.0,g=1.0):
    """grand tambour : grosse caisse grave, peau et coup sourd"""
    coup(M,p,MB+'Bass Drum 2/**/*hit_ff.wav|'+MB+'Bass Drum 2/**/*hit_f.wav',t,v,.86,g=g*.95,long=2.6); coup(M,p,MB+'Legacy Toms/tenor_lower/*fff*',t,v,.52,declin=.35,g=g*.55)
    n=int(.9*SR); T=np.arange(n)/SR; f=50+46*np.exp(-T/.035); y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-T/.24)*np.clip(T/.002,0,1); M.pose(p,t,np.repeat(y[:,None],2,1).astype(np.float32)*.62*v**1.3,g)
def chudaiko(M,p,t,v=.8,h=.74,g=1.0): coup(M,p,MB+'Legacy Toms/tenor_lower/*'+('fff' if v>.75 else 'ff' if v>.5 else 'f')+'_rr*',t,v,h,declin=.42,g=g)
def shime(M,p,t,v=.6,h=1.42,g=1.0): coup(M,p,MB+'Rope Tension/Low/*vl'+('3' if v>.6 else '2')+'*'.replace('Rope','Rope') if False else MB+'Snare Drum, Rope Tension/Low/*vl'+('3' if v>.6 else '2')+'*',t,v,h,declin=.07,g=g)
def fuchi(M,p,t,v=.6,g=1.0): coup(M,p,IS+'Claves/**/Claves1_Hit_v2*',t,v,.62,declin=.05,g=g)
def hyoshigi(M,p,t,v=.9,g=1.0): coup(M,p,IS+'Claves/**/claves_ff.wav',t,v,1.02,declin=.09,humain=.002,g=g); coup(M,p,IS+'Claves/**/Claves2_Hit_v3*',t+.004,v*.6,1.31,declin=.06,humain=.001,g=g)
def tsuzumi(M,p,t,v=.8,genre='pon',g=1.0):
    if genre=='pon': coup(M,p,MB+'Conga/**/Conga_HitN_v3*',t,v,1.18,courbe=(.90,1.13,.13),declin=.20,g=g)
    else: coup(M,p,MB+'Bongos/**/BongoH_HitMuted1_v3*',t,v,1.32,declin=.05,g=g)
def kane(M,p,t,v=.5,ouvert=False,g=1.0): coup(M,p,IS+'Agogo Bells/**/Agogo_High_v2*',t,v,1.55,declin=.22 if ouvert else .035,g=g)
def rin(M,p,t,v=.6,h=1.0,g=1.0): coup(M,p,IS+'Hand Bells, Nepalese/**/HB_1.wav',t,v,h,g=g,long=7)
def gong(M,p,t,v=.7,h=.8,g=1.0): coup(M,p,IS+'Gong 1/**/gong_f.wav',t,v,h,g=g,long=8)
def shamisen(M,p,t,m,v=.8,duree=None,glisse=None,g=1.0,declin=None):
    """corde de luth raccourcie, peau de chat remplacée par un tambour à main : attaque sèche du plectre"""
    pince(M,p,'strum',t,m,v,duree or .9,declin or (.34 if m>62 else .46),glisse,.004,g=g); coup(M,p,MB+'Frame Drum/**/HDrumS_HitMuted_v2*',t,v*.8,1.9,declin=.018,humain=.001,g=g*.5)
def finition(y,lufs=-18,crete=-1.2,fondu=(.004,.05)):
    """grave nettoyé, compression douce, limiteur, niveau sonore mesuré"""
    import pyloudnorm as pl
    y=biquad(y,'haut',32,.7); m=pl.Meter(SR); y=y*db(lufs-m.integrated_loudness(y)); e=np.sqrt(fftconvolve((y**2).mean(1),np.ones(int(.05*SR))/int(.05*SR),mode='same').clip(1e-9)); s=db(lufs+7); gr=np.where(e>s,(s/e)**.35,1.0); y=y*gr[:,None]; y=y*db(lufs-m.integrated_loudness(y)); c=db(crete)
    p=np.abs(y).max(1); k=np.minimum(1,c/np.maximum(p,1e-9)); from scipy.ndimage import minimum_filter1d,uniform_filter1d
    k=uniform_filter1d(minimum_filter1d(k,int(.012*SR)),int(.006*SR)); y=y*k[:,None]; y=np.clip(y,-c,c)
    a,b=int(fondu[0]*SR),int(fondu[1]*SR); y[:a]*=np.linspace(0,1,a)[:,None]; y[-b:]*=np.linspace(1,0,b)[:,None]; return y.astype(np.float32),m.integrated_loudness(y),20*np.log10(np.abs(y).max())
def bilan(M,ir=None):
    """force de chaque piste, entière puis telle qu'un téléphone la rend (au-dessus de 280 Hz)"""
    o={}
    for k,p in M.p.items():
        y=p['b']
        for e in p['eq']: y=biquad(y,*e)
        y=y*db(p['gain']); t=biquad(biquad(y,'haut',280,.7),'haut',280,.7); h=int(.2*SR); f=lambda z: (lambda q: 20*np.log10(np.sqrt((q[q>q.max()*.12]**2).mean())+1e-9) if q.max()>0 else -99)(np.sqrt((z[:len(z)//h*h].reshape(-1,h,2)**2).mean((1,2))))
        o[k]=(round(float(f(y)),1),round(float(f(t)),1))
    return o
