import re,gzip,zlib
from collections import Counter
s=open('/home/user/tofygo-design-system/packages/react/dist/styles.css').read()
g=lambda x:len(gzip.compress(x.encode(),9))
i=s.find('.ds-'); 
# token bölümü: ilk '.ds-' kuralının başladığı yer (base.css'ten önce)
bounds=[]; depth=0
for m in re.finditer(r'[{}]',s):
    depth+=1 if m.group()=='{' else -1
    if depth==0: bounds.append(m.end())
pos=0; rules=[]
for b in bounds: rules.append(s[pos:b]); pos=b
head=[]; body=[]
for r in rules:
    (body if body or '.ds-' in r else head).append(r)
# öbek: dosya sınırı bilinmediği için sınıf kökü değişince
blocks=[]; prev=None
for r in body:
    m=re.search(r'\.ds-([a-z]+(?:-[a-z]+)*)',r); name=(m.group(1) if m else prev)
    if name!=prev: blocks.append([name,'']); prev=name
    blocks[-1][1]+=r
print('öbek',len(blocks),'token',g(''.join(head)),'kural',g(''.join(b[1] for b in blocks)))
txt=[b[1].encode() for b in blocks]
def cost(prefix,x):
    c=zlib.compressobj(9,zlib.DEFLATED,-15,9,0,prefix[-32000:]) ; return len(c.compress(x)+c.flush())
left=set(range(len(txt))); order=[0]; left.discard(0); buf=txt[0]
while left:
    # açgözlü: önceki 32 KB'a göre en çok kazanan
    best=min(left,key=lambda k:cost(buf,txt[k])-0.985*len(zlib.compress(txt[k],9)))
    order.append(best); left.discard(best); buf=(buf+txt[best])[-32000:]
new=''.join(head)+''.join(txt[k].decode() for k in order)
print('şimdi',g(s),'en iyi sıralama',g(new))
