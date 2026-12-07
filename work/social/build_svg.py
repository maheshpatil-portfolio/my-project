import base64,io,math,re,sys
from PIL import Image
C=(615,565); ROT=math.radians(22)
def ept(t,rx,ry,c=C,rot=ROT):
    x,y=rx*math.cos(t),ry*math.sin(t)
    return (c[0]+x*math.cos(rot)-y*math.sin(rot), c[1]+x*math.sin(rot)+y*math.cos(rot))
def taper(pts,W,p=0.8,head=1.0):
    n=len(pts);L=[];R=[]
    for i,(x,y) in enumerate(pts):
        u=i/(n-1); w=W*(math.sin(math.pi*min(1,u*head if head!=1 else u))**p)/2
        if head!=1 and u*head>=0.5: w=W/2*(math.sin(math.pi*u)**p) if u>0.5 else W/2
        a=pts[min(i+1,n-1)];b=pts[max(i-1,0)];dx,dy=a[0]-b[0],a[1]-b[1];d=math.hypot(dx,dy) or 1
        nx,ny=-dy/d,dx/d;L.append((x+nx*w,y+ny*w));R.append((x-nx*w,y-ny*w))
    P=L+R[::-1];return 'M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in P)+' Z'
def arc(k,t0,t1,W,p=.8,n=80,rx=290,ry=395):
    pts=[ept(math.radians(t0+(t1-t0)*i/(n-1)),rx*k,ry*k) for i in range(n)];return taper(pts,W,p)
def line(x0,y0,x1,y1,W,p=.6,n=60,bend=0):
    pts=[(x0+(x1-x0)*i/(n-1),y0+(y1-y0)*i/(n-1)+bend*math.sin(math.pi*i/(n-1))) for i in range(n)];return taper(pts,W,p)
# main ring: outer ellipse minus offset inner ellipse
def ell(c,rx,ry,n=180):
    return 'M'+' L'.join('%.1f %.1f'%ept(2*math.pi*i/n,rx,ry,c) for i in range(n))+' Z'
ring=ell(C,290,390)+' '+ell((675,545),178,292)
streaks=[arc(1.07,-128,-25,16),arc(1.12,-118,-35,10),arc(1.17,-110,-45,6),
         arc(1.06,125,190,14),arc(1.11,132,182,8),arc(1.16,140,175,5)]
tail=[line(470,925,1010,905,44,p=.5,bend=6),line(560,955,1080,936,10),line(640,880,1200,866,8),line(700,968,1000,960,5),line(600,900,1180,888,4)]
B='#0B0F14'
im=Image.open('assets/scooter.webp');b=io.BytesIO();im.save(b,'PNG',optimize=True);png=base64.b64encode(b.getvalue()).decode()
s=open('zero-orig.html').read()
icons=re.findall(r'<svg width="64" height="64" viewBox="0 0 24 24"(.*?)>(.*?)</svg>',s,re.S)
ic=''.join(f'<g id="Icon_{n}" transform="translate({x} {y}) scale(2.667)"{a}>{c}</g>' for n,(a,c),(x,y) in zip(['Calendar','Route'],icons,[(622,1033),(922,1033)]))
def T(fam,w): return f'font-family="\'{fam}\', Poppins" font-weight="{w}"'
SC=0.75; sx,sy=620-270*SC,742-800*SC
svg=f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="1200" viewBox="0 0 1200 1200">
<defs>
 <radialGradient id="bg" cx="60%" cy="45%" r="75%"><stop offset="0" stop-color="#FF9419"/><stop offset=".65" stop-color="#FF8A00"/><stop offset="1" stop-color="#F58000"/></radialGradient>
 <linearGradient id="shine" x1="0" x2="1"><stop offset="0" stop-color="#FFD9A0" stop-opacity="0"/><stop offset=".5" stop-color="#FFF4E0"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></linearGradient>
 <filter id="blur" x="-20%" y="-300%" width="140%" height="700%"><feGaussianBlur stdDeviation="14"/></filter>
</defs>
<g id="01_Background"><rect width="1200" height="1200" fill="url(#bg)"/></g>
<g id="02_Brush_Zero" fill="{B}"><path fill-rule="evenodd" d="{ring}"/>{''.join(f'<path d="{d}"/>' for d in streaks)}</g>
<g id="03_Speed_Tail" fill="{B}">{''.join(f'<path d="{d}"/>' for d in tail)}</g>
<g id="04_Shadow"><ellipse cx="900" cy="878" rx="420" ry="22" fill="#000" fill-opacity=".4" filter="url(#blur)"/></g>
<g id="05_Scooter"><image x="{sx}" y="{sy}" width="{1536*SC}" height="{1024*SC}" xlink:href="data:image/png;base64,{png}"/></g>
<g id="06_Text" fill="{B}">
 <text x="56" y="95" {T('Poppins-ExtraBold',800)} font-size="56" letter-spacing="8">KIRO ONE</text>
 <text x="54" y="501" {T('Poppins-Bold',700)} font-size="44" letter-spacing="-0.5">0 emissions</text>
 <text {T('Poppins-Bold',700)} font-size="76" letter-spacing="-1.5" fill="#FFFFFF"><tspan x="56" y="1043">The city just</tspan><tspan x="56" y="1111">got quieter.</tspan></text>
 <text x="708" y="1050" {T('Poppins-Medium',500)} font-size="30">Launching</text>
 <text x="706" y="1098" {T('Poppins-Bold',700)} font-size="50">2026</text>
 <text {T('Poppins-Bold',700)} font-size="34"><tspan x="1020" y="1057">120 km</tspan><tspan x="1020" y="1095">range</tspan></text>
</g>
<g id="07_Info_Row" fill="{B}">
 <rect x="572" y="1024" width="2.5" height="86"/><rect x="890" y="1024" width="2.5" height="86"/>
 {ic}
 <rect x="585" y="1128" width="570" height="3" rx="1.5" fill="url(#shine)"/>
</g>
</svg>'''
open('out/Kiro-One-Zero-Post.svg','w').write(svg)
