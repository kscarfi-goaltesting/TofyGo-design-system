# Kabul tablosunun Sonuç sütununu doldurur. Değerler $S/kabul-degerler.json'dan gelir, eksik değer varsa durur.
import json,re,sys
S='/tmp/claude-0/s/845220281294/scratchpad/'
R='/home/user/tofygo-design-system/docs/kabul-listesi.md'
v=json.load(open(S+'kabul-degerler.json'))
A='https://github.com/kscarfi-goaltesting/TofyGo-design-system/actions/runs/'
rows={
1:"✅ {token} token, üç katman, sekiz mod. Ham değer taraması 0. Tek satır değişince CSS, native, Figma ve Storybook birlikte değişti",
2:"✅ 53'ün hepsi var. 120 bileşen: web'de 117, native'de 119. Leeward'ın 12 bankacılık kalıbı bilerek alınmadı",
3:"✅ Paketler boş Vite, Expo ve düz React Native projesine kuruldu. {ornek} örnek ve soru ekranı kurulan paketin tipleriyle derlendi; soru ekranı web'de oynandı. Kitaptaki 309 tam kod kutusu da derlendi",
4:"✅ {web} web ve {native} native hikâyede taşma, kesilen ve bölünen kelime 0. Uzun metin, boş veri ve 99 öğede {uzun} deneme temiz",
5:"✅ axe dört renk modunda her hikâyede ve {belge} belge sayfasında 0 ihlal. {renk} karşılaştırmada durumlar renksiz de ayrılıyor. Elle ekran okuyucu denenmedi",
6:"✅ Her hikâye iki temada. {kontrast} kontrast ölçümü geçiyor",
7:"✅ Lint 0 bulgu: ham renk, gölge, gradyan, emoji ve yasak kelime her gönderimde aranıyor. Hata ve silme kırmızı değil, ince ikon eklenemiyor. Sekiz kuralın her biri bozuk örnekle sınandı",
8:"✅ Altı ekran iki platformda {adim} adımda oynandı. [Karşılaştırma](benchmark-duolingo.md) bütün sistemi kapsıyor",
9:"✅ 16 hareket ve 3 pati hareketi, Lottie ve SVG. {an} an iskeletle karşılaştırıldı, en çok {piksel} piksel fark",
10:"✅ Hareket sayfası: dört eğri, süre bütçesi, dokuz tarif. Kodlar tek tıkla kopyalanıyor",
11:"✅ 120 bileşen sayfasının hepsinde çeşit tablosu ve hareket bölümü var",
12:"✅ {olcum} ölçüm: 32, 40, 48, 56 ve 64 px, iki platformda aynı",
13:"⚠️ Yapay zekâ eleştirmeni 10 üzerinden 7 verdi, 12 bulgusu işlendi. İnsan tasarımcı bakmadı, ödül düzeyi ölçülmedi",
14:"{telefon}",
15:"✅ 120 sayfada 11 bölüm, {cift} doğru-yanlış çifti, {numara} numaralı parça",
16:"✅ 60 canlı ikon. {kutu} kod kutusu dosyanın aynısını kopyaladı",
17:"⚠️ Button {button} KB, soru ekranı {soru} KB. Bütün kütüphane {kutuphane} KB: görev dosyasının 110 KB hedefi tutmadı, sınır 190 KB",
18:"✅ 225 ikon. `pnpm icons:new` örnek ikonla deneniyor, 36 test",
19:"✅ {kitap} sayfada kırık bağlantı 0. Yayın: ["+"koşu]("+A+"{yayin})",
20:"✅ Bu tablo ve [rapor](rapor.md)",
}
s=open(R).read()
for n,t in rows.items():
    text=t.format(**v)
    assert '|' not in text,(n,text)
    pat=re.compile(rf"^(\| {n} \|.*\|)[^|]*\|$",re.M)
    m=pat.findall(s); assert len(m)==1,(n,len(m))
    s=pat.sub(lambda k: f"{k.group(1)} {text} |",s)
open(R,'w').write(s)
print('dolduruldu')
