import sys, numpy as np
from PIL import Image
im=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float)/255
r,g,b=im[...,0],im[...,1],im[...,2]
mx=im.max(2); mn=im.min(2); d=mx-mn+1e-6
h=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))/6; s=d/(mx+1e-6)
mask=(h>0.17)&(h<0.50)&(s>float(sys.argv[3]) if len(sys.argv)>3 else s>0.25)&(mx>0.08)
S0=np.where(mask,np.minimum(1,s*1.25),s)
H=np.where(mask,0.085,h); i=np.floor(H*6)%6; f=H*6-np.floor(H*6); V=mx; S=S0
p=V*(1-S); q=V*(1-f*S); t=V*(1-(1-f)*S); out=np.zeros(im.shape)
for k,(a,b_,c) in enumerate([(V,t,p),(q,V,p),(p,V,t),(p,q,V),(t,p,V),(V,p,q)]):
    m=i==k; out[m,0]=a[m]; out[m,1]=b_[m]; out[m,2]=c[m]
res=np.where(mask[...,None],out,im)
Image.fromarray((res*255).clip(0,255).astype('uint8')).save(sys.argv[2],quality=95)
