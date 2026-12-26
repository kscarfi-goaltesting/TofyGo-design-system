import sys
from PIL import Image
d='/tmp/claude-0/s/845220281294/scratchpad/kitap/'
ims=[Image.open(d+n+'.png').convert('RGB') for n in sys.argv[2:]]
o=Image.new('RGB',(sum(i.width+12 for i in ims),max(i.height for i in ims)),'#888'); x=0
for i in ims: o.paste(i,(x,0)); x+=i.width+12
o.save('/tmp/claude-0/s/845220281294/scratchpad/'+sys.argv[1]+'.png')
