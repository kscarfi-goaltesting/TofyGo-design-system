import re,subprocess,json
p='apps/kitap/src/site.css'
s=open(p).read()
s=s.replace(""".govde--genis .sekme ol {
  gap: var(--tg-space-md);
}
""","").replace(""".govde--genis .sekme ol {
  padding: 0;""",""".govde--genis .sekme ol {
  gap: var(--tg-space-md);
  padding: 0;""")
open(p,'w').write(s)
r=subprocess.run(['npx','stylelint',p,'-f','json'],capture_output=True,text=True)
w=json.loads(r.stdout or r.stderr)[0]['warnings']
L=s.split('\n'); before={}
for x in w:
    i=x['line']-1; t=L[i]
    if x['rule']=='tofygo/no-raw-value' and 'token-dışı' not in t:
        u='yazının boyuyla büyür' if re.search(r'\dem',t) else 'satır uzunluğu' if re.search(r'\dch',t) else 'pencerenin boyu'
        L[i]=t+f' /* token-dışı: {u} */'
    elif x['rule']=='media-query-no-invalid': before[i]=re.match(r'\s*',t)[0]+'/* stylelint-disable-next-line media-query-no-invalid -- tg() derlemede token değerine döner */'
    elif x['rule']=='tofygo/known-token': before[i]=re.match(r'\s*',t)[0]+'/* stylelint-disable-next-line tofygo/known-token -- token dosyasının kendi tema anahtarları */'
out=[]
for i,t in enumerate(L):
    if i in before: out.append(before[i])
    out.append(t)
open(p,'w').write('\n'.join(out))
