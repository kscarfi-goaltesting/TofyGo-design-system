import re,os,sys,subprocess
R='/home/user/tofygo-design-system'
def ank(t):
    t=re.sub(r'[`*_]','',t.strip().lower()); t=re.sub(r'[^\w\- ]','',t); return t.replace(' ','-')
f=[x for x in subprocess.run(['git','-C',R,'ls-files','-co','--exclude-standard'],capture_output=True,text=True).stdout.split('\n') if x.endswith('.md')]
kot=0
for x in f:
    s=open(f'{R}/{x}',encoding='utf8').read()
    s2=re.sub(r'```.*?```','',s,flags=re.S)
    for m in re.finditer(r'\[[^\]]*\]\(([^)\s]+)\)',s2):
        h=m.group(1)
        if h.startswith(('http','mailto:')): continue
        yol,_,a=h.partition('#'); p=os.path.normpath(os.path.join(R,os.path.dirname(x),yol)) if yol else f'{R}/{x}'
        if not os.path.exists(p): print('KIRIK',x,h); kot+=1; continue
        if a and p.endswith('.md') and a not in [ank(b) for b in re.findall(r'^#+\s+(.*)$',open(p,encoding='utf8').read(),flags=re.M)]: print('ÇAPA',x,h); kot+=1
print(len(f),'md dosyası,',kot,'kırık bağlantı')
