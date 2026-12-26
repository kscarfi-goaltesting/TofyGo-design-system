import json,sys,glob,os
D=sys.argv[1]
n=int(sys.argv[2]) if len(sys.argv)>2 else 5
for f in sorted(glob.glob(D+'/agent-*.jsonl'),key=os.path.getmtime)[-int(sys.argv[3]) if len(sys.argv)>3 else -1:]:
    out=[]
    for l in open(f):
        try: r=json.loads(l)
        except Exception: continue
        c=r.get('message',{}).get('content')
        if isinstance(c,list):
            for b in c:
                if b.get('type')=='tool_use': out.append((r.get('timestamp','')[11:19],str(b['input'].get('description') or b['input'].get('file_path') or '')[:140]))
                if b.get('type')=='text' and r.get('type')=='assistant': out.append((r.get('timestamp','')[11:19],'» '+b['text'][:200].replace('\n',' ')))
    print(os.path.basename(f)); 
    for o in out[-n:]: print('  ',*o)
