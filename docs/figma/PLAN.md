# Figma aktarımı: plan

Dosya: [TofyGo Design System](https://www.figma.com/design/grURP89Sm9AsoXhiaTFf08). İzin ve kapsam: [karar 0024](../decisions/0024-figma-dosyasi.md). Kimlikler ve bileşenlerin durumu: [durum.json](durum.json).

Oturum kesilirse: bu dosyayı ve `durum.json`'u oku, `node scripts/figma/<ad>.ts` ile yükü yeniden üret, sıradaki aşamadan sür.

## Aşamalar

| Aşama | İş | Durum |
|---|---|---|
| A | Figma'nın yeteneklerini denemek | Bitti |
| B | Belge betiği, değişkenler, yazı stilleri, ikonlar | Bitti |
| C | Pilot: Button, Text, Card, AnswerOption, FeedbackBar, SafeAreaScreen | Bitti |
| D | Kalan bileşenler, belge ve notlarıyla | 138 bileşen kümesi ve 142 belge sayfası kuruldu |
| E | Animasyonlar, temel sayfalar, Guidelines dosyaları, örnek ekranlar | Sürüyor. 16 Tofy hareketi, 3 amblem ve Guidelines dosyaları hazır |
| F | Bağımsız denetim, yayın için kullanıcıya haber | |

Pilottan sonra durulmaz: kullanıcı 29 Aralık'ta "Figma plugin'inin her şeyi yapmasına izin veriyorum. Onay istemene gerek yok" dedi. Kütüphaneyi yine kendisi yayımlar.

## Yöntem

1. Betik depoyu okur ve bir **yük** üretir: Figma'da çalışacak kod ile veri. Kod en çok 50.000 karakterdir, sınırı `scripts/figma/yuk.ts` denetler.
2. Yük SVG olarak `upload_assets` ile geçici sayfaya konur. Bir `use_figma` isteği 100 KB'ı geçemez, veri geçer. SVG'deki grup adı Figma'ya harfi harfine gelir.
3. `scripts/figma/calistir/yukleyici.js` yükü okur, çalıştırır ve düğümünü siler.
4. Kod yeniden çalışınca var olanı bulur, yalnızca değişeni yazar. Listede olmayanı silmez, adını söyler.

## Kararlar

- **Katmanlar:** `1 Ham`, `2 …`, `3 Bileşen`. 1 ve 3 yayımlanmaz, hiçbir seçicide çıkmaz.
- **Modlar:** yalnızca Açık ve Koyu. Yüksek kontrast aktarılmaz.
- **Çocuk ve yetişkin:** mod yoktur. Değişkende çocuk değeri durur, yetişkininki açıklamada yazar. Yazı stillerinde ikisi de vardır (`question/child`, `question/adult`).
- **Kod adı:** yayımlanan paketin adıdır, `var(--tg-…)`. Ham token'ın kodda adı yoktur, kaynaktaki yolu yazılır.
- **Gölge stili yoktur.** Yükseklik renkle anlatılır.
- **`4 Hesap` koleksiyonu:** Figma iki değişkeni toplayamaz. `iç pay + çizgi` gibi değerler burada durur, formülü açıklamada yazar. `olculen/…` adlı olanın token'ı yoktur: kabın ya da ekranın genişliğinden çıkar.
- **Ölçü nasıl bağlanır:** bileşen, her token'a ayrı bir değer verilerek üç kez çizilir. Ekrana hangi sayının geldiği hangi token'ın kullanıldığını söyler. Renk iki temada da ayrıca karşılaştırılır.
- **Dar ve geniş hâl:** her örnek kendi kabının içinde çizilir. Yerleşimi, boşluğu ya da yazı boyu değişen bileşende `kap=narrow` ve `kap=wide` vardır.
- **İçteki bileşen:** görünüşü en çok tutan varyantın kopyasıdır. Kümesinden ayrılan renk ve köşe kopyanın üstüne yazılır. Hiçbir varyant tutmuyorsa kendi katmanlarıyla çizilir.
- **Seçmeli parça:** aç kapa özelliğinin adı `prop?` olur. Verilmeyince kendi yazısı görünen prop seçmeli değildir, örneği o yazıdır.
- **Yuva:** `ReactNode` alan prop bir slottur. Örneğin yuvasındaki yazı dıştaki bileşenin özelliğine bağlanamaz, o yüzden böyle bir kopya kendi katmanlarıyla kurulur (AudioPlayer içindeki kart).
- **Çizim ve resim:** Tofy, amblem ve damga oranıyla büyür. Resmin oranı kilitlidir, eni değişince boyu da değişir.
- **Birleşim sınırı:** bir kümede en çok 120 varyant kurulur. Başka bileşenin içinde geçen hâller `scripts/figma/ek.json` ile eklenir.
- **Görünüşü değiştirmeyen prop** (`animated`, `delayed`, `required` gibi) sağ panele çıkmaz, notta yazar.
- **Belge sayfası:** kâğıt 1200, içi 1056 px'tir. Bileşen sayfasını `belge.ts`, temel sayfayı `sayfa.ts`, ekranı `ekran.ts` üretir. Üçü de `belge-sablon.ts`'teki tek şablonu kullanır.
- **Temel sayfa:** Storybook'un çizdiği sayfa bölüm bölüm okunur, içindeki bileşenler kopya olur. Metin, derlenmiş sayfadaki kelimelerle karşılaştırılır; eksik kelime varsa betik durur.
- **Örnek ekran:** kendi cihazının boyunda ve belgesinin yanında durur. Cihazın boyu token değildir.
- **Kod bloğu:** tek yazıdır, `helper` stilindedir ve renklendirilmez. Böylece seçilip kopyalanır.
- **Kare dizisi:** Tofy'nin hareketi saniyede 12 karelik tek bir resimdir. Her kare bu resmin bir gözünü gösterir ve HOLD ile sırası gelince görünür. Kareleri `kareler.ts` hazırlar.
- **Tek tonlu merdiven:** İlkeler sayfasındaki sıralama açık temada sarı, koyuda mordur. Figma'da iki temada da aynı mor ton kullanılır, çünkü tek değişken iki ayrı rolü taşıyamaz.
- **Karşılaştırma:** ölçüler kurulumda, görüntüler `scripts/figma/gorsel.ts` ile denetlenir.

## Denemelerin sonucu (29 Aralık 2026)

| Denenen | Sonuç |
|---|---|
| Fontlar | Atkinson Hyperlegible Next ve Baloo 2 Figma'da var |
| Gizli değişken | Çalışıyor: boş kapsam, yayımdan gizleme, açıklama, kod adı |
| Süre ve eğri değişkeni | Çalışıyor (`TIMING`, `EASING`). Kapsamı ayarlanamıyor |
| Yazı stili | Beş alanın beşi de değişkene bağlanıyor |
| Prototip geçişi | Basma, üstüne gelme, bırakma, gecikme ve özel eğri çalışıyor. Süre yalnızca sayı kabul ediyor |
| HOLD keyframe | Çalışıyor. Eğri değişkene bağlanabiliyor |
| Not (Dev Mode) | Çalışıyor, 20.000 karakter kabul etti. Kod kutusunun dili yazılmalı ve kod en sonda durmalı |
| Slot | Çalışıyor |

## Figma'da yapılamayan

| İstenen | Neden olmuyor | Yerine |
|---|---|---|
| `ALL_SCOPES` 0 | Figma süre ve eğri değişkeninde kapsam değiştirmeyi reddediyor: "Cannot set scopes on this variable type" | Bu 201 değişken öyle kalır, kalanında 0 |
| Prototipte süreyi değişkene bağlamak | Alan yalnızca sayı kabul ediyor | Değer token'dan yazılır, token'ın adı notta durur |
| Satır aralığını oran token'ına bağlamak | Figma değişkeni piksel okuyor | `boyut × oran` piksel değişkeni. Hesabı ve oran token'ı açıklamadadır |
| Dev Mode'a bağlantı eklemek (`addDevResourceAsync`) | Araç desteklemiyor | Storybook bağlantıları notta ve bileşenin belge bağlantısında |
| `transition` ve `typography` türü | Figma'da birleşik değişken yok | Hareket üç değişken, yazı beş değişken ve bir stil |
| Boyu `inherit` olan kesirli satır | Figma satır boyunu tam piksele yuvarlar (23,4 → 24) | Satır başına en çok 0,6 px fark kalır |
| Eşit enli rakam | Figma'da `tabular-nums` açılamıyor | Saat ve sayı 1-7 px farklı durur, kutusu aynıdır |
| `text-wrap: balance` | Figma'da yok | Uzun başlık ve açıklama başka yerden bölünebilir |
| Yazının altındaki çizgiyi değişkene bağlamak | Alan yalnızca sayı kabul ediyor | Değer token'dan yazılır |
| Markalar sayfası | Baştan sona Kerte ve Pırpır'ı anlatıyor, deneme markaları Figma'ya aktarılmaz | Storybook'ta durur |
| VisuallyHidden | Ekranda görünmez, çizilecek bir şeyi yok | Kuralı erişilebilirlik sayfasında ve Guidelines'ta durur |
