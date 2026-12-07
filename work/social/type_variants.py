import re
base=open('out/Kiro-One-Zero-Post.svg').read()
a=base.index('<g id="06_Text"'); b=base.index('<g id="07_Info_Row"')
B='#0B0F14'
def t(x,y,fam,w,size,txt,ls=0,fill=B):
    return f'<text x="{x}" y="{y}" font-family="{fam}" font-weight="{w}" font-size="{size}" letter-spacing="{ls}" fill="{fill}">{txt}</text>'
V={
 'Unbounded':dict(logo=('Unbounded',800,46,3),em=('Unbounded',600,34,0),h=('Unbounded',700,52,-1.5,1040,1106),
   l=('Unbounded',500,24),y=('Unbounded',800,46),k=('Unbounded',700,30)),
 'Bebas Neue':dict(logo=('Bebas Neue',400,78,8),em=('Bebas Neue',400,60,1),h=('Bebas Neue',400,118,0,1040,1130),
   l=('Inter',600,26),y=('Bebas Neue',400,66),k=('Bebas Neue',400,48),upper=True),
 'Space Grotesk':dict(logo=('Space Grotesk',700,56,6),em=('Space Grotesk',600,46,-1),h=('Space Grotesk',700,82,-3,1043,1113),
   l=('Space Grotesk',500,30),y=('Space Grotesk',700,54),k=('Space Grotesk',700,36)),
 'Syne':dict(logo=('Syne',800,44,3),em=('Syne',700,38,-0.5),h=('Syne',800,54,-1.5,1040,1104),
   l=('Syne',600,24),y=('Syne',800,42),k=('Syne',700,28)),
 'Montserrat':dict(logo=('Montserrat',800,54,8),em=('Montserrat',700,42,-0.5),h=('Montserrat',800,72,-2,1043,1111),
   l=('Montserrat',500,28),y=('Montserrat',800,50),k=('Montserrat',700,34)),
}
for name,v in V.items():
    up=v.get('upper',False); U=(lambda s:s.upper()) if up else (lambda s:s)
    L,E,H=v['logo'],v['em'],v['h']
    g=f'<g id="06_Text">'
    g+=t(56,95,L[0],L[1],L[2],'KIRO ONE',L[3])
    g+=t(54,501,E[0],E[1],E[2],U('0 emissions'),E[3])
    g+=t(56,H[4],H[0],H[1],H[2],U('The city just'),H[3],'#FFFFFF')+t(56,H[5],H[0],H[1],H[2],U('got quieter.'),H[3],'#FFFFFF')
    g+=t(708,1050,*v['l'],'Launching')+t(706,1100,*v['y'],'2026')
    k=v['k'];g+=t(1020,1057,*k,U('120 km'))+t(1020,1097,*k,U('range'))
    g+='</g>\n'
    slug=name.replace(' ','-')
    open(f'out/type-{slug}.svg','w').write(base[:a]+g+base[b:])
print('ok')
