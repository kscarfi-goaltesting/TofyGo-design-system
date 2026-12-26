import sys
from PIL import Image
# izgara.py cikti sutun kucult img...
out=sys.argv[1]; col=int(sys.argv[2]); k=float(sys.argv[3]); ims=[Image.open(a).convert('RGB') for a in sys.argv[4:]]
ims=[i.resize((int(i.width*k),int(i.height*k)),Image.LANCZOS) for i in ims]
w=max(i.width for i in ims); h=max(i.height for i in ims); rows=(len(ims)+col-1)//col
c=Image.new('RGB',(col*w+(col-1)*8, rows*h+(rows-1)*8),(120,120,140))
for n,i in enumerate(ims): c.paste(i,((n%col)*(w+8),(n//col)*(h+8)))
c.save(out); print(out,c.size)
