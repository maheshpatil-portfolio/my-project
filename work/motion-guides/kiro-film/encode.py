import numpy as np, subprocess, sys
from PIL import Image
S=sys.argv[1]; out=sys.argv[2]
p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r','60','-i','-','-i',f'{S}/film-music.wav',
 '-af','loudnorm=I=-14:TP=-1.5:LRA=11','-c:v','libx264','-preset','slow','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],stdin=subprocess.PIPE)
for i in range(2640):
    a=np.asarray(Image.open(f'{S}/full/f{i:05d}_0.jpg'),np.float32); b=np.asarray(Image.open(f'{S}/full/f{i:05d}_1.jpg'),np.float32)
    p.stdin.write(((a+b)/2).astype(np.uint8).tobytes())
p.stdin.close(); p.wait(); print(out)
