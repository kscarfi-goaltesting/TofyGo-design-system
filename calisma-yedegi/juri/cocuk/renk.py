from PIL import Image
import colorsys, collections, sys
def aile(r,g,b):
    h,l,s=colorsys.rgb_to_hls(r/255,g/255,b/255); h*=360
    if l>0.985: return 'beyaz'
    if 235<=h<=300: return 'mor ailesi'
    if 15<=h<35 and 0.2<l<0.72: return 'kahve (Tofy)'
    if 28<=h<=60: return 'krem' if l>0.88 else 'sari'
    if 90<=h<=170: return 'yesil'
    if h<15 or h>=330: return 'mercan'
    return 'diger'
ekr=[('karsilama','karsilama-default-{t}-390.png'),('soru','soru-default-{t}-390.png'),('cevap dogru','cevap-correct-{t}-390.png'),('cevap henuz','cevap-not-yet-{t}-390.png'),('konusma','konusma-default-{t}-390.png'),('gun sonu','gun-sonu-default-{t}-390.png'),('pasaport','pasaport-default-{t}-390.png'),('ayarlar','ayarlar-default-{t}-390.png')]
for t in ['light','dark']:
    print('==',t); top=collections.Counter()
    for ad,f in ekr:
        im=Image.open(f.format(t=t)).convert('RGB'); px=im.getdata(); n=len(px)
        c=collections.Counter(aile(*p) for p in px); top.update(c)
        zemin=collections.Counter(px).most_common(3)
        print(f"{ad:12s}", ' '.join(f'{k}:{v*100/n:.0f}%' for k,v in c.most_common(6)), '| zemin', ' '.join('#%02x%02x%02x %.0f%%'%(*z,v*100/n) for z,v in zemin))
    s=sum(top.values()); print('TOPLAM', ' '.join(f'{k}:{v*100/s:.1f}%' for k,v in top.most_common()))
