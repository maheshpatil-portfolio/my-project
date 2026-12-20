import sys; sys.argv=[sys.argv[0]]
from synthlib import *
import wave
mix=np.zeros(N); key=45
# --- city ambience 0-4
amb=lp(rng.normal(0,1,int(4*SR)),500)*np.linspace(.3,1,int(4*SR))
eng=np.zeros(int(4*SR)); tt=np.arange(len(eng))/SR
for f0,ph in [(42,0),(55,1.3),(68,2.1)]:
    f=f0*(1+.25*np.sin(2*np.pi*.6*tt+ph)); eng+=lp(2*((np.cumsum(f)/SR)%1)-1,300)*.35
place(mix,(amb+eng)*np.linspace(.4,1,len(amb)),0,0.5)
rs=np.random.default_rng(5)
for i in range(9):
    at=rs.uniform(0,3.6); d=rs.uniform(.6,1.2); place(mix,whoosh(d)*1.6,at,0.35+0.3*at/4)
for at,(f1,f2),d in [(0.6,(415,523),.35),(1.5,(392,494),.25),(2.2,(440,554),.5),(2.9,(370,466),.3),(3.3,(415,523),.6),(3.6,(494,622),.35)]:
    n=int(d*SR); tt=np.arange(n)/SR; sq=np.sign(np.sin(2*np.pi*f1*tt))+np.sign(np.sin(2*np.pi*f2*tt))
    place(mix,lp(sq,2500)*env(n,0.01,d)*.25,at,0.5+0.4*at/4)
mix[int(3.995*SR):int(4.0*SR)]*=np.linspace(1,0,int(0.005*SR)); mix[int(4.0*SR):]=0
# --- silence + typing 4-7
place(mix,tone(55,3.0,.5,9)*.05,4.0,1)
TXT='The city just got quieter.'
for i,c in enumerate(TXT):
    n=int(.03*SR); clk=hp(rng.normal(0,1,n),2500)*env(n,0,.006)
    place(mix,clk,4.45+i*0.058,0.12 if c!=' ' else 0.05)
place(mix,riser(1.0,300,8000),6.0,0.35); place(mix,whoosh(0.8),6.25,0.6)
# --- groove helpers
def beat(i): return 7.0+i*B
def groove(a,b,clapon=True,hats=True,bass=True,kickg=.8):
    i=0
    while beat(i)<b-1e-6:
        tb=beat(i)
        if tb>=a:
            place(mix,kick(),tb,kickg)
            if hats: place(mix,hat(),tb+B/2,0.16); place(mix,hat(),tb+B/4,0.06); place(mix,hat(),tb+3*B/4,0.06)
            if clapon and i%2==1: place(mix,clap(),tb,0.4)
            if bass:
                notes=[0,0,3,0,5,3,0,-2]; place(mix,tone(mtof(key-12+notes[i%8]),.45,.005,.22),tb,0.38)
        i+=1
# drop
place(mix,boom(2.5),7.0,1.0); place(mix,kick(),7.0,.9); place(mix,hp(rng.normal(0,1,int(2*SR)),5000)*env(int(2*SR),0,.6),7.0,.25)
groove(7.5,10,clapon=False,hats=False)
place(mix,pad([mtof(key+c) for c in (0,7,12,15)],15.5,1500),7.0,0.18)
groove(10,22)
for w in (10,14,18,22,32): place(mix,whoosh(0.7),w-0.4,0.6); place(mix,kick(.3,90,40),w,.4)
# counters ticks + icon pops
for s0 in (10,14,18):
    for k in range(18):
        tk=s0+.3+1.2*(1-(1-k/17)**2)
        n=int(.02*SR); place(mix,tone(1800+k*60,.02,.001,.006,'sine'),tk,0.08)
    for k in range(3): place(mix,tone(mtof(key+24+[0,7,12][k]),.4,.002,.15,'pluck'),s0+1.0+k*.12,0.22)
# arp layer 10-30
arp=[0,3,7,10,12,10,7,3]
for i in range(int((30-10)/(B/2))):
    tb=10+i*B/2; place(mix,tone(mtof(key+24+arp[i%8]),.25,.002,.1,'pluck'),tb,0.09)
# wall 22-32
groove(22,30.5)
for k in range(4): place(mix,boom(.8),22+k,0.35); place(mix,tone(mtof(key+12+[0,3,7,12][k]),.8,.002,.4,'pluck'),22+k,.28)
place(mix,pad([mtof(key+c) for c in (-4,3,8,12)],9,1800),22.0,0.16)
for k in range(16): place(mix,clap(.12),30.5+k*B/8 if 30.5+k*B/8<32 else 31.9,0.12+k*0.015)
place(mix,riser(1.5,400,9000),30.5,0.3)
# CTA 32-37
place(mix,boom(2),32.0,0.9); place(mix,kick(),32.0,.85)
for k in range(4): place(mix,tone(mtof(key+[12,15,19,24][k]),.35,.002,.12,'pluck')+tone(mtof(key+[0,3,7,12][k]),.35,.002,.15),32.25+k*.25,0.35)
i=0
for tb in np.arange(33.0,36.0,B):
    place(mix,kick(),tb,.6 if (i%2==0) else .0); place(mix,hat(),tb+B/2,.12); i+=1
place(mix,whoosh(0.8),33.4,0.5)
place(mix,riser(1.0,300,9000),36.0,0.4)
# logo 37-44
place(mix,whoosh(0.9),37.0,0.6); place(mix,boom(3),37.75,1.0); place(mix,kick(),37.75,.9)
for k,tb in enumerate([38.0,38.25,38.5,38.75,39.0,39.25]): place(mix,whoosh(.25),tb-.06,.35); place(mix,tone(mtof(key+24+[0,3,7,10,12,15][k]),.35,.002,.12,'pluck'),tb,0.2)
place(mix,pad([mtof(key+c) for c in (0,7,12,15,19)],6.2,1300),37.75,0.22)
place(mix,tone(mtof(key+36),3,.002,1.0,'bell'),39.7,0.15)
for tb in np.arange(38.25,43.0,B): place(mix,kick(),tb,.35); place(mix,hat(),tb+B/2,.08)
# master
rev=np.zeros(N)
for d,g in [(0.031,.35),(0.047,.3),(0.071,.25),(0.11,.2),(0.163,.15),(0.23,.1)]:
    k=int(d*SR); rev[k:]+=mix[:-k]*g
mix=mix+lp(rev,5000)*0.45
mix[int(4.0*SR):int(4.02*SR)]*=0  # keep the hard cut clean
fade=np.ones(N); a=int(43.0*SR); fade[a:]=np.linspace(1,0,N-a)**1.5; mix*=fade
mix=np.tanh(mix*1.15); mix/=np.max(np.abs(mix))/0.89
st=np.stack([mix,np.concatenate([mix[int(.012*SR):],np.zeros(int(.012*SR))])*.97+mix*.03],1)
with wave.open(sys.path[0]+'/film-music.wav','wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype('<i2').tobytes())
print('ok')
