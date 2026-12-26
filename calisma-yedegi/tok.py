"""Token dosyası yazar: tok(ad, açıklama, {yol: (tür, değer, açıklama?)})"""
import json,sys
def px(v): return {"value":v,"unit":"px"}
def tok(name,desc,items,sized=()):
    root={}
    for path,(typ,val,*d) in items.items():
        n=root
        parts=path.split('.')
        for p in parts[:-1]: n=n.setdefault(p,{})
        n[parts[-1]]={"$type":typ,"$value":px(val) if isinstance(val,int) else "{%s}"%val,**({"$description":d[0]} if d else {})}
    for s in sized:
        n=root
        for p in s.split('.'): n=n[p]
        body=dict(n); n.clear(); n["$extensions"]={"com.tofygo.default-size":True}; n.update(body)
    json.dump({"$description":desc,name:root},open(f'/home/user/tofygo-design-system/packages/tokens/tokens/component/{name}.json','w'),ensure_ascii=False,indent=2)
    open(f'/home/user/tofygo-design-system/packages/tokens/tokens/component/{name}.json','a').write('\n')
D,C,T='dimension','color','typography'
