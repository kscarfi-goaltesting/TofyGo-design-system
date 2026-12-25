# Kabul listesi

Kullanıcının 23-24 Aralık 2026'da yazdığı istekler. İş, bu listenin ve [görev dosyasının](BRIEF.md) her maddesi uçtan uca denenince biter. Sonuç sütunu yalnızca gerçekten çalıştırılan denemeden sonra doldurulur.

## Yetki

- DUR noktaları kalktı. Kararları ben veririm, yapılamayanlar en sonda raporlanır.
- Depo herkese açık. Kitap ve Storybook GitHub Pages'te yayınlanabilir. `main` dalına doğrudan yazılır.
- Paket kaydına (npm ya da başka) yayın istenmedi. Paketler bu depoda durur.

## İstekler

| No | İstek | Nasıl denenecek | Sonuç |
|---|---|---|---|
| 1 | Eksiksiz bir değişken sistemi. Her şey token'a bağlı, token ile yönetiliyor, büyüyebilir | Ham değer tarayıcısı 0 bulgu. `ref.passport.500` değişince web, native, Storybook ve Figma çıktısı birlikte değişiyor | ✅ 1920 token, üç katman, sekiz mod. Ham değer taraması 0. Tek satır değişince CSS, native, Figma ve Storybook birlikte değişti |
| 2 | Leeward'daki bütün bileşenler, ayrıca gereken diğerleri. Token yapısında Leeward incelenmiş | Kapsam denetimi: 53 Leeward adı ve 120 bileşenlik matris (115'i görev dosyasından, 5'i ek) | ✅ 53'ün hepsi var. 120 bileşen: web'de 117, native'de 119. Leeward'ın 12 bankacılık kalıbı bilerek alınmadı |
| 3 | React ve React Native'de eksiksiz kütüphane. Kod blokları hazır ve sorunsuz | Belgedeki her kod bloğu derleniyor. Paketler boş web ve native projeye kuruluyor | ✅ Paketler boş Vite, Expo ve düz React Native projesine kuruldu. Web'de 117, telefonda 119 örnek ve soru ekranı kurulan paketin tipleriyle derlendi; soru ekranı web'de oynandı. Kitaptaki 309 tam kod kutusu da derlendi |
| 4 | Responsive hata yok | 320, 390, 600, 840, 1280, 1920 px ve %200 yazıda taşma 0 | ✅ 629 web ve 637 native hikâyede taşma, kesilen ve bölünen kelime 0. Uzun metin, boş veri ve 99 öğede 500 deneme temiz |
| 5 | Erişilebilirlik ve renk körlüğü sorunu yok | axe açık ve koyuda her hikâyede 0 ihlal; iki yüksek kontrast modu ve yetişkin kitlesi genel görünümde, durum hikâyelerinde ve altı ekranda. Gri ton ve üç renk körlüğü benzetiminde durumlar ayrılıyor | ✅ axe dört renk modunda her hikâyede ve 143 belge sayfasında 0 ihlal. 3128 karşılaştırmada durumlar renksiz de ayrılıyor. Elle ekran okuyucu denenmedi |
| 6 | Dark mode | Her hikâye koyu modda. Kontrast çözücü bütün çiftlerde geçiyor | ✅ Her hikâye iki temada. 1010 kontrast ölçümü geçiyor |
| 7 | TofyGo'nun kurumsal kimliği. Uymayan hiçbir şey yok | Marka denetçisi ve lint kuralları: gölge, gradyan, token dışı kırmızı, ince ikon, yasak kelime 0 | ✅ Lint 0 bulgu: ham renk, gölge, gradyan, emoji ve yasak kelime her gönderimde aranıyor. Hata ve silme kırmızı değil, ince ikon eklenemiyor. Sekiz kuralın her biri bozuk örnekle sınandı |
| 8 | Animasyonlar ve karakterler arayüzün içinde. Duolingo gibi eğlenceli. Duolingo'nun tasarım sistemi karşılaştırılmış | Oynanabilir soru akışı. `docs/benchmark-duolingo.md` bütün sistemi kapsıyor | ✅ Altı ekran iki platformda 384 adımda oynandı. [Karşılaştırma](benchmark-duolingo.md) bütün sistemi kapsıyor |
| 9 | Bütün animasyonların çalışan SVG ve Lottie dosyası var | Her dosya oynatıcıda açılıyor, beş karesi iskeletle karşılaştırılıyor | ✅ 16 hareket ve 3 pati hareketi, Lottie ve SVG. 9.624 an iskeletle karşılaştırıldı, en çok 226 piksel fark |
| 10 | Animasyon kuralları kodlarıyla birlikte sistemde | Hareket sayfası: eğri, süre, kopyalanan kod | ✅ Hareket sayfası: dört eğri, süre bütçesi, dokuz tarif. Kodlar tek tıkla kopyalanıyor |
| 11 | Bileşen animasyonları, bütün sürümler ve boylar | Her bileşen sayfasında çeşit tablosu ve hareket bölümü | ✅ 120 bileşen sayfasının hepsinde çeşit tablosu ve hareket bölümü var |
| 12 | Boylar bütün kütüphanede tutarlı | Aynı boydaki kontroller piksel piksel aynı yükseklikte | ✅ 96 ölçüm: 32, 40, 48, 56 ve 64 px, iki platformda aynı |
| 13 | Tasarım dili ödül alacak düzeyde | Ekran görüntüsüyle bağımsız tasarım eleştirisi, bulgular giderildi | ⚠️ Yapay zekâ eleştirmeni 10 üzerinden 7 verdi, 12 bulgusu işlendi. İnsan tasarımcı bakmadı, ödül düzeyi ölçülmedi |
| 14 | Web'de ve mobilde sorunsuz | Aynı hikâyeler iki kütüphaneyle çalışıyor. Android ve iOS simülatöründe açılıyor | ⚠️ Aynı hikâyeler iki kütüphaneyle çalışıyor. Android emülatöründe 636 hikâye hatasız, 14 dokunma senaryosu geçti. iPhone simülatöründe 636 hikâyenin 472'si çizildi, hepsi hatasız; 14 senaryonun 9'u geçti, düşen beşi düzeltildi ama orada yeniden koşmadı. Gerçek telefon denenmedi |
| 15 | Do ve Don't, UX ve geliştirici belgesi kusursuz, görselli ve herkesin anlayacağı dilde | Her sayfada 11 bölüm, en az üç doğru-yanlış çifti, gerçek bileşenle | ✅ 120 sayfada 11 bölüm, 378 doğru-yanlış çifti, 758 numaralı parça |
| 16 | Bileşen ve ikon mikro etkileşimleri. Kolay kullanım | Durum anlatan ikonlar canlı. Kod tek tıkla kopyalanıyor | ✅ 60 canlı ikon. 236 kod kutusu dosyanın aynısını kopyaladı |
| 17 | Performanslı, yükleme süresini artırmıyor | Boyut sınırları `pnpm verify` içinde | ⚠️ Button 4,4 KB, soru ekranı 29,4 KB. Bütün kütüphane 189,1 KB: görev dosyasının 110 KB hedefi tutmadı, sınır 190 KB |
| 18 | Solar ikonları. Yetmediğinde Solar gibi ikon üreten bir düzen | `pnpm icons:new` ve denetleyicisi örnek ikonla deneniyor | ✅ 225 ikon. `pnpm icons:new` örnek ikonla deneniyor, 36 test |
| 19 | GitBook düzeninde kitap ve Storybook aynı sitede açık | Pages adresi açılıyor, bağlantılar kırık değil | ✅ 187 sayfada kırık bağlantı 0. Yayındaki site tarayıcıda denendi: [koşu](https://github.com/kscarfi-goaltesting/TofyGo-design-system/actions/runs/51675351942) |
| 20 | Kendi testlerimden sonra uçtan uca son deneme ve rapor | Bu tablo dolu | ✅ Bu tablo ve [rapor](rapor.md) |

## Kaynak bağlantılar

- Marka demosu: `demo.goaltesting.bee2.ai`. Aynı içerik marka deposundan okunur.
- Leeward: `kscarfi/leeward-design-system`. Yapısı alınır, görünümü alınmaz.
- Solar: `480-Design/Solar-Icon-Set`. Çizimler CC BY 4.0 lisanslı `@iconify-json/solar` paketinden gelir.
