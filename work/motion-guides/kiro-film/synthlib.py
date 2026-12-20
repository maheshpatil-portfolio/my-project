import numpy as np, sys, wave
from scipy.signal import butter, sosfilt
SR=48000; T=44.0; N=int(SR*T); t=np.arange(N)/SR; B=0.5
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
