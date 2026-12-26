import json
S='/tmp/claude-0/s/845220281294/scratchpad/'
R='/home/user/tofygo-design-system/'
def lin(c): c/=255; return c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4
def L(h): h=h.lstrip('#'); r,g,b=[int(h[i:i+2],16) for i in (0,2,4)]; return .2126*lin(r)+.7152*lin(g)+.0722*lin(b)
def C(a,b): a,b=sorted((L(a),L(b)),reverse=True); return (a+.05)/(b+.05)
def flat(o,p=''):
    out={}
    for k,v in o.items():
        if k.startswith('$'): continue
        if isinstance(v,dict) and '$value' in v: out[p+k]=v['$value']
        elif isinstance(v,dict): out.update(flat(v,p+k+'.'))
    return out
sem={m:flat(json.load(open(R+f'packages/tokens/tokens/semantic/color.{m}.json'))) for m in ('light','dark','light-high','dark-high')}
reds={
 'tofygo':dict(p=R+'brands/tofygo',r={'100':'#ffe4e3','200':'#ffcfd0','300':'#ffb3b6','400':'#ff8e93','600':'#c62838','700':'#a31c2f','800':'#7a1424','900':'#5e2145'}),
 'kerte':dict(p=S+'markalar/kerte',r={'100':'#f7e1dc','200':'#f3cbc3','300':'#eeb0a5','400':'#ea8f80','600':'#b3311f','700':'#8f2416','800':'#6b190e','900':'#4a2622'}),
 'pirpir':dict(p=S+'markalar/pirpir',r={'100':'#ffe3e0','200':'#ffcdc8','300':'#ffb1aa','400':'#ff9087','600':'#cf2b2b','700':'#a81f22','800':'#7d1418','900':'#54203f'}),
}
import sys
for b,d in reds.items():
    ref={'ref.'+k:v['hex'] for k,v in flat(json.load(open(d['p']+'/tokens/color.json'))['ref']).items()}
    ref.update({f'ref.red.{k}':v for k,v in d['r'].items()})
    def val(mode,tok):
        for m in ([mode,'dark' if mode.startswith('dark') else 'light']):
            if tok in sem[m]:
                v=sem[m][tok]
                return ref[v.strip('{}')] if isinstance(v,str) else None
    print('==',b)
    surf=['surface.canvas','surface.default','surface.raised','surface.overlay','surface.sunken','surface.selected','surface.record']
    T={'light':dict(text='700',ui='600',fill='600',pressed='700',on='ref.white',subtle='100',onsub='ref.ink.700'),
       'dark':dict(text='400',ui='400',fill='400',pressed='300',on='ref.ink.700',subtle='900',onsub='ref.page.100'),
       'light-high':dict(text='800',ui='800',fill='800',pressed='700',on='ref.white',subtle='100',onsub='ref.ink.700'),
       'dark-high':dict(text='200',ui='200',fill='200',pressed='100',on='ref.ink.700',subtle='900',onsub='ref.page.100')}
    for m,t in T.items():
        g=lambda k: ref['ref.red.'+t[k]] if not t[k].startswith('ref') else ref[t[k]]
        ws=[(C(g('text'),val(m,s)),s) for s in surf]; wu=[(C(g('ui'),val(m,s)),s) for s in surf]
        need=(7,4.5) if 'high' in m else (4.5,3)
        print(f"{m:11} metin {min(ws)[0]:.2f} {min(ws)[1]:17} kenar {min(wu)[0]:.2f} {min(wu)[1]:17} dolgu yazısı {C(g('on'),g('fill')):.2f}/{C(g('on'),g('pressed')):.2f} açık zemin yazısı {C(g('onsub'),g('subtle')):.2f} metin/açık {C(g('text'),g('subtle')):.2f} kenar/açık {C(g('ui'),g('subtle')):.2f} | gereken {need}")
