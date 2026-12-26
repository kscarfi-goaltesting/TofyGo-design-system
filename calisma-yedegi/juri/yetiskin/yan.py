import sys
from PIL import Image
# kullanim: yan.py cikti maxw img1 img2 ...
out=sys.argv[1]; maxw=int(sys.argv[2]); ims=[Image.open(a).convert('RGB') for a in sys.argv[3:]]
h=max(i.height for i in ims); w=sum(i.width for i in ims)+16*(len(ims)-1)
c=Image.new('RGB',(w,h),(120,120,140)); x=0
for i in ims: c.paste(i,(x,0)); x+=i.width+16
if w>maxw: c=c.resize((maxw,int(h*maxw/w)),Image.LANCZOS)
c.save(out); print(out,c.size)
