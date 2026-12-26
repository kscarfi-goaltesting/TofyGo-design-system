import subprocess,re,os
R='/home/user/tofygo-design-system'
old='aeab9a6f'
def sh(*a): return subprocess.run(a,cwd=R,capture_output=True,text=True).stdout
files=[f for f in sh('git','ls-tree','-r','--name-only',old,'packages/core/src/components').split('\n') if f.endswith('.ts')]
strip=lambda s: re.sub(r'/\*[\s\S]*?\*/','',re.sub(r'//.*','',s))
def props(s):
    s=strip(s); out={}
    # bütün "ad?: tip;" satırları (iç içe olanlar dahil)
    for m in re.finditer(r'^\s+(readonly )?([a-zA-Z]+)(\??): ([^;]+);',s,re.M): out.setdefault(m[2],set()).add(re.sub(r'\s+',' ',m[4]).replace(' | undefined',''))
    return out
ren={'TofyProvider':'AppProvider','TofyStage':'CharacterStage','LoadingPaws':'LoadingState','PawProgress':'SkillProgress'}
for f in files:
    n=os.path.basename(f)[:-3]; m=ren.get(n,n)
    p=f'{R}/packages/core/src/components/{m}.ts'
    a=props(sh('git','show',f'{old}:{f}'))
    if not os.path.exists(p): print('YOK',n); continue
    b=props(open(p).read())
    # ShapedProps vb. ortak tipten gelenler
    gone=[k for k in a if k not in b]
    diff=[(k,a[k],b[k]) for k in a if k in b and a[k]!=b[k]]
    if gone or diff:
        print('##',n,'→',m) if n!=m else print('##',n)
        for k in gone: print('   -',k,':',' / '.join(a[k])[:150])
        for k,x,y in diff: print('   ~',k,':',' / '.join(sorted(x-y))[:140],' => ',' / '.join(sorted(y-x))[:140])
