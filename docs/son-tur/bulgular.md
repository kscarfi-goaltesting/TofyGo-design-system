# Bulgular

Son turun kusur defteri. Her satır önce ölçüldü, sonra düzeltildi. Aynı hata birden çok yerdeyse tek satırda durur ve ortak parçada çözülür.

- **Nerede:** bileşen, sayfa ya da dosya.
- **Nasıl görülür:** kusuru yeniden görmenin en kısa yolu.
- **Durum:** `açık`, `düzeltildi` (yanında yakalayan denetim), `bugün yok` (bu tur başlamadan kapanmış).

## Görev dosyasındaki bilinen kusurlar

| No | Nerede | Ne oluyor | Nasıl görülür | Durum |
|---|---|---|---|---|
| 1 | `CLAUDE.md`, `docs/BRIEF.md`, matris, kararlar | Faz ve durma noktası kuralı taşıyor, bileşen matrisinde `phase` alanı var | `git grep -nE "DUR [0-9]\|Faz [0-9]\|phase"` | düzeltildi: `CLAUDE.md`, `docs/BRIEF.md` ve matris. Güncel belgelerin kalanı temizleniyor |
| 2 | `pnpm verify`, `taze` | Üretilen dosyalar eskiydi | `node scripts/verify.ts --only taze` | bugün yok, 25 Aralık'ta geçti |
| 3 | `pnpm verify`, `tip` | `apps/kitap` kaynağı depoda yoktu | `node scripts/verify.ts --only tip` | bugün yok, kaynak `apps/kitap/src` içinde |
| 4 | `.github/workflows` | Siteyi yayınlayan iş akışı yoktu | Actions, "Denetim ve yayın" | bugün yok, `denetim.yml` her push'ta yayınlıyor |
| 5 | Görsel karşılaştırma | Referans görüntüleri yoktu | `gorsel-referans` dalı | bugün yok, 1008 görüntü duruyor; yeni görünümle yenilenecek |
| 6 | `docs/kabul-listesi.md` | Sonuç sütunu boştu | Dosyanın kendisi | bugün yok; kırmızı ve faz satırları yenilenecek |
| 7 | Cevap ekranı, web, 375 × 667 px, %200 yazı | Seçilen şıkkın "Not yet" etiketi ekranın üstünden kesiliyor | `ekranlar-cevap--default`, alt sıradan bir şık seç | düzeltildi. Yakalayan: `SafeAreaScreen` testi "basılan şık çubuk gelince bütünüyle görünür kalır" |
| 8 | Cevap ekranı, native, 375 × 667 px | Alt sıradaki şıkkın kelimesi geri bildirim çubuğunun altında kalıyor, sayfa kaymıyor | Native önizlemede aynı ekran | düzeltildi, aynı test iki platformda. Cihazda henüz bakılmadı |
| 9 | Yan yana şıklar | Durum yazısı çıkınca kelimeler kayıyordu | Dört şık, 375 ve 390 px, %100 ve %200 yazı | bugün yok, kayma 0 px ölçüldü |
| 10 | Soru, cevap ve pasaport ekranı, 1280 px | İçerik üstte dar bir sütunda, ekranın yarısı boş | `ekranlar-soru--default`, 1280 × 800 px | açık |
| 11 | "Ses ve titreşim" sayfası | Kopyalanan kodda dosya yolu çıkıyor | Sayfadaki kod örneği | açık |
| 12 | Aynı sayfa | İlk ses grubunun başlığı görünmüyor | "Tahta" grubu | açık |

## Turun başında bulunanlar

| No | Nerede | Ne oluyor | Nasıl görülür | Durum |
|---|---|---|---|---|
| 13 | `packages/` | Bileşen kodu markanın adını, çizimini ve renk adlarını taşıyor | `git grep -il tofy packages/ \| wc -l` | düzeltildi. Yakalayan: `packages/brand/test/neutral.test.ts` ve `leak.test.ts` |
| 14 | Titreşim | `onHaptic` çağrılıyor, titreşimi çalan kod yok | Uygulama tarafında bağdaştırıcı ara | açık |
| 15 | Konuşma | `mic-on` ile kayıt aynı anda başlıyor, `mic-off` duyulmuyor | `SpeakButton` zaman çizgisi | açık |
| 16 | Şehir kutlaması | `city-done` ile `tofy-jump` 20 ms arayla üst üste çalıyor | `Celebration` zaman çizgisi | açık |
| 17 | Görev kutlaması | Damganın kâğıda bastığı anda titreşim yok | `Celebration` zaman çizgisi | açık |
| 18 | Şehir kutlaması, web, 390 px | Damga, başlık kısa olunca küçülüyordu: kutu yazının genişliğini alıyordu | `celebration--city`, iki platform yan yana | düzeltildi, iki platformda aynı boy |
| 19 | Alanların sonuç satırı, iki platform | Mesaj iki satıra inince ikon satırların ortasında duruyordu | 200 px geniş alan, uzun mesaj | düzeltildi. Yakalayan: `danger.test.tsx`, iki pakette |
| 20 | Native kutular (Alert, Card, Toast, ActionBar, ReportCard) | Kırılım dış genişliğe bakıyordu, web iç genişliğe bakar: aynı kutuda iki ayrı düzen | Alert, 12 genişlikte yan yana | düzeltildi. Yakalayan: `at-least.test.tsx` |
| 21 | Native Checkbox | Çocuk ekranında `danger` verilince uyarmıyordu | `danger.test.tsx` | düzeltildi, kural bütün alanlarla ortak parçada |
| 22 | Native Toast | Uygulama süre verse de hata haberi kapanmıyordu | `Toast.test.tsx` | düzeltildi, web ile aynı kural |
| 23 | HiddenObject | Son nesne bulununca sıradaki soru gelmiyordu | `machine.test.ts` | düzeltildi |
| 24 | Word fit | Harf genişlikleri tek fontun sabitiydi, başka fontta kelime taşıyordu | Üç markayla `word-fit` testleri | düzeltildi, genişlikler markanın fontundan ölçülür |
| 25 | Bileşen belge sayfaları | Marka seçimi eklenince 120 belge sayfası derlemeden sessizce düştü. Yayına çıkmadı | `storybook/index.json` içinde `button--belge` ara | düzeltildi. Yakalayan: `scripts/build-site.ts`, belgesi olmayan bileşende durur |
| 26 | `scripts/audit.ts` | Denetçi öğeleri ortaya kaydırırken kapalı satırları açıyor, sonra "dört kırmızı buton var" diyordu | `swipe-actions--overview`, native | düzeltildi, renge kaydırmadan önce bakılır |
