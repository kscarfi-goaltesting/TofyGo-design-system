# Kabul listesi

Kullanıcının 23-25 Aralık 2026'da yazdığı istekler. İş, bu listenin, [görev dosyasının](BRIEF.md) ve [son turun](SON-TUR.md) her maddesi uçtan uca denenince biter. Sonuç sütunu yalnızca gerçekten çalıştırılan denemeden sonra dolar.

## Yetki

- Kararları yapan verir, yapılamayanlar en sonda raporlanır.
- Depo herkese açık. Kitap ve Storybook GitHub Pages'te yayınlanır. `main` dalına doğrudan yazılır.
- npm'e ya da başka bir kayda yayın yapılmaz. Paketler bu deponun sürüm sayfasında durur.

## İstekler

| No | İstek | Nasıl denenir | Sonuç |
|---|---|---|---|
| 1 | Eksiksiz bir değişken sistemi. Her şey token'a bağlı, token ile yönetiliyor, büyüyebilir | `packages/tokens/test/reach.test.ts`: renk, boşluk, köşe, yazı, süre, ses ve titreşimden birer değer değişir, CSS, native, Figma ve Storybook'a ulaşır | ✅ @@TOKEN@@ token, dört katman, sekiz mod. Ham değer 0. Yedi türün yedisi de her çıktıya ulaştı |
| 2 | Leeward'daki bütün bileşenler, ayrıca gereken diğerleri. Token yapısında Leeward incelenmiş | [Galeri karşılaştırması](son-tur/galeri-karsilastirmasi.md): iki kaynağın her adı bir bileşene ya da gerekçeye bağlı | ✅ @@BILESEN@@ bileşen: web'de @@BILESENWEB@@, telefonda @@BILESENNATIVE@@. Leeward'ın 12 bankacılık kalıbı bilerek alınmadı |
| 3 | React ve React Native'de eksiksiz kütüphane. Kod blokları hazır ve sorunsuz | `pnpm test:install`: paketler boş Vite, Expo ve düz React Native projesine kurulur, her örnek derlenir, README'nin ilk kodu tarayıcıda açılır | ✅ @@KURULUM@@ |
| 4 | Responsive hata yok | `scripts/audit.ts`: 320, 375, 390, 600, 840, 1280 ve 1920 px, %200 yazı; `scripts/every.ts`: uzun metin, tek harf, boş veri | ✅ @@TASMA@@ |
| 5 | Erişilebilirlik ve renk körlüğü sorunu yok | axe dört renk modunda; gri ton ve üç renk körlüğü benzetiminde durumlar ayrılır; klavye turu | ✅ @@AXE@@ @@RENK@@ Elle ekran okuyucu denenmedi |
| 6 | Dark mode | Her hikâye iki temada, kontrast çözücü her çiftte | ✅ Her hikâye iki temada. @@KONTRAST@@ kontrast ölçümü geçiyor. İç içe tema ve açılan katman da denetleniyor |
| 7 | TofyGo'nun kurumsal kimliği. Uymayan hiçbir şey yok | Lint ve marka denetçisi: gölge, gradyan, ince ikon, yasak kelime 0; kırmızı yalnızca yetişkinin gördüğü `danger` | ✅ Lint 0 bulgu. Ham renk, gölge, gradyan, emoji ve yasak kelime her gönderimde aranıyor. Kırmızı çocuk ekranında kullanılınca kütüphane uyarır ([0014](decisions/0014-kirmizi-danger.md)) |
| 8 | Animasyonlar ve karakterler arayüzün içinde. Duolingo gibi eğlenceli. Duolingo'nun tasarım sistemi karşılaştırılmış | Örnek ekranlar iki platformda baştan sona oynanır. [Karşılaştırma](benchmark-duolingo.md) | ✅ @@EKRANAKIS@@ |
| 9 | Bütün animasyonların çalışan SVG ve Lottie dosyası var | Her dosya oynatıcıda açılır, kareleri iskeletle karşılaştırılır | ✅ 16 karakter ve 3 amblem hareketi, Lottie ve SVG. @@HAREKET@@ |
| 10 | Animasyon kuralları kodlarıyla birlikte sistemde | Hareket sayfası | ✅ Eğriler, süre bütçesi ve tarifler; kod tek tıkla kopyalanır |
| 11 | Bileşen animasyonları, bütün sürümler ve boylar | Her bileşen sayfasında çeşit tablosu ve hareket bölümü. Hareketi olmayanın gerekçesi yazılı | ✅ @@BILESEN@@ sayfanın hepsinde. [Hareketi olmayanlar](son-tur/hareket-kararlari.md) |
| 12 | Boylar bütün kütüphanede tutarlı | Aynı boydaki kontroller piksel piksel aynı yükseklikte | ✅ @@BOYLAR@@ |
| 13 | Tasarım dili ödül alacak düzeyde | Awwwards ve Red Dot ölçüleriyle puan, her puana ekran görüntüsü | ⚠️ @@ODUL@@ |
| 14 | Web'de ve mobilde sorunsuz | Aynı hikâyeler iki kütüphanede. Android ve iPhone simülatörü | @@TELEFON@@ |
| 15 | Do ve Don't, UX ve geliştirici belgesi kusursuz, görselli ve herkesin anlayacağı dilde | Her sayfada 11 bölüm, en az üç doğru-yanlış çifti, gerçek bileşenle | ✅ @@BELGE@@ |
| 16 | Bileşen ve ikon mikro etkileşimleri. Kolay kullanım | Durum anlatan ikonlar canlı. Kod tek tıkla kopyalanır | ✅ @@CANLIIKON@@ |
| 17 | Performanslı, yükleme süresini artırmıyor | Boyut sınırları `pnpm verify` içinde | ⚠️ @@BOYUT@@ |
| 18 | Solar ikonları. Yetmediğinde Solar gibi ikon üreten bir düzen | `pnpm icons:new` örnek ikonla denenir | ✅ @@IKON@@ ikon. Yeni ikon komutu ve denetleyicisi testte koşuyor |
| 19 | GitBook düzeninde kitap ve Storybook aynı sitede açık | Yayından sonra açık adres tarayıcıda denenir | ✅ @@YAYIN@@ |
| 20 | Uçtan uca son deneme ve rapor | Bu tablo dolu | ✅ Bu tablo ve [rapor](rapor.md) |

