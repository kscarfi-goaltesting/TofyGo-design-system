import json,glob,os,sys,collections
from datetime import datetime,timezone
root='/root/.claude/projects/-home-user'
start=datetime.fromisoformat(sys.argv[1]+'+00:00'); end=datetime.fromisoformat(sys.argv[2]+'+00:00')
tot=collections.defaultdict(lambda: collections.Counter())
seen=set()
for f in glob.glob(root+'/**/*.jsonl',recursive=True):
    if os.path.getmtime(f) < start.timestamp(): continue
    for l in open(f,errors='ignore'):
        if '"usage"' not in l: continue
        try: e=json.loads(l)
        except: continue
        ts=e.get('timestamp'); m=e.get('message') or {}
        if not ts or not isinstance(m,dict): continue
        t=datetime.fromisoformat(ts.replace('Z','+00:00'))
        if not (start<=t<=end): continue
        mid=m.get('id')
        if mid in seen: continue
        seen.add(mid)
        u=m.get('usage') or {}
        k=os.path.relpath(f,root); k='ana' if k.count('/')==0 else k.split('/')[-1][:24] if 'workflows' not in k else 'wf:'+k.split('/')[-1][6:16]
        c=tot[k]; c['in']+=u.get('input_tokens',0); c['w']+=u.get('cache_creation_input_tokens',0); c['r']+=u.get('cache_read_input_tokens',0); c['o']+=u.get('output_tokens',0); c['n']+=1
s=collections.Counter()
def cost(c): return (c['in']+c['w']*2+c['r']*0.1+c['o']*5)/1e6
for k,c in sorted(tot.items(),key=lambda x:-cost(x[1])): print(f"{k:28} çağrı {c['n']:5} yazılan {c['o']/1e3:8.0f}K önbelleğe {c['w']/1e6:6.2f}M okunan {c['r']/1e6:7.1f}M  ağırlık {cost(c):6.2f}"); s.update(c)
print('TOPLAM', f"çağrı {s['n']} yazılan {s['o']/1e3:.0f}K önbelleğe {s['w']/1e6:.2f}M okunan {s['r']/1e6:.0f}M ağırlık {cost(s):.2f}")
