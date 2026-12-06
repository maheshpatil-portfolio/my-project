import cv2, numpy as np, glob, os
fr=sorted(glob.glob('f13/*.png')); ui=sorted(glob.glob('uif/*.png'))
rects=[]; masks=[]
for f in fr:
    im=cv2.imread(f); mx=im.max(2)
    m=((mx<16)*255).astype(np.uint8); m[:64]=0; m[1016:]=0; m[:, :1000]=0
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
    n,lab,st,_=cv2.connectedComponentsWithStats(m)
    k=1+np.argmax(st[1:,cv2.CC_STAT_AREA]); mm=((lab==k)*255).astype(np.uint8)
    cs,_=cv2.findContours(mm,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    c=max(cs,key=cv2.contourArea); hull=cv2.convexHull(c)
    filled=np.zeros_like(mm); cv2.drawContours(filled,[hull],-1,255,-1)
    (cx,cy),(w,h),a=cv2.minAreaRect(hull)
    if w>h: w,h=h,w; a=a-90 if a>0 else a+90
    if a>45: a-=90
    if a<-45: a+=90
    rects.append([cx,cy,w,h,a]); masks.append(filled)
R=np.array(rects)
k=5; pad=np.pad(R,((k//2,k//2),(0,0)),mode='edge'); S=np.array([pad[i:i+k].mean(0) for i in range(len(R))])
print('raw first/last',R[0].round(1),R[-1].round(1)); print('jitter px',np.abs(np.diff(R[:,:2],axis=0)).max(0).round(1))
os.makedirs('o13',exist_ok=True)
for i,f in enumerate(fr):
    im=cv2.imread(f).astype(np.float32)
    u=cv2.imread(ui[i]).astype(np.float32)
    cx,cy,w,h,a=S[i]
    box=cv2.boxPoints(((cx,cy),(w,h),a))
    # order corners: tl,tr,br,bl
    s=box.sum(1); d=np.diff(box,axis=1).ravel()
    dst=np.array([box[np.argmin(s)],box[np.argmin(d)],box[np.argmax(s)],box[np.argmax(d)]],np.float32)
    H_,W_=u.shape[:2]; src=np.array([[0,0],[W_,0],[W_,H_],[0,H_]],np.float32)
    M=cv2.getPerspectiveTransform(src,dst)
    wu=cv2.warpPerspective(u,M,(1920,1080),flags=cv2.INTER_AREA)
    mk=cv2.erode(masks[i],np.ones((5,5),np.uint8)); mk=cv2.GaussianBlur(mk,(5,5),0).astype(np.float32)[...,None]/255
    # screen glass: keep a touch of the original reflection
    out=im*(1-mk)+(wu*0.96+im*0.04)*mk
    cv2.imwrite('o13/%04d.png'%(i+1),out.clip(0,255).astype(np.uint8))
