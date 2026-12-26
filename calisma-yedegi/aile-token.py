import re,os,glob
from collections import defaultdict
R='/home/user/tofygo-design-system/packages/'
s=open(R+'tokens/dist/tokens.css').read()
i=s.find(':root{'); body=s[i+6:s.find('}',i)]
defs={}
for d in re.findall(r'(--ds-[a-z0-9-]+):((?:[^;()]|\([^()]*(?:\([^()]*\)[^()]*)*\))*)',body): defs[d[0]]=d[1]
css={f:re.sub(r'/\*.*?\*/','',open(f).read(),flags=re.S) for f in glob.glob(R+'react/src/**/*.css',recursive=True)}
allcss='\n'.join(css.values()); ts=''
for base in ('react/src','core/src','art/src','motion/src'):
    for d,_,fs in os.walk(R+base):
        for f in fs:
            if re.search(r'\.tsx?$',f) and '.test.' not in f: ts+=open(os.path.join(d,f)).read()
sizes=['xs','sm','md','lg','xl','2xl','narrow','wide','short','default','small','medium','large']
fam=defaultdict(dict)
for k,v in defs.items():
    m=re.match(r'(.*)-(xs|sm|md|lg|xl|2xl)$',k)
    if m: fam[m.group(1)][m.group(2)]=v
same=[(k,v) for k,v in fam.items() if len(v)>1 and len(set(v.values()))==1]
print('bütün boylarda aynı değer:',len(same)); 
for k,v in same: print('  ',k[5:],list(v),list(v.values())[0])
two=[(k,v) for k,v in fam.items() if len(v)>2 and len(set(v.values()))==2]
print('üç ve üstü boyda yalnız iki değer:',len(two))
print('kullanılmayan:',[k[5:] for k in defs if 'var('+k+')' not in allcss and 'var('+k+',' not in allcss and k not in ts and 'var('+k+')' not in s])
print('sabit sayısı',len(defs),'boylu',sum(map(len,fam.values())))
