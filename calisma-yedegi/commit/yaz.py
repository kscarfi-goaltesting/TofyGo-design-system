# mesajlar.json'u kurar. Yeni bileşenlerin gövdesi kendi belgesinin tek cümlesidir. Commit'ten hemen önce gözden geçirilir.
import json,re
R='/home/user/tofygo-design-system/'
m={
'marka':['Marka: yeni marka beş komutla çıkar, eksik değer derlemeyi durdurur',
 'Komutlar: `pnpm marka:yeni`, `marka:renk`, `marka:font`, `marka:ciz`, `marka:paket`. Kılavuzdaki sıra testte baştan sona koşar.',
 'Şema eksik ya da kontrastı yetmeyen değeri adıyla söyler. Sızıntı denetimi bir markanın paketinde öbürünün rengini, fontunu, sözünü arar.',
 'Hareketin vurduğu kare, sesin ve titreşimin vuruşu aynı çizgide yazılır; 25 ms\'yi aşan ayrılıkta derleme durur.'],
'token':['Token: etiketin ve çubuğun köşesi markanın, vuruşlar adlı, okunmayan token yok',
 '`radius.tag` ve `radius.bar` köşesi düz markada düz kalır. `beat.*` görüntünün vurduğu anları adlandırır.',
 '`size` verilmeyince geçerli boyu `default-size.*` söyler, derlemede ayrıca yazılı durmaz. Kimsenin okumadığı ses düzeyi token\'ları kalktı.',
 'Ham bir değer değişince yalnızca onu okuyanların değiştiği yedi türde denenir.'],
'core':['Çekirdek: bileşen ses ya da titreşim değil, bir an ister',
 '`useMoment()` anın adını söyler, çalan oynatıcıdır. Kayıt sürerken ses ve titreşim yoktur, üst üste efekt binmez.',
 'Form, dosya yükleme, sıralama, konuşma ve bekleme kancaları iki platformda aynı mantığı kullanır.',
 'Bütün metinler İngilizce ve Türkçe tek yerdedir.'],
'ikon':['İkon: titreşim ve kare kod ikonları, basınca oynayan hareketler',
 'Solar\'da karşılığı olmayan ikonlar aynı üreticiden, aynı kurallarla çizildi.'],
'oynatici':['Yeni paket: `@ds/player` ses ve titreşimi görüntüyle aynı anda çalar',
 'Sağlayıcıya tek satırla takılır, takılmazsa uygulama sessiz çalışır. Üç kanal da kapalı başlar.',
 'Öncelik sırası: öğretilen kelime, çocuğun konuşması, sonuç, kutlama, dokunuş, müzik. Tek seferde tek efekt çalar.',
 'Her anın zaman çizgisi testlidir: üst üste binen efekt, kayıt sırasında ses ya da titreşim, sırası bozuk mikrofon sesi testi düşürür.'],
'ortak':['Ortak parçalar: basma, seçme, açılma ve hata iki platformda aynı elden',
 'Basış, bırakış ve durum katmanı tek dosyadadır. Pencere ve menü açıldığı yerden çıkar, oraya döner, yarıda kesilebilir.',
 'Hap biçim `shape="pill"` ile gelir, varsayılanını marka seçer. Kırmızı yalnızca yetişkinde, `danger` rolüyledir.'],
'aile:Açılır katman':['Açılır katmanlar: açıldığı yerden çıkar, silmede odak güvenli seçenektedir'],
'aile:Durum':['Durum bileşenleri: yüklemeden içeriğe geçişte zıplama yok, boş ve hata hâli yol gösterir'],
'aile:Eylem':['Eylem bileşenleri: hap biçim, danger ve bekleme hâli her boyda'],
'aile:Form':['Form bileşenleri: hata alanın yanında belirir, düzelince kaybolur, forma kendiliğinden bağlanır'],
'aile:Gezinme':['Gezinme bileşenleri: seçili parça kayarak yer değiştirir, dar ekranda sığar'],
'aile:Oyun':['Oyun bileşenleri: eşleşme, bulma ve çevirme kendi anıyla onaylanır'],
'aile:Rapor':['Rapor bileşenleri: yetişkin ekranında ölçülü hareket, okunur sayılar'],
'aile:Ses ve konuşma':['Ses ve konuşma: buton, "sıra sende", dinleme ve sonuç tek akıştadır'],
'aile:Soru':['Soru bileşenleri: doğru ve "henüz değil" renk, işaret, cümle ve karakter sırasıyla gelir'],
'aile:Tofy':['Karakter ve amblem: çizim, hareket ve ses markadan gelir, olmayan markada eksik görünmez'],
'aile:Veri ve içerik':['Veri ve içerik bileşenleri: dar kapta satır bozulmaz, sıralama ve silme yerini gösterir'],
'aile:Yazı ve düzen':['Yazı ve düzen: başlık büyük ekranda büyür, uzun kelime taşmaz'],
'aile:Yolculuk':['Yolculuk bileşenleri: damga, harita ve kutlama görüntüsü, sesi, titreşimi aynı karede'],
'ekran':['Örnek ekranlar: on tane, üç markada aynı kod',
 'Ayarlar ses ve titreşimi tek tek açar. Yeni ekran Sınıf formu: hata özeti, bekleme ve kayıt.'],
'belge':['Belge sitesi: her bileşende parça ve ölçü çizimi, token izi, iki platformun kodu yan yana',
 'Ses ve titreşim stüdyosu her anın hareketini, ses dalgasını ve vuruşlarını tek eksende gösterir.',
 'Atomik harita bir token\'ın değiştirdiği her bileşeni açar. İki Storybook da derlendiği markanın adını, rengini ve fontunu giyer; araç çubuğundan marka seçilir.'],
'kitap':['Kitap: yeni marka kılavuzu, kancalar ve yirmi yeni bileşen sayfası',
 'Kopyalanan her kod parçası iki kütüphanenin tipleriyle derlenir.'],
'kilavuz':['README, sürüm notu ve yapay zekâ dosyaları son hâle göre yazıldı',
 'README\'deki sayılar kaynaktan gelir, örnekler boş projede açılır. Karar kayıtları 0014 ile 0018 arası bu turun kararlarıdır.'],
'kapi':['Kapılar: her bileşene aynı sorular, üç markada erişilebilirlik, boş projeye kurulum',
 '`scripts/every.ts` her bileşeni bütün mod, tema, yazı boyu ve dokunma sorularından geçirir. Bileşen karnesinde boş hücre denetimi düşürür.'],
'kerte':['Deneme markası Kerte: sessiz, maskotsuz, köşesi düz',
 'Yalnızca marka klasörü eklendi, bileşen kodunda fark yok. Uydurma bir markadır; sistemin markadan bağımsız olduğunu gösterir.'],
'pirpir':['Deneme markası Pırpır: hap biçim, kendi maskotu, sesi ve titreşimi',
 'Yalnızca marka klasörü eklendi, bileşen kodunda fark yok. Uydurma bir markadır; maskotu ve sesleri bu depoda üretildi.'],
}
new='AlertDialog AppOpening ButtonGroup CoachMark CopyButton DateRangePicker ErrorSummary FieldMessage FilterBar Footer Form HintText Label MultiSelect QRCode SoundSettings SoundWelcome Timeline Timestamp ToggleButton'.split()
for n in new:
    s=open(f'{R}apps/docs/src/components/{n}/{n}.doc.ts').read()
    w=re.search(r"summary:\s*(['\"`])(.*?)(?<!\\)\1",s,re.S); assert w,n
    m[f'yeni:{n}']=[f'Yeni bileşen: {n}',w[2].replace("\\'","'").strip()]
json.dump(m,open('/tmp/claude-0/s/845220281294/scratchpad/commit/mesajlar.json','w'),ensure_ascii=False,indent=1)
for k,v in m.items():
    if len(v[0])>100: print('UZUN',len(v[0]),k)
    for x in v:
        if '—' in x or '–' in x: print('TİRE',k)
print(len(m)); print('\n'.join(m[f'yeni:{n}'][1] for n in new))
