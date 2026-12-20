import numpy as np, subprocess, sys
from PIL import Image
S,n,out=sys.argv[1],sys.argv[2],sys.argv[3]
p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1080','-r','60','-i','-','-i',f'{S}/music-{n}.wav',
 '-af','loudnorm=I=-14:TP=-1.5:LRA=11','-c:v','libx264','-preset','slow','-crf','17','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],stdin=subprocess.PIPE)
for i in range(480):
    acc=sum(np.asarray(Image.open(f'{S}/full-{n}/f{i:04d}_{s}.jpg'),np.float32) for s in range(4))/4
    p.stdin.write(np.clip(acc,0,255).astype(np.uint8).tobytes())
p.stdin.close(); p.wait(); print(out)
