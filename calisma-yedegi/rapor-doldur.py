# rapor-son.md → docs/rapor.md. Yer tutucu kalırsa yazmaz.
import json,re,sys
S='/tmp/claude-0/s/845220281294/scratchpad/'
s=open(S+'rapor-son.md').read()
v=json.load(open(S+'rapor-degerler.json'))
for k,t in v.items(): s=s.replace(f'@@{k}@@',t)
left=sorted(set(re.findall(r'@@\w+@@',s)))
if left or '@@' in s: print('eksik:',left); sys.exit(1)
open('/home/user/tofygo-design-system/docs/rapor.md','w').write(s); print('yazıldı',len(s))
