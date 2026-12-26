# Hiçbir yerin okumadığı anlamsal token'lar ve ham değerler; aynı değeri taşıyan çift anlamsal token'lar.
import json, os, re, subprocess
R='/home/user/tofygo-design-system/'
meta=json.load(open(R+'packages/tokens/dist/meta.json'))
print(len(meta), {k: (type(v).__name__) for k,v in meta[0].items()})
src=''
for base in ('packages/react/src','packages/react-native/src','packages/core/src','packages/player/src','packages/motion/src','packages/icons/src','packages/react/build','apps/docs/src','apps/kitap/src','apps/docs/.storybook','apps/docs-native/.storybook','apps/mobile/src'):
    for d,_,fs in os.walk(R+base):
        if 'node_modules' in d: continue
        for f in fs:
            if f.endswith(('.ts','.tsx','.css','.mdx','.mjs')) and '.test.' not in f: src+='\n'+open(os.path.join(d,f),errors='ignore').read()
tok=''
for base in ('packages/tokens/tokens/semantic','packages/tokens/tokens/component','brands/tofygo/tokens'):
    for d,_,fs in os.walk(R+base):
        for f in fs:
            if f.endswith('.json'): tok+=open(os.path.join(d,f)).read()
refs=set(re.findall(r'\{([a-zA-Z0-9_.-]+)\}',tok))
css=set(re.findall(r'--ds-([a-z0-9-]+)',src)); fn=set(re.findall(r'token\(([a-zA-Z0-9_.-]+)\)',src))
dotted=set(re.findall(r'\b([a-z][a-zA-Z0-9]*(?:\??\.[a-zA-Z0-9]+|\[[\'"][a-z0-9-]+[\'"]\])+)',src))
def norm(s): return re.sub(r'[^a-z0-9]','',s.lower())
flat=norm_set={norm(x) for x in css|fn}|{norm(d) for d in dotted}
tails=set()
for d in dotted:
    p=re.split(r'\??\.|\[|\]',d); p=[x.strip('\'"') for x in p if x]
    for i in range(len(p)): tails.add(norm(''.join(p[i:])))
unused={}
for t in meta:
    i=t['id']; layer=t.get('layer') or ('ref' if i.startswith('ref.') else '?')
    n=norm(i)
    if i in refs or n in flat or n in tails: continue
    unused.setdefault(layer,[]).append(i)
for k,v in unused.items(): print(k,len(v),' '.join(v)[:3000])
