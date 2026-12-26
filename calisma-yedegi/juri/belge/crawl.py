import urllib.request, re, collections, json
from urllib.parse import urljoin, urldefrag
B='http://127.0.0.1:6052/TofyGo-design-system/'
seen={}; q=collections.deque([B]); src=collections.defaultdict(set)
assets={}
anch=collections.defaultdict(set)
ids={}
def get(u):
    try:
        r=urllib.request.urlopen(u,timeout=20); return r.status,r.headers.get('content-type',''),r.read()
    except urllib.error.HTTPError as e: return e.code,'',b''
    except Exception as e: return str(e),'',b''
while q:
    u=q.popleft()
    if u in seen: continue
    st,ct,body=get(u)
    seen[u]=(st,ct,len(body))
    if 'html' not in ct or st!=200: continue
    if '/storybook/' in u or '/native/' in u: continue
    s=body.decode('utf8','replace')
    ids[u]=set(re.findall(r'\bid="([^"]+)"',s))
    for h in re.findall(r'(?:href|src)="([^"]+)"',s):
        import html
        h=html.unescape(h)
        if h.startswith(('mailto:','data:','javascript:')): continue
        a=urljoin(u,h); a,f=urldefrag(a)
        if not a.startswith(B): 
            src['EXT '+a].add(u); continue
        src[a].add(u)
        if f: anch[(a,f)].add(u)
        if a not in seen: q.append(a)
print('toplam',len(seen))
bad=[(u,v) for u,v in seen.items() if v[0]!=200]
print('bozuk',len(bad))
for u,v in bad: print(v,u,list(src[u])[:3])
pages=[u for u,v in seen.items() if 'html' in v[1] and '/storybook/' not in u and '/native/' not in u]
print('sayfa',len(pages))
open('/tmp/claude-0/s/845220281294/scratchpad/juri/belge/pages.txt','w').write('\n'.join(p[len(B):] for p in pages))
ba=[]
for (a,f),us in anch.items():
    if a in ids and f not in ids[a]: ba.append((a[len(B):],f,len(us),[x[len(B):] for x in list(us)[:2]]))
print('bozuk çapa',len(ba))
for x in ba[:60]: print(x)
ext=[k for k in src if k.startswith('EXT')]
print('dış',ext[:40])
sb=[u for u in seen if '/storybook/' in u or '/native/' in u]
json.dump(sb,open('/tmp/claude-0/s/845220281294/scratchpad/juri/belge/sb-links.json','w'))
print('sb link',len(sb))
