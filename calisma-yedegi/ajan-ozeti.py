# Yarıda kalan ajanın yazdıklarını (metin, çalıştırdığı işler, düzenlediği dosyalar) kısa bir nota çevirir.
import json,sys
p,out=sys.argv[1:3]
rows=[]
for line in open(p,errors='replace'):
    try: r=json.loads(line)
    except Exception: continue
    m=r.get('message') or {}
    if m.get('role')!='assistant' or not isinstance(m.get('content'),list): continue
    for b in m['content']:
        t=r.get('timestamp','')[11:19]
        if b.get('type')=='text' and b['text'].strip(): rows.append(f"{t} YAZDI: {b['text'].strip()[:900]}")
        elif b.get('type')=='tool_use':
            i=b['input']; rows.append(f"{t} {b['name']}: {str(i.get('description') or i.get('file_path') or '')[:160]}")
open(out,'w').write('\n'.join(rows)+'\n'); print(len(rows),out)
