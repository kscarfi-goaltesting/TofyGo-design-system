import re,gzip
from collections import Counter,defaultdict
s=open('/home/user/tofygo-design-system/packages/react/dist/styles.css').read()
g=lambda x:len(gzip.compress(x.encode(),9))
print('şimdi',g(s))
i=s.find(':root{'); j=s.find('}',i)
body=s[i+6:j]
defs=[]; depth=0; cur=''
for ch in body:
    if ch=='(':depth+=1
    if ch==')':depth-=1
    if ch==';' and depth==0: defs.append(cur); cur=''
    else: cur+=ch
if cur: defs.append(cur)
count=Counter(re.findall(r'[;{](--ds-[a-z0-9-]+):',s))
rest=s[j+1:]
start=rest.find('.ds-'); 
# kural sınırları (derinlik 0)
bounds=[]; depth=0
for m in re.finditer(r'[{}]',rest):
    depth+=1 if m.group()=='{' else -1
    if depth==0: bounds.append(m.end())
import bisect
keep=[]; move=defaultdict(list)
# bileşen öbekleri: ardışık kuralların ilk sınıf adına göre
pos=0; prev=None; blocks=[]
for b in bounds:
    rule=rest[pos:b]; m=re.search(r'\.ds-([a-z]+(?:-[a-z]+)*)',rule); name=m.group(1).split('--')[0] if m else prev
    blocks.append((pos,b,name)); pos=b
for d in defs:
    name=d.split(':',1)[0]
    if not name.startswith('--ds-') or count[name]!=1: keep.append(d); continue
    u=re.search(re.escape('var('+name)+r'[),]',rest)
    if not u: keep.append(d); continue
    k=bisect.bisect_right([b[0] for b in blocks],u.start())-1
    # aynı dosyanın başına
    while k>0 and blocks[k-1][2] and blocks[k][2] and blocks[k-1][2].split('__')[0]==blocks[k][2].split('__')[0]: k-=1
    move[blocks[k][0]].append(d)
out=s[:i]+':root{'+';'.join(keep)+'}'; last=0
for p in sorted(move):
    out+=rest[last:p]+':root{'+';'.join(move[p])+'}'; last=p
out+=rest[last:]
print('taşınınca',g(out),'taşınan',sum(map(len,move.values())),'yer',len(move),'kalan',len(keep))
