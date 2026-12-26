import json,sys
# kullanım: renk-yaz.py marka aile.basamak=#hex ...
p=f'/home/user/tofygo-design-system/brands/{sys.argv[1]}/tokens/color.json'; j=json.load(open(p))
for a in sys.argv[2:]:
    n,h=a.split('='); o=j['ref']
    for k in n.split('.'): o=o[k]
    o['$value']['hex']=h; o['$value']['components']=[round(int(h[i:i+2],16)/255,4) for i in (1,3,5)]
open(p,'w').write(json.dumps(j,ensure_ascii=False,indent=2)+'\n')
