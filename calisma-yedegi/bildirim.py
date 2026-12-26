# Tek tek bildirimlerin gerçek payı: çıkarılınca gzip kaç bayt küçülür. Yalnız pahalı olanlar yazılır.
import re,zlib,sys
from multiprocessing import Pool
s=open('/home/user/tofygo-design-system/packages/react/dist/styles.css').read()
i=s.index('.ds-accordion') if '.ds-accordion' in s else 0
head,body=s[:i],s[i:]
W=30000
def cost(span):
    a,b=span; lo=max(0,a-W); hi=min(len(s),b+6000)
    w=s[lo:hi]; n=len(zlib.compress(w.encode(),9)); m=len(zlib.compress((s[lo:a]+s[b:hi]).encode(),9)); return n-m,a,b
spans=[]
for m in re.finditer(r'(?<=[{;])((?:--)?[a-z_-][a-z0-9_-]*):([^;{}]*)(;|(?=\}))',s):
    if m.start()>=i: spans.append((m.start(),m.end()))
with Pool(3) as p: rows=p.map(cost,spans[::1],chunksize=200)
rows.sort(reverse=True)
def sel(a):
    o=s.rfind('{',0,a); st=max(s.rfind('}',0,o),s.rfind('{',0,o),s.rfind(';',0,o)); return s[st+1:o]
print(len(rows))
for c,a,b in rows[:int(sys.argv[1])]: print(c,b-a,sel(a)[:70],'|',s[a:b][:170])
