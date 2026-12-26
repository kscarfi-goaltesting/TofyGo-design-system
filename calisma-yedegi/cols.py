import sys
from PIL import Image
D='/tmp/claude-0/s/845220281294/scratchpad/kitap/'
for n in sys.argv[1:]:
    im=Image.open(D+n+'.png').convert('RGB'); w,h=im.size
    col=2400 if w>1000 else 1900; k=-(-h//col)
    W=Image.new('RGB',((w+20)*k,col),'#888')
    for i in range(k): W.paste(im.crop((0,i*col,w,min(h,(i+1)*col))),(i*(w+20),0))
    W.save(D+n+'-s.png')
