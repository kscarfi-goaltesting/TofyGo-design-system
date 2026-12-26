# Süren iki iş akışının ajanları: son adımları. python3 -I ajanlar.py [kaç]
import json,glob,os,sys
n=int(sys.argv[1]) if len(sys.argv)>1 else 4
P='/root/.claude/projects/-home-user/f730ff38-9c23-5fc7-840d-895368b5dcf8/subagents/workflows/'
for f in sorted(glob.glob(P+'wf_c5a4b23a-0bf/agent-aaed56*.jsonl')+glob.glob(P+'wf_d33caa76-fbf/agent-*.jsonl')):
    out=[]
    with open(f,'rb') as h:
        h.seek(max(0,os.path.getsize(f)-700000)); lines=h.read().decode('utf8','ignore').split('\n')[1:]
    for l in lines:
        try: r=json.loads(l)
        except: continue
        if r.get('type')!='assistant': continue
        for b in r['message']['content']:
            if b['type']=='text' and b['text'].strip(): out.append((r['timestamp'][11:19],'SÖZ',b['text'].strip()[:300]))
            if b['type']=='tool_use': out.append((r['timestamp'][11:19],b['name'],str(b['input'].get('description') or b['input'].get('file_path') or b['input'].get('command') or '')[:170].replace('\n',' ')))
    print('==',os.path.basename(f)[:16]); [print('  ',*o) for o in out[-n:]]
