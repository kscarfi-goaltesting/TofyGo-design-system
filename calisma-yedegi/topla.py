import re,gzip,sys
s=open('/home/user/tofygo-design-system/packages/react/dist/styles.css').read()
g=lambda x:len(gzip.compress(x.encode(),9))
def split(s):
    out=[];depth=0;pos=0
    for m in re.finditer(r'[{}]',s):
        depth+=1 if m.group()=='{' else -1
        if depth==0: out.append(s[pos:m.end()]); pos=m.end()
    return out
rules=split(s); print('kural',len(rules),'gz',g(s))
def gather(rules,head):
    inner=[r[len(head)+1:-1] for r in rules if r.startswith(head+'{')]
    rest=[r for r in rules if not r.startswith(head+'{')]
    return rest+[head+'{'+''.join(inner)+'}'], len(inner)
a,n=gather(rules,'@media (forced-colors:active)'); print('zorunlu renk sonda',n,g(''.join(a)))
b,n=gather(rules,'@media (hover:hover)'); print('hover sonda',n,g(''.join(b)))
c,_=gather(a,'@media (hover:hover)'); print('ikisi',g(''.join(c)))
for h in ['@container (width>=600px)','@container (width>=480px)','@container (width>=840px)']:
    c,n=gather(c,h); print(h,n,g(''.join(c)))
# renk bloğu ve sabit blok payı
for r in rules[:20]:
    if len(r)>2000: print(r[:60],len(r),g(r))
# @keyframes sayısı ve payı
k=[r for r in rules if r.startswith('@keyframes')]; print('keyframes',len(k),g(s)-g(''.join(r for r in rules if not r.startswith('@keyframes'))))
# zorunlu renk içindeki seçiciler
print([r[30:230] for r in rules if r.startswith('@media (forced-colors:active)')][:12])
