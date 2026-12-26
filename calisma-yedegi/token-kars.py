import json,re,sys
S='/tmp/claude-0/s/845220281294/scratchpad/'
o=json.load(open(S+'eski/packages/tokens/dist/meta.json')); n=json.load(open('/home/user/tofygo-design-system/packages/tokens/dist/meta.json'))
O={t['id']:t for t in o}; N={t['id']:t for t in n}
gone=[i for i in O if i not in N]; new=[i for i in N if i not in O]
print(len(O),len(N),'giden',len(gone),'gelen',len(new))
def norm(v): return json.dumps(v,sort_keys=True).lower()
diff=[i for i in O if i in N and norm(O[i]['value'])!=norm(N[i]['value'])]
print('aynı ad, farklı değer:',len(diff),[(i,O[i]['value'],N[i]['value']) for i in diff[:12]])
print('semantic giden',[i for i in gone if O[i]['layer']!='ref'])
print('semantic gelen',[i for i in new if N[i]['layer']!='ref'])
import re
tone={'morning':'page','lilac':'calm','dusk':'welcome','paper':'record','sun':'notice','mint':'success','coral':'play','passport':'brand','night':'finale','street-light':'accent'}
ink=[k for k in ['passport','night-train','street-light','city-park','dusk']]
def m(i):
    p=i.split('.')
    if p[0]=='tone': p[1]=tone[p[1]]
    if p[0]=='ink': return None
    i='.'.join(p)
    i=i.replace('paw-progress','skill-progress').replace('loading-paws','loading-state').replace('tofy-stage','character-stage').replace('logo.color.tofy','logo.color.first').replace('logo.color.go','logo.color.second').replace('logo.tofy','logo.first').replace('logo.go','logo.second')
    i=i.replace('empty-stamp','placeholder').replace('icon.ink','icon.reward').replace('surface.paper','surface.record').replace('critical','danger').replace('loading-toe','loading-segment').replace('delay.toe','delay.segment')
    i=re.sub(r'\bpaw\b','emblem',i); i=re.sub(r'\btofy\b','character',i)
    return i
bad=[]; 
for g in gone:
    if O[g]['layer']=='ref' or g.startswith('ink.'): continue
    k=m(g)
    if k not in N: bad.append((g,k,'YOK'))
    elif norm(N[k]['value'])!=norm(O[g]['value']): bad.append((g,O[g]['value'],N[k]['value']))
print('eşleşmeyen',bad)
print([(k,N[k]['value']['light'] if isinstance(N[k]['value'],dict) else N[k]['value']) for k in N if k.startswith('person.')]); print([(k,O[k]['value']['light'] if isinstance(O[k]['value'],dict) else O[k]['value']) for k in O if k.startswith('ink.')])
