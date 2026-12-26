# core/src/components içindeki açıklamasız üyeler: dosya, arayüz, üye
import re,glob,os
out={}
for f in sorted(glob.glob('/home/user/tofygo-design-system/packages/core/src/components/*.ts')):
    lines=open(f).read().split('\n'); iface=None; depth=0
    for i,l in enumerate(lines):
        m=re.match(r'export interface (\w+)',l)
        if m: iface=m[1]
        if iface and re.match(r'^  (\w+)\??:',l):
            prev=lines[i-1].strip()
            if not prev.endswith('*/'):
                out.setdefault(os.path.basename(f)[:-3],[]).append(f"{iface}.{re.match(r'^  (\w+)',l)[1]}")
        if l=='}': iface=None
print(sum(len(v) for v in out.values()),'üye,',len(out),'dosya')
import json
print(' | '.join(f"{k}: "+' '.join((x.split('.')[1] if x.split('.')[0]==k+'Props' else x) for x in v) for k,v in out.items()))
