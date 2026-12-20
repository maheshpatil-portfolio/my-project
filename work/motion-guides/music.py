import numpy as np, sys, wave
from scipy.signal import butter, sosfilt
SR=48000; T=8.0; N=int(SR*T); t=np.arange(N)/SR; B=0.5
rng=np.random.default_rng(3)
def lp(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def place(buf,sig,at,g=1.0):
    i=int(at*SR); j=min(N,i+len(sig)); buf[i:j]+=sig[:j-i]*g
def env(n,a,d): 
    e=np.exp(-np.arange(n)/SR/d); k=int(a*SR); 
    if k>0: e[:k]*=np.linspace(0,1,k)
    return e
def kick(d=0.45,f0=150,f1=45):
    n=int(d*SR); tt=np.arange(n)/SR; f=f1+(f0-f1)*np.exp(-tt*28); ph=2*np.pi*np.cumsum(f)/SR
    s=np.sin(ph)*np.exp(-tt*7)+0.3*np.sin(ph*2)*np.exp(-tt*30); s[:40]+=rng.normal(0,.6,40); return np.tanh(s*1.6)
def hat(d=0.06): n=int(d*SR); return hp(rng.normal(0,1,n),7000)*env(n,0,0.018)
def clap(d=0.25):
    n=int(d*SR); x=bp(rng.normal(0,1,n),900,4000); e=np.zeros(n)
    for o in (0,0.011,0.022): k=int(o*SR); e[k:]+=np.exp(-np.arange(n-k)/SR/0.05)
    return x*e*.6
def boom(d=2.0):
    n=int(d*SR); tt=np.arange(n)/SR; f=32+60*np.exp(-tt*6); s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*1.8)
    nz=lp(rng.normal(0,1,n),1800)*np.exp(-tt*6)*.7; return np.tanh((s+nz)*1.3)
def riser(d,f0=300,f1=6000):
    n=int(d*SR); x=rng.normal(0,1,n); out=np.zeros(n); seg=n//24
    for k in range(24):
        fc=f0*(f1/f0)**(k/23); a,b=k*seg,(k+1)*seg if k<23 else n
        out[a:b]=bp(x,fc*.6,min(fc*1.6,SR/2-100))[a:b]
    return out*np.linspace(0,1,n)**2
def whoosh(d=0.35):
    n=int(d*SR); x=rng.normal(0,1,n); e=np.sin(np.linspace(0,np.pi,n))**2; return bp(x,600,3500)*e*.5
def tone(f,d,a=0.005,dec=0.6,kind='sine'):
    n=int(d*SR); tt=np.arange(n)/SR
    if kind=='bell': s=np.sin(2*np.pi*f*tt)+.5*np.sin(2*np.pi*f*2.76*tt)*np.exp(-tt*4)+.25*np.sin(2*np.pi*f*5.4*tt)*np.exp(-tt*8)
    elif kind=='pluck': s=sum(np.sin(2*np.pi*f*h*tt)/h*np.exp(-tt*h*3) for h in range(1,7))
    else: s=np.sin(2*np.pi*f*tt)
    return s*env(n,a,dec)
def pad(freqs,d,cut=1400):
    n=int(d*SR); tt=np.arange(n)/SR; s=np.zeros(n)
    for f in freqs:
        for det in (-0.12,0,0.11):
            ff=f*2**(det/12); s+=2*((tt*ff)%1)-1
    s=lp(s/len(freqs)/3,cut,4); e=np.minimum(1,tt/1.2)*np.minimum(1,(d-tt)/1.0); return s*e
def mtof(m): return 440*2**((m-69)/12)
logo=sys.argv[1]; out=sys.argv[2]
mix=np.zeros(N)
key={'kiro':45,'suryana':50,'kesar':52}[logo]   # A, D, E
chord={'kiro':[0,7,12,15],'suryana':[0,4,7,12,16],'kesar':[0,7,10,15]}[logo]
# intro
place(mix,riser(1.0,250,7000),0.0,0.35)
place(mix,boom(),1.0,0.9); place(mix,kick(),1.0,0.8)
# reverse swell into 4.0
sw=riser(0.9,400,9000); place(mix,sw,3.1,0.3)
place(mix,boom(),4.0,1.0); place(mix,kick(),4.0,0.9)
if logo!='kesar': place(mix,hp(rng.normal(0,1,int(1.5*SR)),5000)*env(int(1.5*SR),0,0.5),4.0,0.25)  # crash-ish
# half time 1-4
for b in (2.0,3.0): place(mix,kick(),b,0.6)
# groove 4-7.5
for i in range(8):
    tb=4.0+i*B
    if i>0: place(mix,kick(),tb,0.75 if logo!='kesar' else 0.55)
    place(mix,hat(),tb+B/2,0.18); place(mix,hat(),tb+B/4,0.07); place(mix,hat(),tb+3*B/4,0.07)
    if i%2==1: place(mix,clap(),tb,0.45 if logo!='kesar' else 0.3)
    place(mix,tone(mtof(key-12),0.45,0.005,0.25)*1.0,tb,0.35)   # sub bass on kicks
place(mix,pad([mtof(key+c) for c in chord],4.2,1600 if logo!='kesar' else 1100),3.9,0.22)
# brand accents
if logo=='kiro':
    for k,tb in enumerate([1.5,1.75,2.0,2.25,2.5,2.75]): place(mix,whoosh(0.3),tb-0.08,0.5); place(mix,tone(mtof(key+24+[0,3,7,10,12,15][k]),0.3,0.002,0.12,'pluck'),tb,0.18)
    place(mix,whoosh(0.9),4.95,0.4)
if logo=='suryana':
    for k,tb in enumerate([1.0,1.5,2.0,2.5]): place(mix,tone(mtof(key+12+[0,4,7,12][k]),1.0,0.002,0.35,'pluck'),tb,0.35)
    for k in range(7): place(mix,tone(mtof(key+24+[0,2,4,7,9,12,14][k]),0.4,0.002,0.15,'pluck'),3.0+k*0.125,0.2)
    place(mix,whoosh(0.9),4.95,0.35)
if logo=='kesar':
    place(mix,tone(mtof(key+24),2.5,0.002,0.9,'bell'),1.0,0.35); place(mix,tone(mtof(key+31),2.5,0.002,0.9,'bell'),2.0,0.4)
    for k in range(9): place(mix,tone(mtof(key+24+[0,3,5,7,10,12,15,17,19][k]),0.8,0.002,0.4,'bell'),2.5+k*0.0625,0.14)
    place(mix,tone(mtof(key+36),3,0.002,1.2,'bell'),4.0,0.25)
    for i in range(8): place(mix,tone(mtof(key+24+[0,7,10,12,15,12,10,7][i]),0.5,0.002,0.3,'bell'),4.0+i*B+B/2,0.1)
# simple reverb-ish (multi-tap) and master
rev=np.zeros(N)
for d,g in [(0.031,.35),(0.047,.3),(0.071,.25),(0.11,.2),(0.163,.15),(0.23,.1)]:
    k=int(d*SR); rev[k:]+=mix[:-k]*g
mix=mix+lp(rev,5000)*0.5
fade=np.ones(N); a=int(7.3*SR); fade[a:]=np.linspace(1,0,N-a)**1.5; mix*=fade
mix=np.tanh(mix*1.2); mix/=np.max(np.abs(mix))/0.89
st=np.stack([mix, np.concatenate([mix[int(0.012*SR):],np.zeros(int(0.012*SR))])*0.97+mix*0.03],1)
with wave.open(out,'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes())
print(out)
