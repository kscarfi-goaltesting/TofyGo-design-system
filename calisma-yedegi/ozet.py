import re,sys
cur=''; n={}
for l in open(sys.argv[1]).read().split('\n'):
    if re.match(r'^[a-z-]+--',l): cur=l; print('##',cur); n={}; continue
    if l.startswith('   ') and '[' in l:
        parts=l.strip().split(' < ')[:5]
        t=' < '.join(re.sub(r'\[([a-z-]+)( row| column)? min:([\w.%-]+) shrink:(\d)( \w+)? (\d+)\]',lambda m:f"[{m[2] or m[1]} {'s'+m[4]}{m[5] or ''} {m[6]}]",p) for p in parts)
        k=re.sub(r' \d+\]',']',t)
        if k in n: continue
        n[k]=1; print('   ',t)
