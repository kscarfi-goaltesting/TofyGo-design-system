import re,os,glob
from collections import defaultdict,Counter
R='/home/user/tofygo-design-system/packages/'
css={f:re.sub(r'/\*.*?\*/','',open(f).read(),flags=re.S) for f in glob.glob(R+'react/src/**/*.css',recursive=True)}
code=''
for base in ('react/src','core/src','icons/src','icons/generated','art/src','art/generated','motion/src','motion/generated','brand/src'):
    for d,_,fs in os.walk(R+base):
        for f in fs:
            if re.search(r'\.(tsx?|mjs|js)$',f) and '.test.' not in f: code+=open(os.path.join(d,f)).read()+'\n'
allcss='\n'.join(css.values())
print('== hiçbir kodda geçmeyen sınıflar')
for f,s in css.items():
    for c in sorted(set(re.findall(r'\.(ds-[a-z0-9_-]+)',s))):
        if c not in code:
            root,_,part=c.partition('__')
            # şablonla kurulan sınıf: `${kök}__${ad}`
            tail=part or c
            dyn=re.search(r'`[^`]*\$\{[^}]+\}[^`]*`',code) and (part and re.search(r"['\"`]"+re.escape(part)+r"['\"`]",code))
            print('  ',os.path.relpath(f,R+'react/src'),c,'(şablon olabilir)' if dyn else '')
print('== kodda verilmeyen data- nitelikleri')
attrs=defaultdict(set)
for f,s in css.items():
    for a in re.findall(r'\[(data-[a-z-]+)',s): attrs[a].add(os.path.basename(f))
camel=lambda a:'dataset.'+re.sub(r'-([a-z])',lambda m:m.group(1).upper(),a[5:])
rac={'data-hovered','data-pressed','data-focused','data-focus-visible','data-disabled','data-selected','data-open','data-entering','data-exiting','data-placement','data-orientation','data-invalid','data-readonly','data-required','data-outside-month','data-unavailable','data-empty','data-placeholder','data-dragging','data-drop-target','data-focus-within','data-expanded','data-indeterminate','data-pending','data-trigger','data-swipe-direction','data-rac'}
for a,fs in sorted(attrs.items()):
    if a not in code and camel(a) not in code: print('  ',a,sorted(fs),'(React Aria)' if a in rac else '')
print('== değeri kodda hiç geçmeyen nitelik seçicileri')
for f,s in css.items():
    for a,v in set(re.findall(r"\[(data-[a-z-]+)=['\"]?([a-z0-9-]+)['\"]?\]",s)):
        if not re.search(r"['\"`]"+re.escape(v)+r"['\"`]|\b"+re.escape(v)+r":",code): print('  ',os.path.basename(f),a,v)
print('== tanımlanıp okunmayan özel değişkenler')
defs=set(re.findall(r'(--_[a-z0-9-]+)\s*:',allcss)); uses=set(re.findall(r'var\(\s*(--_[a-z0-9-]+)',allcss))
print('  ',sorted(d for d in defs-uses if d not in code)); print('   kodda geçip CSS okumayan:',sorted(d for d in defs-uses if d in code))
print('   okunup tanımlanmayan:',sorted(u for u in uses-defs if u not in code))
kf=defaultdict(list)
for f,s in css.items():
    for m in re.finditer(r'@keyframes\s+([a-z0-9-]+)\s*\{((?:[^{}]*\{[^{}]*\})+)\s*\}',s): kf[re.sub(r'\s+','',m.group(2))].append(m.group(1))
print('== aynı kareler',[v for v in kf.values() if len(v)>1])
names=[n for v in kf.values() for n in v]; print('== oynatılmayan kareler',[n for n in names if len(re.findall(re.escape(n)+r'(?![a-z-])',allcss))==1 and n not in code])
