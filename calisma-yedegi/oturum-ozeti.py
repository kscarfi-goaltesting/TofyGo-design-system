import json,glob,os
from datetime import datetime,timedelta,timezone
B='/root/.claude/projects/-home-user/'; ID='f730ff38-9c23-5fc7-840d-895368b5dcf8'
files=[B+ID+'.jsonl']+glob.glob(B+ID+'/subagents/**/*.jsonl',recursive=True)
T=[];seen={};people=[]
for f in files:
    main=f.endswith(ID+'.jsonl')
    for line in open(f,errors='replace'):
        try: r=json.loads(line)
        except Exception: continue
        ts=r.get('timestamp')
        if not ts: continue
        t=datetime.fromisoformat(ts.replace('Z','+00:00')); T.append(t)
        m=r.get('message') or {}
        u=m.get('usage') if isinstance(m,dict) else None
        if u and m.get('id'):
            k=(m['id']); o=seen.get(k)
            v=(t,u.get('input_tokens',0),u.get('output_tokens',0),u.get('cache_creation_input_tokens',0),u.get('cache_read_input_tokens',0),main)
            if not o or v[2]>=o[2]: seen[k]=v
T.sort()
def active(a,b,gap):
    s=timedelta(); p=None
    for t in T:
        if t<a or t>b: continue
        if p and t-p<=timedelta(minutes=gap): s+=t-p
        p=t
    return s.total_seconds()/3600
def tok(a,b):
    v=[x for x in seen.values() if a<=x[0]<=b]
    s=[sum(x[i] for x in v) for i in range(1,5)]
    return len(v),s,sum(s)
tr=timezone(timedelta(hours=3)); f=lambda t:t.astimezone(tr).strftime('%d %b %H:%M')
A,Z=T[0],T[-1]
print('dosya',len(files),'ilk',f(A),'son',f(Z),'duvar saati %.1f'%((Z-A).total_seconds()/3600))
for g in (5,15,30): print('etkin saat (boşluk<=%d dk) %.1f'%(g,active(A,Z,g)))
n,s,tot=tok(A,Z); print('çağrı',n,'girdi %.2fM çıktı %.2fM önbellek-yaz %.1fM önbellek-oku %.0fM toplam %.0fM'%(*[x/1e6 for x in s],tot/1e6))
mainv=[x for x in seen.values() if x[5]]; print('ana oturum toplam %.0fM, ajanlar %.0fM'%(sum(sum(x[1:5]) for x in mainv)/1e6,sum(sum(x[1:5]) for x in seen.values() if not x[5])/1e6))
# günlük ve boşluklar
d=A.astimezone(tr).date()
while d<=Z.astimezone(tr).date():
    a=datetime(d.year,d.month,d.day,tzinfo=tr); b=a+timedelta(days=1)
    n,s,tot=tok(a,b); print(d,'etkin %.1f sa'%active(a,b,15),'toplam %.0fM çıktı %.2fM'%(tot/1e6,s[1]/1e6)); d+=timedelta(days=1)
p=None
for t in T:
    if p and t-p>timedelta(minutes=30): print('ara',f(p),'->',f(t),'%.1f sa'%((t-p).total_seconds()/3600))
    p=t
son=datetime(2026,12,24,22,45,tzinfo=timezone.utc)
n,s,tot=tok(son,Z); print('SON TUR: duvar %.1f etkin %.1f toplam %.0fM çıktı %.2fM'%((Z-son).total_seconds()/3600,active(son,Z,15),tot/1e6,s[1]/1e6))
