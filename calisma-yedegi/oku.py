# journal.jsonl içinden bir ajanın dönüşünü okur: python3 oku.py <etiket> [anahtar]
import json,sys
D='/root/.claude/projects/-home-user/f730ff38-9c23-5fc7-840d-895368b5dcf8/subagents/workflows/wf_83bc71c8-654/'
names={}
for l in open(D+'journal.jsonl'):
    d=json.loads(l)
    if d['type']=='started': names[d['agentId']]=d['label']
    if d['type']=='result' and names.get(d['agentId'])==sys.argv[1]:
        r=d['result']
        if len(sys.argv)>2: r=r.get(sys.argv[2]) if isinstance(r,dict) else r
        print(json.dumps(r,ensure_ascii=False,indent=1) if not isinstance(r,str) else r)
