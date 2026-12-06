import sys
from PIL import Image, ImageFilter, ImageDraw
def patch(im, box, dx, dy, feather=4):
    x0,y0,x1,y1=box
    src=im.crop((x0+dx,y0+dy,x1+dx,y1+dy))
    m=Image.new('L',(x1-x0,y1-y0),0); ImageDraw.Draw(m).rectangle((feather,feather,x1-x0-feather,y1-y0-feather),fill=255)
    m=m.filter(ImageFilter.GaussianBlur(feather/1.5))
    im.paste(src,(x0,y0),m)
# usage: clean.py in out x0,y0,x1,y1,dx,dy ...
im=Image.open(sys.argv[1]).convert('RGB')
for spec in sys.argv[3:]:
    x0,y0,x1,y1,dx,dy=map(int,spec.split(','))
    patch(im,(x0,y0,x1,y1),dx,dy)
im.save(sys.argv[2],quality=95)
