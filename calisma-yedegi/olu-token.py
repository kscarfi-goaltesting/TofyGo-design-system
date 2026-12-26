import json,re,glob,os
R='/home/user/tofygo-design-system/'
meta=json.load(open(R+'packages/tokens/dist/meta.json'))
comp=[m for m in meta if m['layer']=='component']
web=''.join(open(f).read() for f in glob.glob(R+'packages/react/src/**/*.css',recursive=True))
webjs=''.join(open(f).read() for p in ('packages/react/src','packages/core/src','apps/docs/src','apps/docs/.storybook') for e in ('ts','tsx','css') for f in glob.glob(R+p+'/**/*.'+e,recursive=True) if '.test.' not in f)
native={f:open(f).read() for e in ('ts','tsx') for f in glob.glob(R+'packages/react-native/src/**/*.'+e,recursive=True) if '.test.' not in f}
allnative='\n'.join(native.values())
camel=lambda s: re.sub(r'-(\w)',lambda m:m.group(1).upper(),s)
dead=[];webonly=[];nativeonly=[]
for m in comp:
    css=m.get('css'); used_web = css and (re.search(re.escape(css)+r'(?![\w-])',web+webjs) is not None)
    path=m['id'].split('.')
    top=camel(path[0]); files=[t for t in native.values() if re.search(r'\.'+top+r'\b',t)]
    text='\n'.join(files)
    first=camel(path[1]) if len(path)>1 else ''
    segs=[camel(p) for p in path[1:]]
    ok=bool(files) and all(re.search(r'\b'+re.escape(s)+r'\b',allnative if i else text) for i,s in enumerate(segs[:1]))
    if ok and len(segs)>1:
        # son parça ya açıkça adıyla ya da köşeli parantezle okunur
        ok=bool(re.search(r'\b'+re.escape(segs[0])+r'(?:\.\w+)*\??\.?\[',text) or re.search(r'\b'+re.escape(segs[0])+r'\b[\s\S]{0,40}\b'+re.escape(segs[-1])+r'\b',text) or re.search(r'\b'+re.escape(segs[-1])+r'\b',text))
    if not used_web and not ok: dead.append(m['id'])
print('bileşen token',len(comp),'iki yanda da kullanılmayan',len(dead)); print('\n'.join(dead))
