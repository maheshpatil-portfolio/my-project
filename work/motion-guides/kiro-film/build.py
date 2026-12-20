import base64, sys, re
S=sys.argv[1]; R='/home/user/my-project/assets/images/concepts/kiro-one/ai/'
def b64(p,mime): return f"data:{mime};base64,"+base64.b64encode(open(p,'rb').read()).decode()
imgs={'city':b64(S+'/city-new.png','image/png')}
for k,f in [('rep','social-republic-day-v2.webp'),('env','social-environment-day-v2.webp'),('diw','social-diwali-v2.webp'),('ride','social-ride-it-home-v4.webp')]: imgs[k]=b64(R+f,'image/webp')
fonts=''.join(f"@font-face{{font-family:P;font-weight:{w};src:url({b64('/root/.fonts/'+f,'font/ttf')})}}" for w,f in [(500,'Poppins-Medium.ttf'),(700,'Poppins-Bold.ttf'),(800,'Poppins-ExtraBold.ttf')])
logo=open(S+'/logos/kiro.svg').read(); logo=re.sub(r'<\?xml[^>]*\?>','',logo); logo=re.sub(r'<metadata>[\s\S]*?</metadata>','',logo).replace('id="Layer_1"','id="logo"')
html=open(S+'/film/film.html').read().replace('/*FONTS*/',fonts).replace('<!--LOGO-->',logo)
for k,v in imgs.items(): html=html.replace('{{'+k+'}}',v)
open(S+'/film/film-built.html','w').write(html)
