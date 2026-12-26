# Son tur kabul satırları (taslak; ✅ kanıtlı, ◐ kısmen, ○ açık)
Biçim: no | istek | kanıt | durum

## 0 Çalışma biçimi
0.1 | main'e doğrudan, canlı | CI koşusu | ○ son commit
0.2 | bulgular.md yazıldı, tekrar yakalayan test | docs/son-tur/bulgular.md | ◐ 11,12,14-17 kapanacak
0.3 | değişen her şey web+native, açık+koyu, 375x667, 390x844, 768, 1280 gözle | föyler + ekran taraması | ○
0.4 | denenemeyenler ayrı liste | rapor.md | ○

## 1 Bilinen kusurlar (11 satır)
1.1 faz/DUR dili yok (matristeki phase dahil) | grep | ◐ rapor.md, ilerleme.md, kabul-listesi.md kaldı
1.2 taze geçer | verify taze | ○
1.3 tip geçer, kitap kaynağı depoda | verify tip,kitap,site | ○ yeniden
1.4 yayın iş akışı | denetim.yml | ✅
1.5 görsel referans üretilir | gorsel-referans dalı | ○ sonunda yenile
1.6 kabul listesi dolu | docs/kabul-listesi.md | ○ sonunda
1.7 375x667 FeedbackBar örtmez, %200 dahil | acceptance cubuk | ○ yeniden
1.8 durum yazısı yeri baştan ayrılır | AnswerGroup testi | ✅ yeniden koş
1.9 1280 soru/cevap/pasaport düzeni | ekran taraması | ✅ gözle; yeniden
1.10 örnek kodda dosya yolu yok, denetim düşürür | audit-docs | ○ denetim yazılacak/yeniden bak
1.11 ses sayfası ilk başlık görünür | audit-docs/göz | ○ yeni Sound.tsx

## 2 Danger
2.1 yeni karar, eski yasak kalkar (CLAUDE, AGENTS, DESIGN, BRIEF, kabul, yazım, matris, belge, lint, denetçi, MCP) | 0014 | ◐ kabul listesi 7. satır, MCP üretilecek
2.2 critical adı yok | grep | ✅ yeniden
2.3 dört mod, contrast.json | token testi | ✅
2.4 eylem bileşenleri: Button, IconButton, Link, DropdownMenu, ContextMenu, SwipeActions, ActionBar, onay penceresi | hikâye+test | ◐ AlertDialog yeni
2.5 hata: form alanları, Checkbox, CheckboxGroup, RadioGroup, Fieldset, FileUpload | hikâye | ✅ yeniden
2.6 mesaj: Alert, Banner, Toast, Badge, ProgressBar | hikâye | ✅
2.7 ikon+kelime, ne sileceğini söyler, odak güvenli, geri al, tek dolu danger, titreme yok | audit danger kuralı, lint | ○ yeniden
2.8 child içinde uyarı | test | ✅

## 3 Mimari
3.1 katman yönü denetimi | brand/test/layers | ✅
3.2 adlar iş söyler, eski ad yok | neutral.test | ✅
3.3 brands/tofygo tek klasör, şema, eksikte durur ve söyler | check.ts, new.test | ✅
3.4 karakter, yükleme işareti, boş ekran yuvası; maskotsuzda eksik görünmez | Kerte görüntüsü | ◐ göz
3.5 marka başına CSS/native; 15 KB marka başına; kullanılmayan pakete girmez | pack + boyut | ○
3.6 kullanılmayan/çift token temiz | used.test | ◐ CSS'te kullanılmayan değişkenler
3.7 iki deneme markası | brands/kerte, brands/pirpir | ✅ göz
3.8 packages/ içinde bileşen farkı yok | git diff: marka eklenen commit | ○ commit düzeni: markalar ayrı commit
3.9 on ekran üç markada yan yana; dört mod, erişilebilirlik, taşma üçünde | audit --every-mode ×3 | ○
3.10 sızıntı testi | leak.test + pack | ◐ pack ile
3.11 dönüşüm öncesi/sonrası TofyGo aynı | gorsel karşılaştırma | ◐ celebration farkı
3.12 pnpm marka:yeni; araç çubuğunda marka | new.test; canlıda tıkla | ◐
3.13 token bağı: renk, boşluk, köşe, yazı, süre, ses, titreşim | reach.test 7 tür | ◐ ses+titreşim

## 4 Bileşenler
4.1 karne 140 satır | bilesen-karnesi.md | ○
4.2 hikâyesi olmayan durum düşürür | checkStates | ✅
4.3 hap biçim listesi, marka seçer, iç köşe, odak, iskelet, iki satır | tables.ts 20 hap; Pırpır | ◐ 768, koyu 1280
4.4 galeri eşleştirme | galeri-karsilastirmasi.md | ✅
4.5 güçlü adaylar | 20 bileşen | ◐
4.6 Android+iOS simülatörü, native-kanit biter | iki koşu | ○ yeni kodla

## 5 Hareket
5.1 38 karar | hareket-kararlari.md | ◐ ajan
5.2 aynı el: basma, bırakma, seçme, anahtar | press testi | ◐
5.3 hata belirir/kaybolur; liste ekle/çıkar/sırala/geri al | ajan | ◐
5.4 pencere açıldığı yerden; yarıda kesilir | ajan | ◐
5.5 yüklemeden içeriğe zıplama yok | ajan | ◐
5.6 16+3 hareket doğru yerde | tablo | ◐
5.7 süre token, transform/opacity | audit motion | ○

## 6 Ses ve titreşim
6.1 bir an → görüntü+ses+titreşim tek çizgide | recorder testi | ◐ ajan
6.2 <25 ms, titreşim önce | 0016 | ◐
6.3 Bluetooth beklenmez | belge | ◐
6.4 tek efekt, öncelik | test | ◐
6.5 yığılma yok; kaydırma/kendiliğinden titremez | test | ◐
6.6 titreşim dili tablosu (9 an) token | haptics.json | ◐
6.7 iOS/Android/Web kuralları | native kodu | ◐
6.8 ayrı paket, tek satır, ön yükleme, yeniden kullanım | player | ◐
6.9 0005 güncel | karar | ○ bak
6.10 konuşma 8 adım | speech.ts + SpeakButton + ekran | ◐ processing/noisy/offline
6.11 ayarlar: kapalı başlar, ilk açılış anı, üç kanal + dene, kelime bağımsız, sessiz mod | C2 | ○
6.12 54 ses eşleşmesi | ses-eslesmesi.md | ◐
6.13 m4a iOS/Android/tarayıcı açılır | native koşu + üç tarayıcı | ○ kanıt
6.14 müzik oynatıcı: başlat, durdur, geçiş, -12 dB, arka planda sus, kesintisiz biçim, istenince yüklenir | player/music | ◐
6.15 klon sesi / sessiz | Kerte, Pırpır | ◐
6.16 stüdyo sayfası | Sound.tsx | ◐
6.17 zaman çizgisi testi | recorder | ◐
6.18 on dakikalık deneme kartı | titresim-deneme-karti.md | ◐

## 7 Dokümantasyon
7.1 bileşen sayfası ilk ekran örnek+ne zaman | audit | ◐ ajan
7.2 parça, ölçü, tek bakışta tablo, doğru/yanlış, gerçek ekran, web+native yan yana, klavye/okuyucu, ses/titreşim | ajan | ◐
7.3 token izi iki yönlü | acceptance trace | ◐
7.4 atomik harita koddan | acceptance atlas | ◐
7.5 yeni marka kılavuzu + üç marka görseli | yeni-marka.md | ◐ görsel
7.6 çizimler gerçek bileşenden, 390'da okunur | ajan | ◐
7.7 kod örnekleri boş projede çalışır ve testte derlenir | install-test | ○
7.8 cümle kısa Türkçe, prop açıklaması adı tekrar etmez | check raw/docs | ◐
7.9 uzun sayfada yol | belge | ◐
7.10 AGENTS, llms, MCP aynı | ai.ts --check | ○

## 8 README
8.1..8.9 | README.md | ◐ GitHub'da bakılacak

## 9 Canlı
9.1 her push kapı + Pages | ✅ düzen
9.2 yayından sonra telefon+masaüstü: link, font, görsel, ses, koyu; altlıkta sürüm+commit | live.ts CI | ○
9.3 Sürüm + boş web/telefon kurulum + not | ○

## 10 Bitti ölçütleri 1-6 | ○

## 11 Öneriler | ○
