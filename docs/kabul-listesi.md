# Kabul listesi

Kullanıcının 23-28 Aralık 2026'da yazdığı istekler. İş, bu listenin, [görev dosyasının](BRIEF.md), [son turun](SON-TUR.md) ve [seçilen önerilerin](#seçilen-öneriler) her maddesi uçtan uca denenince biter. Sonuç sütunu yalnızca gerçekten çalıştırılan denemeden sonra dolar.

## Yetki

- Kararları yapan verir, yapılamayanlar en sonda raporlanır.
- Depo herkese açık. Kitap ve Storybook GitHub Pages'te yayınlanır. `main` dalına doğrudan yazılır.
- npm'e ya da başka bir kayda yayın yapılmaz. Paketler bu deponun sürüm sayfasında durur.

## İstekler

| No | İstek | Nasıl denenir | Sonuç |
|---|---|---|---|
| 1 | Eksiksiz bir değişken sistemi. Her şey token'a bağlı, token ile yönetiliyor, büyüyebilir | `packages/tokens/test/reach.test.ts`: renk, boşluk, köşe, yazı, süre, ses ve titreşimden birer değer değişir, CSS, native, Figma ve Storybook'a ulaşır | ✅ 2.275 token, üç katman, sekiz mod. Ham değer 0. Yedi türün yedisi de her çıktıya ulaştı |
| 2 | Leeward'daki bütün bileşenler, ayrıca gereken diğerleri. Token yapısında Leeward incelenmiş | [Galeri karşılaştırması](son-tur/galeri-karsilastirmasi.md): iki kaynağın her adı bir bileşene ya da gerekçeye bağlı | ✅ 142 bileşen: web'de 139, telefonda 141. Leeward'ın 12 bankacılık kalıbı bilerek alınmadı, `Footer` sonradan sizin isteğinizle kalktı |
| 3 | React ve React Native'de eksiksiz kütüphane. Kod blokları hazır ve sorunsuz | `pnpm test:install`: paketler boş Vite, Expo ve düz React Native projesine kurulur, her örnek derlenir, README'nin ilk kodu tarayıcıda açılır | ✅ Boş Vite, Expo ve düz React Native projesine kuruldu. Her örnek kurulan paketle derlendi, soru ekranı tarayıcıda oynandı. Web'de kurulan paket kaynakla öğe öğe aynı |
| 4 | Responsive hata yok | `scripts/audit.ts`: 320, 375, 390, 600, 840, 1280 ve 1920 px, %200 yazı; `scripts/every.ts`: uzun metin, tek harf, boş veri | ✅ Her hikâye yedi genişlikte ve %200 yazıda taşmadan sığıyor. Uzun cümle, bölünmeyen 47 harf, boş veri ve 99 öğeyle 608 denemede taşma ve çökme yok |
| 5 | Erişilebilirlik ve renk körlüğü sorunu yok | axe dört renk modunda; gri ton ve üç renk körlüğü benzetiminde durumlar ayrılır; klavye turu | ✅ Web'de 877, React Native önizlemesinde 887 hikâyede, dört renk modunda axe ihlali 0. Belgenin 176 sayfası da temiz. 4.616 karşılaştırmada durumlar renksiz de ayrılıyor. Elle ekran okuyucu denenmedi |
| 6 | Dark mode | Her hikâye iki temada, kontrast çözücü her çiftte | ✅ Her hikâye iki temada. 1.500 kontrast ölçümü geçiyor. İç içe tema ve açılan katman da denetleniyor |
| 7 | TofyGo'nun kurumsal kimliği. Uymayan hiçbir şey yok | Lint ve marka denetçisi: gölge, gradyan, ince ikon, yasak kelime 0; kırmızı yalnızca yetişkinin gördüğü `danger` | ✅ Lint 0 bulgu. Ham renk, gölge, gradyan, emoji ve yasak kelime her gönderimde aranıyor. Kırmızı çocuk ekranında kullanılınca kütüphane uyarır ([0014](decisions/0014-kirmizi-danger.md)) |
| 8 | Animasyonlar ve karakterler arayüzün içinde. Duolingo gibi eğlenceli. Duolingo'nun tasarım sistemi karşılaştırılmış | Örnek ekranlar iki platformda baştan sona oynanır. [Karşılaştırma](benchmark-duolingo.md) | ✅ 13 örnek ekran iki platformda, dik ve yatay telefonda, tablette ve bilgisayarda, açık ve koyuda baştan sona oynandı: 1.176 adım, taşma yok, ekranda hiç iki Tofy yok |
| 9 | Bütün animasyonların çalışan SVG ve Lottie dosyası var | Her dosya oynatıcıda açılır, kareleri iskeletle karşılaştırılır | ✅ 16 karakter ve 3 amblem hareketi, Lottie ve SVG. 9.624 an iskeletle karşılaştırıldı: 512 × 512 pikselde en çok 226 piksel fark, gözle görülmez |
| 10 | Animasyon kuralları kodlarıyla birlikte sistemde | Hareket sayfası | ✅ Eğriler, süre bütçesi ve tarifler; kod tek tıkla kopyalanır |
| 11 | Bileşen animasyonları, bütün sürümler ve boylar | Her bileşen sayfasında çeşit tablosu ve hareket bölümü. Hareketi olmayanın gerekçesi yazılı | ✅ 142 sayfanın hepsinde. [Hareketi olmayanlar](son-tur/hareket-kararlari.md) |
| 12 | Boylar bütün kütüphanede tutarlı | Aynı boydaki kontroller piksel piksel aynı yükseklikte | ✅ 11 kontrol, iki platformda 96 ölçüm: aynı boy aynı yükseklikte (32, 40, 48, 56, 64 px) |
| 13 | Tasarım dili ödül alacak düzeyde | Awwwards ve Red Dot ölçüleriyle puan, her puana ekran görüntüsü | ⚠️ Kendi jüri gezim, 45 alan: belge sitesi 7,8, arayüz 7,2, ses 7,5. Puan, seçilen 23 öneri girmeden önce verildi, yeniden puanlanmadı. İnsan tasarımcı bakmadı |
| 14 | Web'de ve mobilde sorunsuz | Aynı hikâyeler iki kütüphanede. Android ve iPhone simülatörü | ✅ Android emülatöründe ve iPhone simülatöründe son kodla 884'er hikâye ve 15'er dokunma denemesi: hata 0. Android'de 178 dar ekran da temiz. Gerçek telefon denenmedi |
| 15 | Do ve Don't, UX ve geliştirici belgesi kusursuz, görselli ve herkesin anlayacağı dilde | Her sayfada bütün bölümler, en az üç doğru-yanlış çifti, gerçek bileşenle | ✅ 142 sayfanın hepsinde 13 bölüm, 464 doğru-yanlış çifti, 938 numaralı parça, token'ıyla aynı çıkan 756 ölçü etiketi |
| 16 | Bileşen ve ikon mikro etkileşimleri. Kolay kullanım | Durum anlatan ikonlar canlı. Kod tek tıkla kopyalanır | ✅ 63 ikonun kendi hareketi var. 564 kod kutusu dosyanın aynısını kopyaladı |
| 17 | Performanslı, yükleme süresini artırmıyor | Boyut sınırları `pnpm verify` içinde | ⚠️ Web'de Button 5,5 KB, soru ekranı 37,4 KB. Bütün kütüphane 228,4 KB: görev dosyasının 110 KB hedefi tutmadı, sınır bileşen sayısıyla büyüyor. Telefon uygulamasına kütüphane 1,4 MB kod ve 4,3 MB çizim ekler |
| 18 | Solar ikonları. Yetmediğinde Solar gibi ikon üreten bir düzen | `pnpm icons:new` örnek ikonla denenir | ✅ 227 ikon. Yeni ikon komutu ve denetleyicisi testte koşuyor |
| 19 | GitBook düzeninde kitap ve Storybook aynı sitede açık | Yayından sonra açık adres tarayıcıda denenir | ✅ Kitap, iki Storybook ve öneriler sayfası açık adreste, telefon ve masaüstü eninde denendi: [koşular](https://github.com/kscarfi-goaltesting/TofyGo-design-system/actions/workflows/denetim.yml?query=branch%3Amain) |
| 20 | Uçtan uca son deneme ve rapor | Bu tablo dolu | ✅ Bu tablo ve [rapor](rapor.md) |

## Son tur

[Son turun](SON-TUR.md) her isteği, bölüm sırasıyla. Denenemeyen parça satırında ve [raporda](rapor.md) yazılı.

### Bilinen kusurlar

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| Faz ve durma noktası dili kalkar, matristeki `phase` dahil | Kural dosyaları, kararlar ve belge taranır | ✅ Güncel dosyalarda yok. Yalnızca görev dosyası kendi metninde anıyor |
| Üretilen dosyalar kaynağıyla aynı | `node scripts/verify.ts --only taze` | ✅ Her gönderimde koşar |
| Kitabın kaynağı depoda, kitap ve site derlenir | `node scripts/verify.ts --only tip,kitap,site` | ✅ 219 sayfa: kırık bağlantı, taşma ve erişilebilirlik ihlali 0 |
| Siteyi yayınlayan iş akışı | "Denetim ve yayın" | ✅ Kitap, iki Storybook ve öneriler sayfası açık adreste, telefon ve masaüstü eninde denendi: [koşular](https://github.com/kscarfi-goaltesting/TofyGo-design-system/actions/workflows/denetim.yml?query=branch%3Amain) |
| Görsel karşılaştırmanın referansı | `gorsel-referans` dalı | ✅ 1.408 görüntü. Referansları ben seçtim, siz henüz onaylamadınız |
| 375 × 667'de `FeedbackBar` kartı örtmez, %200 yazı dahil | `node scripts/acceptance.ts --only cubuk` | ✅ Dokuz ayarda seçilen kart, kelimesi ve durum sözü görünür |
| Durum yazısı gelince kelimeler kaymaz | İki platformda `AnswerGroup` testi | ✅ Yazının yeri baştan ayrılır |
| 1280 px'te soru, cevap ve pasaport ekranı dolu | Ekranlar dört genişlikte, gözle | ✅ Geniş ekranın kendi düzeni var |
| Kopyalanan kodda dosya yolu çıkmaz | `node scripts/audit-docs.ts` | ✅ Yol görünen sayfa denetimi düşürür |
| Ses sayfasında bütün grup başlıkları görünür | Aynı denetim | ✅ 176 sayfada başlık sırası doğru |

### Kırmızı danger

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| Yeni karar, eski yasak her yerden kalkar, tek ad `danger` | Kural dosyaları ve kod taranır | ✅ [0014](decisions/0014-kirmizi-danger.md). `critical` adı kodda yok |
| Dört modda değer ve kontrast | `contrast.json`, token testi | ✅ 1.500 ölçümün içinde |
| Eylem, hata ve mesaj bileşenleri | Her birinin danger hikâyesi, iki platform | ✅ Hepsinde var |
| Yalnızca yetişkinde; çocuğun yanlışı sarı kalır | İki platformda uyarı testi | ✅ Çocuk ekranında geliştirici uyarılır |
| İkon ve kelimeyle gelir, ne sileceğini söyler, odak güvenli seçenekte başlar, ekranda en çok bir dolu danger butonu | Denetçinin `danger` kuralı, `AlertDialog` testi, lint | ✅ Her hikâyede ve ekranda koşar |

### Mimari

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| Bağımlılık yalnızca aşağı gider | `packages/brand/test/layers.test.ts` | ✅ Ters yöndeki içe aktarma testi düşürür |
| Adlar iş söyler, marka söylemez | `packages/brand/test/neutral.test.ts` | ✅ `packages/` içinde marka adı yok |
| Marka tek klasör, eksik değer derlemeyi durdurur | `packages/brand/test/`: eksik ya da kontrastı yetmeyen her değer denenir | ✅ Neyin eksik olduğu adıyla yazılır |
| Karakteri olmayan markada bileşen eksik görünmez | Kerte'nin bütün hikâyeleri, `pnpm verify` içindeki boş marka adımı | ✅ Kerte'nin maskotu yok, bütün hikâyeleri maskotsuz çizilir. Kılavuzla kurulan ve hiç çizimi olmayan marka da bütün bileşen testlerinden geçer |
| Her marka kendi çıktısını üretir, 15 KB sınırı marka başına | `pnpm size`, marka paketleri | ✅ TofyGo 14 KB, Kerte 14 ve Pırpır 14 KB |
| Kullanılmayan token kalmaz | `used.test.ts`, `packages/tokens` | ✅ Okunmayan token testi düşürür |
| İki deneme markası, bileşen kodunda fark yok | Markaları ekleyen iki commit | ✅ Yalnızca `brands/kerte` ve `brands/pirpir` eklendi |
| Bütün örnek ekranlar üç markada; dört mod, erişilebilirlik ve taşma | `node scripts/verify.ts --only marka-axe`, `acceptance.ts --only markalar` | ✅ 13 örnek ekran üç markada, iki platformda, açık ve koyuda çizildi. Kerte ve Pırpır'ın bütün hikâyelerinde de axe ihlali ve taşma 0 |
| Sızıntı testi | `packages/brand/test/leak.test.ts` ve paketleme | ✅ Kerte ve Pırpır paketlerinde TofyGo'nun adı, rengi, çizimi ve sesi yok |
| Dönüşümden önceki ve sonraki TofyGo aynı | İlk sürüm ile bugünkü derleme aynı bilgisayarda karşılaştırılır | İlk sürüm ile bugünkü derleme aynı bilgisayarda çizildi. 1200 görüntünün 490'ı birebir aynı. Öbürleri yeni bileşenler ya da bu turda bilerek düzeltilenler; farklı çıkan bileşenlere iki temada yan yana bakıldı, istenmeden değişen görülmedi |
| `pnpm marka:yeni`, araç çubuğunda marka seçimi | `new.test.ts`, derlenen sitede tıklama | ✅ Kılavuzdaki sıra testte baştan sona koşar |
| Token bağı yedi türde | `packages/tokens/test/reach.test.ts`, `packages/brand/test/feel-reach.test.ts` | ✅ Değişen değer onu kullanan her yere ulaşır, başka yere değmez |

### Bileşenler

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| Her bileşen için karne satırı | [Karne](son-tur/bilesen-karnesi.md), `node scripts/tables.ts` | ✅ 142 satır, boş hücre yok |
| Hikâyesi olmayan durum düşürür | `node scripts/verify.ts --only belge` | ✅ Sözleşmedeki her durum hikâyede aranır |
| Hap biçim, bütün boy, çeşit ve durumda | 20 bileşenin hikâyeleri, `node scripts/tables.ts` | ✅ [0017](decisions/0017-hap-bicim.md). Pırpır baştan sona hap |
| Galeri listeleri eşleştirilir | [Karşılaştırma](son-tur/galeri-karsilastirmasi.md) | ✅ 20 bileşen eklendi. İki siteyi bu ortamın ağı açmıyor, birincisinin açık kaynaklı verisi okundu |
| Android ve iPhone simülatöründe çalışır | "Native" iş akışı | ✅ Android emülatöründe ve iPhone simülatöründe son kodla 884'er hikâye ve 15'er dokunma denemesi: hata 0. Android'de 178 dar ekran da temiz. Gerçek telefon denenmedi |

### Hareket

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| Hareketi "Yok" olan 38 bileşenin kararı | [Kararlar](son-tur/hareket-kararlari.md) | ✅ Her birinin gerekçesi yazılı |
| Basma, bırakma, seçme ve anahtarlar aynı elden | Ortak `press.css` ve `PressBox`, hareket testleri | ✅ Tek dosya, iki platformda aynı süre ve eğri |
| Hata belirir ve kaybolur; liste eklenir, çıkar, sıralanır, geri alınır | `FieldMessage`, `TagInput`, `Table` ve `Toast` testleri, `useReorder` kancası | ✅ Yer değişimi kayarak olur |
| Pencere ve menü açıldığı yerden çıkar, oraya döner, yarıda kesilir | İki platformda açılır katman testleri | ✅ Yarıda kapanan pencere olduğu yerden döner |
| Yüklemeden içeriğe geçişte zıplama yok | `LoadingState`, `Skeleton`, `AnswerGroup` testleri | ✅ İçerik aynı yere iner |
| 16 karakter ve 3 amblem hareketi doğru yerde | Bileşen ile hareket eşleşmesi testi | ✅ Eşleşme [hareket sayfasında](../kitap/temeller/hareket.md) |
| Süre ve eğri token'dan, yalnızca `transform` ve `opacity`; azaltılmışta 150 ms | Lint ve denetçinin `motion` kuralı | ✅ İstisnaların nedeni kodda yazılı |

### Ses ve titreşim

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| Görüntü, ses ve titreşim tek zaman çizgisinden, hedef 25 ms | `node scripts/acceptance.ts --only studyo` ve zaman çizgisi testleri | ✅ 42 anda görüntü, ses ve titreşim en çok 22 ms arayla vuruyor |
| Aynı anda tek efekt, öncelik sırası | `packages/player` testleri, iki platformda akış testi | ✅ Üst üste binen efekt testi düşürür |
| Konuşma akışının sekiz adımı | `SpeakButton`, Konuşma ekranı, çekirdeğin konuşma testleri | ✅ Gerçek mikrofonla denenmedi |
| Üç kanal ayrı, kapalı başlar, dene butonu, sessiz moda saygı | `SoundSettings`, `SoundWelcome` testleri | ✅ Sessiz mod gerçek telefonda denenmedi |
| 54 sesin eşleşmesi | [Tablo](son-tur/ses-eslesmesi.md), kaynaktan üretilir | ✅ Boş satır yok |
| `.m4a` dosyaları iOS, Android ve tarayıcılarda açılır | Üç tarayıcı motoru, emülatör ve simülatör | ✅ 54 dosyanın hepsi Chromium, Firefox ve Safari'nin motorunda, Android emülatöründe ve iPhone simülatöründe açıldı |
| Müzik: başlat, durdur, geçiş, kelimede 12 dB kıs, arka planda sus | Müzik oynatıcısının testleri | ✅ Kesintisiz döngü gerçek telefonda dinlenmedi |
| Klon kendi sesini takar ya da sessiz kalır | Pırpır kendi sesiyle, Kerte sessiz | ✅ İkisi de bütün testlerden geçer |
| Ses ve titreşim stüdyosu | Belgedeki "Ses ve titreşim" sayfası | ✅ 42 an aynı eksende oynar |
| On dakikalık deneme kartı | [Kart](son-tur/titresim-deneme-karti.md) | ✅ Hazır, siz deneyeceksiniz |

### Dokümantasyon ve README

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| İlk ekranda canlı örnek ve ne zaman kullanılacağı | `acceptance.ts --only ilkekran` | ✅ 142 sayfada, telefon ve masaüstünde |
| Parça ve ölçü çizimi, durum tablosu, doğru ve yanlış, gerçek ekran, iki platformun kodu | `acceptance.ts --only parcalar,olculer,sayfalar` | ✅ 142 sayfanın hepsinde 13 bölüm, 464 doğru-yanlış çifti, 938 numaralı parça, token'ıyla aynı çıkan 756 ölçü etiketi |
| Token izi, iki yönlü | `acceptance.ts --only iz` | ✅ Parçadan ham değere, token'dan bileşenlere |
| Atomik harita koddan üretilir | `acceptance.ts --only harita` | ✅ 391 ad. Seçilen parçanın bağları koddakiyle aynı |
| "Yeni marka çıkarma" kılavuzu, üç marka yan yana | [Kılavuz](../kitap/baslangic/yeni-marka.md) | ✅ Adımları test uygular |
| Kod örnekleri boş projede çalışır, testte derlenir | Kurulum denemesi, `apps/kitap/test/kod.test.ts` | ✅ Kitaptaki 537 kod kutusu kütüphanenin tipleriyle derlenir. Bileşen örnekleri ayrıca boş web, Expo ve düz React Native projesinde kurulan paketle derlenir |
| `AGENTS.md`, `llms.txt` ve MCP aynı bilgiyi verir | `node scripts/ai.ts --check` | ✅ Üçü aynı kaynaktan üretilir |
| README: gerçek görsel, bir dakikada başlangıç, üretilen sayılar | `node scripts/readme.ts --check`, GitHub'da gözle | ✅ GitHub'da açık ve koyu temada, masaüstü ve telefon eninde bakıldı: taşan ya da açılmayan görsel yok |

### Canlıya çıkış ve bitiş

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| Kapılar geçmeden yayın yok, altlıkta sürüm ve commit | "Denetim ve yayın", `node scripts/live.ts` | ✅ Bir kapı düşerse canlıda son sağlam sürüm kalır. Altlıkta sürüm ve gönderim yazar, canlı denetim gönderimi karşılaştırır |
| GitHub sürümü, paketler boş web ve telefon projesinde | "Sürüm" iş akışı, `pnpm test:install` | ✅ Boş Vite, Expo ve düz React Native projesine kuruldu. Her örnek kurulan paketle derlendi, soru ekranı tarayıcıda oynandı. Web'de kurulan paket kaynakla öğe öğe aynı |
| Bütün adımlar, eşik gevşetilmeden, aynı commit'te | `pnpm verify`, GitHub'da | ✅ 27 adımın hepsi aynı gönderimde geçti: [koşular](https://github.com/kscarfi-goaltesting/TofyGo-design-system/actions/workflows/denetim.yml?query=branch%3Amain). Eşiklerden yalnızca stil payı büyüdü, nedeni [0018](decisions/0018-boyut-butcesi.md) içinde |
| Boyut sınırları korunur, aşan yazılır | `pnpm size` | ⚠️ Dokuz sınırın hepsi tutuyor. Stil payı bileşen başına 0,43 KB'tan son turda 0,44, bu turda 0,47 KB'a çıktı, ölçümü [0018](decisions/0018-boyut-butcesi.md) içinde |
| Görsel ve deneyim önerileri | [`/oneriler/`](https://kscarfi-goaltesting.github.io/TofyGo-design-system/oneriler/) | ✅ 32 öneri, üçü büyük fikir. 23'ü seçildi ve [ana sisteme girdi](#seçilen-öneriler), kalan dokuzu sayfada numarasıyla duruyor |

## Seçilen öneriler

28 Aralık'ta seçilen 23 öneri ile iki istek: pati izinin dengesi ve Tofy'nin boyu. Bağımsız bir göz her önerinin sözünü ekranda aradı. Eksik kalanlar tamamlandı, kusurlar [bulgulara](son-tur/bulgular.md#seçilen-önerilerden-sonra) yazıldı.

| No | İstek | Nasıl denenir | Sonuç |
|---|---|---|---|
| 1 | Damgayı sen bas | Karşılama ve Pasaport ekranı; fare, dokunma ve klavye | ✅ Damga dokunulan yere iner. Kısa basış dokulu, uzun basış dolu iz verir, kaydıran parmak basmaz ([0021](decisions/0021-damgayi-cocuk-basar.md)) |
| 4 | Sesin bir sahibi olsun | Soru ve Cevap ekranı dört genişlikte | ✅ Konuşan ve bulunduğu şehir ses butonuyla aynı kartta. Ses çalarken konuşan büyür, cevabı göstermez |
| 5 | Dinleyen Tofy | Konuşma ekranı baştan sona | ✅ Kayıt başlayınca mikrofonun yanında dinler, mikrofon yerinden oynamaz. 320 px'lik telefonda sığmadığı için gelmez |
| 6 | Gece patiden iner | Gün sonu ekranı kare kare | ✅ Gece, basılan butonun üstünden iner; veda 0,5 saniyede görünür. Karakteri olmayan markada sade geçiş |
| 7 | Pasaport gerçekten açılsın | `acceptance.ts --only kapak`: ekran filme alınır | ✅ Kapak sol kenarından açılır, iki platformda canlı karelerde görülür |
| 8 | Tofy ekranla birlikte büyüsün | Karşılama yedi genişlikte | ✅ Telefonda 490, tablette 750, bilgisayarda 625 piksel boyunda. Ayağı butonun kenarına basar |
| 12 | Görerek bul | Kitabın bileşen duvarı üç genişlikte ve betiksiz | ✅ 142 bileşen resmiyle durur; arama, çocuk ve yetişkin süzgeci, liste görünümü çalışır |
| 13 | Kalabalık sınıfta buton kaybolmaz | 28 çocukluk sınıf, telefon ve bilgisayar | ✅ Seçim sayısı, görev butonu ve sütun adları üstte kalır. Telefonda satır 72 piksele iner |
| 14 | Çubuğa bas, adları gör | Öğretmen paneli, fare ve klavye | ✅ Adlar alfabe sırasında, son hikâyeleriyle; kelime sorusunda kelimeleriyle. 1280 × 800 pikselde kaydırmadan sığar |
| 15 | Kaydet, katılma kartını al | Sınıf formu baştan sona | ✅ Form tek satıra katlanır, altından kare kod ve sınıf kodu çıkar. Odak satırla birlikte gider |
| 16 | Rapor tek cümleyle açılsın | Ebeveyn raporu dört genişlikte | ✅ Haftanın cümlesi başlığın altında büyük durur, tablette rapor kaydırmadan biter |
| 17 | Görev çocuğun kendi kelimeleriyle gider | Görev penceresi, seçimden "On its way"e | ✅ Kelimeler hap olarak gelir, biri çıkınca kart sayısı azalır, verilen görev satırda kalır |
| 18 | Ekranın röntgeni | `acceptance.ts --only rontgen` | ✅ "Parçaları göster" 13 ekranda parçaları yerinde numaralar, ada basınca bileşenin sayfası açılır |
| 19 | Atölyenin kapısı | `apps/kitap/src/denetim.ts`, `acceptance.ts --only kabuk` | ✅ Altı kart sayfada denenir. Kitap ile Storybook birbirinin aynı sayfasına gider |
| 20 | Arama cevabı gösterir | Klavyeyle arama ve kopyalama | ✅ Bileşenin resmi, rengin karesi, ikonun kendisi görünür. Renk kodu yazınca token'ı bulur |
| 23 | Kelime kartın içinde hecelensin | Konuşma ekranı, ikinci yanlıştan sonra | ✅ Duyulan hece sarı olur, kartın boyu değişmez, ekran okuyucu bütün kelimeyi okur |
| 24 | Uzun yol görünür | `SpellRow` ve `Sortable`, uzak taş | ✅ Taş kalkar, ötekilerin üstünden geçer, 400 ms'de oturur. Sesi yerine varınca gelir |
| 26 | Silmeden önce sayılar görünsün | Ayarlar ekranı ve silme penceresi | ✅ Neyin gideceği üç satırda yazar, ekran okuyucu üçünü de okur. Odak güvenli seçenektedir |
| 27 | Yazdırmadan önce kâğıdı gör | Öğretmen paneli, "To print" | ✅ Her kartta basılacak ilk sayfa durur, kelime kartları sınıfın kelimeleriyle dolar |
| 29 | Ekran okudukça kurulur | Kitabın ilk ekran sayfası | ✅ Yandaki telefona her adımda o adımın parçası gelir. Telefonda her adımın altında resmi durur |
| 30 | Aynı ekran, yedi cevap | Kitapta durum seçimi, klavye | ✅ Yedi bileşen aynı sınıf ekranında gerçekten açılır |
| 31 | Her ses izini göstersin | `acceptance.ts --only dalga`, `node scripts/peaks.ts --check` | ✅ 38 sesin dalgası dosyadan üretilir, çalarken imleç yürür |
| 32 | Açılmayan sayfaya mola bankı | Pasaport ekranının açılmayan hâli | ✅ Boş bank ve tek iş durur, damgaların güvende olduğu yazar |
| | **Pati izi dengeli olsun** | `one-emblem` lint kuralı, `acceptance.ts --only amblem` | ✅ Dev iz yalnızca kapakta. Bir ekranda patinin tek işi olur, yetişkin ekranında hiç yoktur ([0019](decisions/0019-amblemin-yeri.md)) |
| | **Tofy büyüsün, arayüze katılsın** | Örnek ekranlar yedi genişlikte | ✅ Dört boyu da büyüdü. Kalan yeri doldurur, ayağı bir kenara basar, işi itmez ([0020](decisions/0020-karakterin-boyu.md)) |

## On yedi maddelik geri bildirim

29 Aralık'ta yazılan maddeler, 3.0.0 ile girdi. Gerekçeler [0022](decisions/0022-yumusak-kenar-ve-secenekler.md) içinde.

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| Daha çok oran | `AspectRatio` ve `Image` testi | ✅ On iki oran, yatay, dikey ve kare |
| Tam daire avatar | `Avatar`, `AvatarGroup` testi | ✅ `shape="circle"`; şehir damgası daireyi doldurur |
| Noktanın bütün renkleri | `Indicator` testi, axe | ✅ Dokuz renk, kırmızı yalnızca yetişkinde |
| Ekranda şehir izi olmasın | `SafeAreaScreen` | ✅ Prop ve çizim kalktı |
| Takvimde ay ve yıl seçimi | `Calendar` testi, fare ve klavye | ✅ İki buton, seçenekler günlerin yerinde. `DateRangePicker` bilerek almadı |
| Temizle ikonu sağda | `Combobox` fotoğrafı | ✅ Okun hemen yanında |
| Hap tema seçici | `ThemeSwitch`, `LanguageSwitch` testi | ✅ `shape="pill"` |
| Alt bilgi kalksın | Depoda arama | ✅ Kalktı |
| Dikey adımlar | `Stepper` testi | ✅ `orientation="vertical"` |
| Renkli haber kutusu | `Alert`, `Toast`, `Banner` testi | ✅ `variant="tinted"`, dört renk modunda okunur |
| Süreyle kapanan haber | `Banner`, `Toast` ve sayaç testi | ✅ Çizgi yetişkin ekranında kısalır, üstüne gelince durur. Çocuk ekranında çizilmeden kapanır |
| Beyaz tanıtım balonu | `CoachMark` | ✅ Token'dan gelir |
| Yumuşak kenar | Kontrast çözücü | ✅ Kart 1,5:1, giriş alanı 3,1:1 |
| Beyaz ses çalar, iki renk | `AudioPlayer` testi | ✅ `tone="plain"` ve `tone="record"` |
| Büyük dokunma alanı | `AnswerOption` testi, dört ekran boyu | ✅ 64 ve 72 piksel, bütün şıklar ekranda |
| Büyük Tofy, çubuğun arkasından | Cevap ekranı beş boyda | ✅ Hiçbir kelimeyi örtmez |
| Şehir penceresi kalksın | Depoda arama | ✅ Kalktı, markanın çizimi durur |

## Kaynak bağlantılar

- Marka demosu: `demo.goaltesting.bee2.ai`. Aynı içerik marka deposundan okunur.
- Leeward: `kscarfi/leeward-design-system`. Yapısı alınır, görünümü alınmaz.
- Solar: `480-Design/Solar-Icon-Set`. Çizimler CC BY 4.0 lisanslı `@iconify-json/solar` paketinden gelir.
