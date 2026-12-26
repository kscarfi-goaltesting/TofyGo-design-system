## Son tur

[Son turun](SON-TUR.md) her isteği, bölüm sırasıyla. Denenemeyen parça satırında ve [raporda](rapor.md) yazılı.

### Bilinen kusurlar

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| Faz ve durma noktası dili kalkar, matristeki `phase` dahil | Kural dosyaları, kararlar ve belge taranır | ✅ Güncel dosyalarda yok. Yalnızca görev dosyası kendi metninde anıyor |
| Üretilen dosyalar kaynağıyla aynı | `node scripts/verify.ts --only taze` | ✅ Her gönderimde koşar |
| Kitabın kaynağı depoda, kitap ve site derlenir | `node scripts/verify.ts --only tip,kitap,site` | ✅ @@KITAP@@ |
| Siteyi yayınlayan iş akışı | "Denetim ve yayın" | ✅ @@YAYIN@@ |
| Görsel karşılaştırmanın referansı | `gorsel-referans` dalı | ✅ @@GORSEL@@ |
| 375 × 667'de `FeedbackBar` kartı örtmez, %200 yazı dahil | `node scripts/acceptance.ts --only cubuk` | ✅ Dokuz ayarda seçilen kart, kelimesi ve durum sözü görünür |
| Durum yazısı gelince kelimeler kaymaz | İki platformda `AnswerGroup` testi | ✅ Yazının yeri baştan ayrılır |
| 1280 px'te soru, cevap ve pasaport ekranı dolu | Ekranlar dört genişlikte, gözle | ✅ Geniş ekranın kendi düzeni var |
| Kopyalanan kodda dosya yolu çıkmaz | `node scripts/audit-docs.ts` | ✅ Yol görünen sayfa denetimi düşürür |
| Ses sayfasında bütün grup başlıkları görünür | Aynı denetim | ✅ @@SAYFA@@ sayfada başlık sırası doğru |

### Kırmızı danger

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| Yeni karar, eski yasak her yerden kalkar, tek ad `danger` | Kural dosyaları ve kod taranır | ✅ [0014](decisions/0014-kirmizi-danger.md). `critical` adı kodda yok |
| Dört modda değer ve kontrast | `contrast.json`, token testi | ✅ @@KONTRAST@@ ölçümün içinde |
| Eylem, hata ve mesaj bileşenleri | Her birinin danger hikâyesi, iki platform | ✅ Hepsinde var |
| Yalnızca yetişkinde; çocuğun yanlışı sarı kalır | İki platformda uyarı testi | ✅ Çocuk ekranında geliştirici uyarılır |
| İkon ve kelimeyle gelir, ne sileceğini söyler, odak güvenli seçenekte başlar, ekranda en çok bir dolu danger butonu | Denetçinin `danger` kuralı, `AlertDialog` testi, lint | ✅ Her hikâyede ve ekranda koşar |

### Mimari

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| Bağımlılık yalnızca aşağı gider | `packages/brand/test/layers.test.ts` | ✅ Ters yöndeki içe aktarma testi düşürür |
| Adlar iş söyler, marka söylemez | `packages/brand/test/neutral.test.ts` | ✅ `packages/` içinde marka adı yok |
| Marka tek klasör, eksik değer derlemeyi durdurur | `packages/brand/test/`: eksik ya da kontrastı yetmeyen her değer denenir | ✅ Neyin eksik olduğu adıyla yazılır |
| Karakteri olmayan markada bileşen eksik görünmez | Kerte'nin bütün hikâyeleri, `pnpm verify` içindeki boş marka adımı | ✅ @@BOSMARKA@@ |
| Her marka kendi çıktısını üretir, 15 KB sınırı marka başına | `pnpm size`, marka paketleri | ✅ TofyGo 13,2 KB, Kerte ve Pırpır 13,1 KB |
| Kullanılmayan token kalmaz | `used.test.ts`, `packages/tokens` | ✅ Okunmayan token testi düşürür |
| İki deneme markası, bileşen kodunda fark yok | Markaları ekleyen iki commit | ✅ Yalnızca `brands/kerte` ve `brands/pirpir` eklendi |
| Bütün örnek ekranlar üç markada; dört mod, erişilebilirlik ve taşma | `node scripts/verify.ts --only marka-axe`, `acceptance.ts --only markalar` | ✅ @@MARKALAR@@ |
| Sızıntı testi | `packages/brand/test/leak.test.ts` ve paketleme | ✅ Kerte ve Pırpır paketlerinde TofyGo'nun adı, rengi, çizimi ve sesi yok |
| Dönüşümden önceki ve sonraki TofyGo aynı | İlk sürüm ile bugünkü derleme aynı bilgisayarda karşılaştırılır | @@DONUSUM@@ |
| `pnpm marka:yeni`, araç çubuğunda marka seçimi | `new.test.ts`, derlenen sitede tıklama | ✅ Kılavuzdaki sıra testte baştan sona koşar |
| Token bağı yedi türde | `packages/tokens/test/reach.test.ts`, `packages/brand/test/feel-reach.test.ts` | ✅ Değişen değer onu kullanan her yere ulaşır, başka yere değmez |

### Bileşenler

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| Her bileşen için karne satırı | [Karne](son-tur/bilesen-karnesi.md), `node scripts/tables.ts` | ✅ @@BILESEN@@ satır, boş hücre yok |
| Hikâyesi olmayan durum düşürür | `node scripts/verify.ts --only belge` | ✅ Sözleşmedeki her durum hikâyede aranır |
| Hap biçim, bütün boy, çeşit ve durumda | 20 bileşenin hikâyeleri, `node scripts/tables.ts` | ✅ [0017](decisions/0017-hap-bicim.md). Pırpır baştan sona hap |
| Galeri listeleri eşleştirilir | [Karşılaştırma](son-tur/galeri-karsilastirmasi.md) | ✅ 20 bileşen eklendi. İki siteyi bu ortamın ağı açmıyor, birincisinin açık kaynaklı verisi okundu |
| Android ve iPhone simülatöründe çalışır | "Native" iş akışı | @@TELEFON@@ |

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
| Görüntü, ses ve titreşim tek zaman çizgisinden, hedef 25 ms | `node scripts/acceptance.ts --only studyo` ve zaman çizgisi testleri | ✅ @@SES@@ |
| Aynı anda tek efekt, öncelik sırası | `packages/player` testleri, iki platformda akış testi | ✅ Üst üste binen efekt testi düşürür |
| Konuşma akışının sekiz adımı | `SpeakButton`, Konuşma ekranı, çekirdeğin konuşma testleri | ✅ Gerçek mikrofonla denenmedi |
| Üç kanal ayrı, kapalı başlar, dene butonu, sessiz moda saygı | `SoundSettings`, `SoundWelcome` testleri | ✅ Sessiz mod gerçek telefonda denenmedi |
| 54 sesin eşleşmesi | [Tablo](son-tur/ses-eslesmesi.md), kaynaktan üretilir | ✅ Boş satır yok |
| `.m4a` dosyaları iOS, Android ve tarayıcılarda açılır | Üç tarayıcı motoru, emülatör ve simülatör | @@SESDOSYA@@ |
| Müzik: başlat, durdur, geçiş, kelimede 12 dB kıs, arka planda sus | Müzik oynatıcısının testleri | ✅ Kesintisiz döngü gerçek telefonda dinlenmedi |
| Klon kendi sesini takar ya da sessiz kalır | Pırpır kendi sesiyle, Kerte sessiz | ✅ İkisi de bütün testlerden geçer |
| Ses ve titreşim stüdyosu | Belgedeki "Ses ve titreşim" sayfası | ✅ 42 an aynı eksende oynar |
| On dakikalık deneme kartı | [Kart](son-tur/titresim-deneme-karti.md) | ✅ Hazır, siz deneyeceksiniz |

### Dokümantasyon ve README

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| İlk ekranda canlı örnek ve ne zaman kullanılacağı | `acceptance.ts --only ilkekran` | ✅ @@BILESEN@@ sayfada, telefon ve masaüstünde |
| Parça ve ölçü çizimi, durum tablosu, doğru ve yanlış, gerçek ekran, iki platformun kodu | `acceptance.ts --only parcalar,olculer,sayfalar` | ✅ @@BELGE@@ |
| Token izi, iki yönlü | `acceptance.ts --only iz` | ✅ Parçadan ham değere, token'dan bileşenlere |
| Atomik harita koddan üretilir | `acceptance.ts --only harita` | ✅ @@HARITA@@ |
| "Yeni marka çıkarma" kılavuzu, üç marka yan yana | [Kılavuz](../kitap/baslangic/yeni-marka.md) | ✅ Adımları test uygular |
| Kod örnekleri boş projede çalışır, testte derlenir | Kurulum denemesi, `apps/kitap/test/kod.test.ts` | ✅ @@ORNEKLER@@ |
| `AGENTS.md`, `llms.txt` ve MCP aynı bilgiyi verir | `node scripts/ai.ts --check` | ✅ Üçü aynı kaynaktan üretilir |
| README: gerçek görsel, bir dakikada başlangıç, üretilen sayılar | `node scripts/readme.ts --check`, GitHub'da gözle | @@README@@ |

### Canlıya çıkış ve bitiş

| İstek | Nasıl denenir | Sonuç |
|---|---|---|
| Kapılar geçmeden yayın yok, altlıkta sürüm ve commit | "Denetim ve yayın", `node scripts/live.ts` | ✅ @@CANLI@@ |
| GitHub sürümü, paketler boş web ve telefon projesinde | "Sürüm" iş akışı, `pnpm test:install` | ✅ @@KURULUM@@ |
| Bütün adımlar, eşik gevşetilmeden, aynı commit'te | `pnpm verify`, GitHub'da | @@KAPILAR@@ |
| Boyut sınırları korunur, aşan yazılır | `pnpm size` | ⚠️ Dokuz sınırın hepsi tutuyor. Stil payı bileşen başına 0,43 KB'tan 0,44 KB'a çıktı, ölçümü [0018](decisions/0018-boyut-butcesi.md) içinde |
| Görsel ve deneyim önerileri | [`/oneriler/`](https://kscarfi-goaltesting.github.io/TofyGo-design-system/oneriler/) | @@ONERILER@@ |
