import json,sys,time
D='/root/.claude/projects/-home-user/f730ff38-9c23-5fc7-840d-895368b5dcf8/subagents/workflows/wf_83bc71c8-654/'
def bak():
    names={};done=[]
    for l in open(D+'journal.jsonl'):
        d=json.loads(l)
        if d['type']=='started': names[d['agentId']]=d['label']
        if d['type']=='result': done.append(d['agentId'])
    return names,done
names,done=bak()
for a,n in names.items():
    if a in done: print(n,'| BITTI'); continue
    tools=0;last=''
    for l in open(D+f'agent-{a}.jsonl'):
        try: d=json.loads(l)
        except: continue
        c=d.get('message',{}).get('content')
        if isinstance(c,list):
            for x in c:
                if x.get('type')=='tool_use':
                    tools+=1; last=x['name']+': '+str(x['input'].get('description') or '')[:110]
    print(n,'| araç',tools,'| son:',last)
print(time.strftime('%H:%M:%S'))
