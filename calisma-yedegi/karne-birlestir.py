# Ajanların satırlarını tek tabloda toplar: python3 -I karne-birlestir.py [--yaz]
import json,glob,sys,re
R='/home/user/tofygo-design-system/'; S='/tmp/claude-0/s/845220281294/scratchpad/'
comps=json.load(open(R+'docs/bilesen-matrisi.json'))['components']
rows={}
for f in sorted(glob.glob(S+'karne/*.json')):
    if f.endswith('obekler.json'): continue
    for name,row in json.load(open(f)).items(): rows[name]=row
cols=[('ui','UI'),('ux','UX'),('durum','Durum'),('mod','Mod'),('kod','Kod'),('erisim','Erişim'),('platform','Platform')]
bad=[]
order=[]
for c in comps:
    if c['group'] not in order: order.append(c['group'])
    row=rows.get(c['name'])
    if not row: bad.append(c['name']+': satır yok'); continue
    for key,label in cols:
        v=(row.get(key) or '').strip()
        if not re.match(r'(geçti|düzeltildi|uygulanmaz, çünkü)',v): bad.append(f"{c['name']}.{label}: {v[:80] or 'boş'}")
print(len(rows),'satır,',len(bad),'eksik'); print('\n'.join(bad[:400 if '--hepsi' in sys.argv else 25]))
if '--yaz' in sys.argv:
    clean=lambda v:' '.join(v.replace('|','\\|').split())
    out=['# Bileşen karnesi','','Her bileşen yedi soruyla iki platformda, açık ve koyuda, 390 ve 1280 pikselde gözden geçirildi. Hücre üç sözden biriyle başlar: geçti, düzeltildi ya da uygulanmaz, çünkü. Bir bileşenin satırı eksikse `node scripts/tables.ts` durur.','']
    for g in order:
        out+=['## '+g,'','| Bileşen | '+' | '.join(l for _,l in cols)+' |','|---|'+'---|'*len(cols)]
        for c in comps:
            if c['group']==g and c['name'] in rows: out.append(f"| {c['name']} | "+' | '.join(clean(rows[c['name']].get(k,'')) for k,_ in cols)+' |')
        out.append('')
    open(R+'docs/son-tur/bilesen-karnesi.md','w').write('\n'.join(out)); print('yazıldı')
