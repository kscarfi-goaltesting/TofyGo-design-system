# Taslaklar + değerler → docs/rapor.md ve docs/kabul-listesi.md. Yer tutucu kalırsa hiçbirini yazmaz.
#   python3 -I doldur.py [--yaz]      değerler: $S/son/degerler.json
import json, re, sys
S = '/tmp/claude-0/s/845220281294/scratchpad/son/'
R = '/home/user/tofygo-design-system/docs/'
values = json.load(open(S + 'degerler.json'))
out, left = {}, {}
for name in ('rapor.md', 'kabul-listesi.md'):
    s = open(S + name).read()
    if name == 'kabul-listesi.md' and '## Son tur' not in s:
        s = s.rstrip('\n') + '\n\n' + open(S + 'son-tur-bolumu.md').read().strip() + '\n'
    for key, text in values.items(): s = s.replace(f'@@{key}@@', text)
    left[name] = sorted(set(re.findall(r'@@\w+@@', s)))
    out[name] = s
    long = [w for w in re.findall(r'[^.!?\n|]+[.!?]', s) if len(w.split()) > 24 and 'http' not in w]
    print(name, 'eksik:', ' '.join(left[name]) or 'yok', '| uzun tire:', s.count('—') + s.count('–'), '| uzun cümle:', len(long))
if '--yaz' in sys.argv:
    if any(left.values()): sys.exit('yer tutucu kaldı, yazılmadı')
    for name, s in out.items(): open(R + name, 'w').write(s)
    print('yazıldı')
