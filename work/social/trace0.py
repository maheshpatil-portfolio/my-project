import cv2,numpy as np
a=cv2.imread('/tmp/claude-0/-home-user-my-project/5b19b6a5-ddf2-55f3-9705-a7f12e589da1/images/212.webp')
g=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY);m=(g<70).astype(np.uint8)*255
m[:125,:]=0; m[965:,:]=0; m[400:530,:350]=0
excl=np.zeros_like(m)
cv2.fillPoly(excl,[np.array([(805,300),(915,262),(945,125),(1200,125),(1200,850),(760,850),(735,560),(770,420)])],255)
cv2.circle(excl,(620,742),152,255,-1); m[excl>0]=0
S=4
def E(e): 
    (cx,cy),(w,h),r=e; return ((cx*S,cy*S),(w*S,h*S),r)
ring=np.zeros((1200*S,1200*S),np.uint8); cv2.ellipse(ring,E(((604.4,555.5),(500.6,779.2),27.7)),255,-1,cv2.LINE_AA)
hole=np.zeros_like(ring); cv2.ellipse(hole,E(((607.8,573.0),(249.8,562.9),22.8)),255,-1,cv2.LINE_AA)
ring=cv2.subtract(ring,hole)
mu=cv2.resize(m,(1200*S,1200*S),interpolation=cv2.INTER_CUBIC); mu=cv2.GaussianBlur(mu,(9,9),0)
mu[hole>127]=0
u=np.maximum(ring,mu); u=(u>127).astype(np.uint8)*255
n,lab,st,_=cv2.connectedComponentsWithStats(u)
keep=np.zeros_like(u)
for i in range(1,n):
    if st[i,4]>150*S*S: keep[lab==i]=255
cs,_=cv2.findContours(keep,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
d=''
for c in cs:
    c=cv2.approxPolyDP(c,1.5,True).reshape(-1,2)/S
    if len(c)>2: d+='M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in c)+' Z '
open('out/zero-path.txt','w').write(d)
sm=cv2.resize(keep,(1200,1200),interpolation=cv2.INTER_AREA)
ov=a.copy(); ov[sm>127]=(255,0,255)
cv2.imwrite('out/zero-overlay.png',cv2.addWeighted(a,0.5,ov,0.5,0))
