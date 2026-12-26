# Araştırma raporlarını docs/arastirma/ altına okunur tablo olarak yazar.
import json,os,re
DS='/home/user/tofygo-design-system/docs/arastirma/'
os.makedirs(DS,exist_ok=True)
LW='/home/user/kscarfi/leeward-design-system/'; MR='/home/user/tofygo-branding-website/'
def t(s):
    s=str(s).replace(LW,'').replace(MR,'').replace('/home/user/tofygo-design-system/','').replace('\n',' ').replace('|','\\|')
    s=re.sub(r'(\(\d{4}) tasla[ğg]ı\)',r'\1)',s)
    s=re.sub(r'\((\d{4})\)',r'(karar \1)',s)
    return s.strip()
NOT='> Faz 0 okuma notu. Araştırma ajanlarının raporundan üretildi; kararlarda kullanılan satırlara kaynağından bakıldı, kalanına bakılmadı. Bir satırı uygulamadan önce kaynağını aç. Karar kayıtlarıyla çelişirse karar geçerlidir.\n'

m=json.load(open('rapor-marka.json'))
ustune={
 3:'Düzende yalnızca 8\'in katı. 4, 12, 20 ve 28 yalnızca kontrolün içinde, bileşen tokenı olarak (karar 0006).',
 4:'Sayım yalnızca dolu `#FFD966` içindir. Şık açık sarı olur, çubuk beyaz kalır (karar 0011).',
 13:'`#8066B4`: sekiz açık zeminde en az 3,47:1, Street Light üstünde 3,43:1 (karar 0007).',
 28:'340 ms kalır. 140 ms\'lik oturma, `settle` alt sınırının yazılı istisnasıdır (karar 0011).',
 31:'Gündelik geçiş 280 ms yana kayma, Tofy yok. Yeni şehre geçerken geniş ekranda pencere, dar ekranda `gecis` (karar 0011).',
 54:'Buton görev dosyasındaki tabloyu izler. Şık ve giriş alanı en çok 16 px. `radius.full` 999 (karar 0006).',
 66:'Yıldız `Celebration` içinde çözülür: 1 ile 4 arası, boş yıldız açık lila. Ayrı bileşen açılmaz.',
 70:'Üç sabit altküme: Baloo 2 700, Atkinson 400 ve 700. Bütçe 55 KB (karar 0006).',
}
out=['# Marka belgelerindeki çelişkiler','',NOT,f"{len(m['contradictions'])} konu. Kaynak: `tofygo-branding-website`, dal `ogretim-cizimi`, commit `6942ec9`.",'','| # | Konu | Bir yerde | Başka yerde | Ne yapacağız |','|---|---|---|---|---|']
for i,x in enumerate(m['contradictions']):
    a=f"{t(x['sideA'])} ({t(x['sideASource'])})"; b=f"{t(x['sideB'])} ({t(x['sideBSource'])})"
    out.append(f"| {i+1} | {t(x['topicTr'])} | {a} | {b} | {ustune.get(i) or t(x['proposalTr'])} |")
out+=['','## Dosyası olmayanlar','']+[f'- {t(x)}' for x in m['missingAssetsTr']]
out+=['','## Fontlar','',t(m['fontSubset']) if isinstance(m['fontSubset'],str) else '']
open(DS+'marka.md','w',encoding='utf8').write('\n'.join(out).rstrip()+'\n')

l=json.load(open('rapor-leeward.json'))
out=['# Leeward\'dan alınanlar ve dersler','',NOT,'Kaynak: `kscarfi/leeward-design-system`, commit `95af844`. Yollar o deponun içindedir.','','## Yapısını alacaklarımız','','| Ne | Nerede | Neden |','|---|---|---|']
out+=[f"| {t(x['what'])} | `{t(x['where'])}` | {t(x['why'])} |" if '`' not in x['where'] and ' ' not in t(x['where']) else f"| {t(x['what'])} | {t(x['where'])} | {t(x['why'])} |" for x in l['takeTr']]
out+=['','## Almadıklarımız','']+[f"- **{t(x['what'])}** {t(x['why'])}" for x in l['leaveTr']]
out+=['','## Hatalar ve bizdeki karşılığı','','| # | Ne oldu | Nasıl görüldü | Bizde ne yakalar | Kaynak |','|---|---|---|---|---|']
out+=[f"| {i+1} | {t(x['mistake'])} | {t(x['howCaught'])} | {t(x['guardForUs'])} | {t(x['source'])} |" for i,x in enumerate(l['lessonsTr'])]
out+=['','## Native için eksik kalanlar','']+[f'- {t(x)}' for x in l['gapsForNativeTr']]
open(DS+'leeward.md','w',encoding='utf8').write('\n'.join(out).rstrip()+'\n')

s=json.load(open('rapor-surumler.json'))
out=['# Paket sürümleri','',NOT,'23 Aralık 2026\'daki durum. Kurmadan önce güncel sürüme yeniden bakılır.','','## Çatışmalar','','| Ne | Kanıt | Sonuç | Öneri |','|---|---|---|---|']
out+=[f"| {t(x['what'])} | {t(x['evidence'])} | {t(x['consequence'])} | {t(x['proposal'])} |" for x in s['conflictsTr']]
out+=['','## Denenen set','','| Paket | Sürüm | Neden |','|---|---|---|']+[f"| `{t(x['name'])}` | {t(x['pin'])} | {t(x['whyTr'])} |" for x in s['recommendedSet']]
out+=['','## Solar ikonları','',t(s['solarTr'])]
open(DS+'surumler.md','w',encoding='utf8').write('\n'.join(out).rstrip()+'\n')
for f in ('marka.md','leeward.md','surumler.md'):
    x=open(DS+f,encoding='utf8').read(); print(f,len(x)//1024,'KB',x.count('\n'),'satır')
