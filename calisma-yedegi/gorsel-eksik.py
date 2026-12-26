import os,re,shutil,sys
S='/tmp/claude-0/s/845220281294/scratchpad/'
B='/home/user/tofygo-design-system/kitap/'; A=B+'.gitbook/assets/'; N=S+'temiz/kitap/.gitbook/assets/'
def png(root): return {os.path.relpath(os.path.join(d,f),root) for d,_,fs in os.walk(root) for f in fs if f.endswith('.png')}
text=''
for d,_,fs in os.walk(B):
    for f in fs:
        if f.endswith('.md'): text+=open(os.path.join(d,f)).read()
ref=set(re.findall(r'assets/([^\s"\')>]+)',text))
new=png(N); old=png(A)
first=min(os.stat(N+p).st_mtime for p in new)
fresh={p for p in new if os.stat(N+p).st_mtime>first+120}
print('yeni koşuda yazılan',len(fresh),'dokunulmayan',len(new-fresh))
stale=sorted(new-fresh)
print([p for p in stale][:60], len(stale))
add=sorted(p for p in fresh if p not in old)
print('eklenecek',len(add)); print('silinecek (yeni koşuda yok)',len([p for p in stale if p in old]))
light=lambda p:p.replace('-koyu.png','.png')
wrong=[p for p in stale if p in ref or light(p) in ref]
print('silinecekler içinde anılan',wrong)
if '--yaz' in sys.argv:
    for p in add:
        os.makedirs(os.path.dirname(A+p),exist_ok=True); shutil.copyfile(N+p,A+p)
    for p in stale:
        if p in old and p not in wrong: os.remove(A+p)
    for d,_,_ in list(os.walk(A,topdown=False)):
        if not os.listdir(d): os.rmdir(d)
    miss=sorted(r for r in ref if r.endswith('.png') and not os.path.exists(A+r)); print('kalan eksik',miss)
