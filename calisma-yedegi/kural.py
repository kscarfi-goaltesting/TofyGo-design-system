import re,zlib
s=open('/home/user/tofygo-design-system/packages/react/dist/styles.css').read()
out=[];depth=0;pos=0
for m in re.finditer(r'[{}]',s):
    depth+=1 if m.group()=='{' else -1
    if depth==0: out.append(s[pos:m.end()]); pos=m.end()
# her kuralın, önündeki 32 KB bilinirken payı
rows=[];buf=b''
for r in out:
    x=r.encode(); c=zlib.compressobj(9,zlib.DEFLATED,-15,9,0,buf[-32000:]) if buf else zlib.compressobj(9,zlib.DEFLATED,-15)
    n=len(c.compress(x)+c.flush())-6; rows.append((n,len(x),r)); buf+=x
print('toplam',sum(r[0] for r in rows))
big=[r for r in rows if r[1]<20000]; big.sort(reverse=True)
for n,l,r in big[:46]: print(n,l,r[:330])
