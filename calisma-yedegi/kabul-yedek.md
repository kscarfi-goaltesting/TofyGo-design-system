# Kabul listesi

Kullanıcının 23-24 Aralık 2026'da yazdığı istekler. İş, bu listenin ve [görev dosyasının](BRIEF.md) her maddesi uçtan uca denenince biter. Sonuç sütunu yalnızca gerçekten çalıştırılan denemeden sonra doldurulur.

## Yetki

- DUR noktaları kalktı. Kararları ben veririm, yapılamayanlar en sonda raporlanır.
- Depo herkese açık. Kitap ve Storybook GitHub Pages'te yayınlanabilir. `main` dalına doğrudan yazılır.
- Paket kaydına (npm ya da başka) yayın istenmedi. Paketler bu depoda durur.

## İstekler

| No | İstek | Nasıl denenecek | Sonuç |
|---|---|---|---|
| 1 | Eksiksiz bir değişken sistemi. Her şey token'a bağlı, token ile yönetiliyor, büyüyebilir | Ham değer tarayıcısı 0 bulgu. `ref.passport.500` değişince web, native, Storybook ve Figma çıktısı birlikte değişiyor | |
| 2 | Leeward'daki bütün bileşenler, ayrıca gereken diğerleri. Token yapısında Leeward incelenmiş | Kapsam denetimi: 53 Leeward adı ve 120 bileşenlik matris (115'i görev dosyasından, 5'i ek) | |
| 3 | React ve React Native'de eksiksiz kütüphane. Kod blokları hazır ve sorunsuz | Belgedeki her kod bloğu derleniyor. Paketler boş web ve native projeye kuruluyor | |
| 4 | Responsive hata yok | 320, 390, 600, 840, 1280, 1920 px ve %200 yazıda taşma 0 | |
| 5 | Erişilebilirlik ve renk körlüğü sorunu yok | axe açık ve koyuda her hikâyede 0 ihlal; iki yüksek kontrast modu ve yetişkin kitlesi genel görünümde, durum hikâyelerinde ve altı ekranda. Gri ton ve üç renk körlüğü benzetiminde durumlar ayrılıyor | |
| 6 | Dark mode | Her hikâye koyu modda. Kontrast çözücü bütün çiftlerde geçiyor | |
| 7 | TofyGo'nun kurumsal kimliği. Uymayan hiçbir şey yok | Marka denetçisi ve lint kuralları: gölge, gradyan, kırmızı, ince ikon, yasak kelime 0 | |
| 8 | Animasyonlar ve karakterler arayüzün içinde. Duolingo gibi eğlenceli. Duolingo'nun tasarım sistemi karşılaştırılmış | Oynanabilir soru akışı. `docs/benchmark-duolingo.md` bütün sistemi kapsıyor | |
| 9 | Bütün animasyonların çalışan SVG ve Lottie dosyası var | Her dosya oynatıcıda açılıyor, beş karesi iskeletle karşılaştırılıyor | |
| 10 | Animasyon kuralları kodlarıyla birlikte sistemde | Hareket sayfası: eğri, süre, kopyalanan kod | |
| 11 | Bileşen animasyonları, bütün sürümler ve boylar | Her bileşen sayfasında çeşit tablosu ve hareket bölümü | |
| 12 | Boylar bütün kütüphanede tutarlı | Aynı boydaki kontroller piksel piksel aynı yükseklikte | |
| 13 | Tasarım dili ödül alacak düzeyde | Ekran görüntüsüyle bağımsız tasarım eleştirisi, bulgular giderildi | |
| 14 | Web'de ve mobilde sorunsuz | Aynı hikâyeler iki kütüphaneyle çalışıyor. Android ve iOS simülatöründe açılıyor | |
| 15 | Do ve Don't, UX ve geliştirici belgesi kusursuz, görselli ve herkesin anlayacağı dilde | Her sayfada 11 bölüm, en az üç doğru-yanlış çifti, gerçek bileşenle | |
| 16 | Bileşen ve ikon mikro etkileşimleri. Kolay kullanım | Durum anlatan ikonlar canlı. Kod tek tıkla kopyalanıyor | |
| 17 | Performanslı, yükleme süresini artırmıyor | Boyut sınırları `pnpm verify` içinde | |
| 18 | Solar ikonları. Yetmediğinde Solar gibi ikon üreten bir düzen | `pnpm icons:new` ve denetleyicisi örnek ikonla deneniyor | |
| 19 | GitBook düzeninde kitap ve Storybook aynı sitede açık | Pages adresi açılıyor, bağlantılar kırık değil | |
| 20 | Kendi testlerimden sonra uçtan uca son deneme ve rapor | Bu tablo dolu | |

## Kaynak bağlantılar

- Marka demosu: `demo.goaltesting.bee2.ai`. Aynı içerik marka deposundan okunur.
- Leeward: `kscarfi/leeward-design-system`. Yapısı alınır, görünümü alınmaz.
- Solar: `480-Design/Solar-Icon-Set`. Çizimler CC BY 4.0 lisanslı `@iconify-json/solar` paketinden gelir.
