# TofyGo Design System: Claude Code görev dosyası

Bu dosya işin tek kaynağıdır. Her oturumun başında tamamını oku. İlk işin bu kuralların özetini depodaki `CLAUDE.md` dosyasına yazmak olsun.

## 1. Görev

TofyGo, 8 yaş ve üstü çocuklar için ücretsiz bir İngilizce uygulamasıdır. Çocuk, ebeveyn ve öğretmen aynı üründe farklı ekranlar görür.

Senden istenen, bu ürünün tasarım sistemi:

- React ve React Native için aynı isim ve prop'larla çalışan iki bileşen kütüphanesi
- İkisini de yöneten tek token kaynağı
- Tasarımcının, geliştiricinin ve ürün yöneticisinin tek başına anlayacağı bir Storybook
- Tofy'nin, ikonların ve bileşenlerin hareketleri; kodu ve dosyalarıyla birlikte

**Başarı ölçüsü:** Sistemi hiç görmemiş bir geliştirici, yalnızca Storybook'a bakarak 30 dakikada bir soru ekranı kurar. Ekran web'de ve telefonda çalışır, ham renk ya da ölçü içermez ve TofyGo'dan başka bir markaya benzemez.

"Kusursuz" sözünü duygu olarak değil, 14. bölümdeki kapıların tamamının geçmesi olarak oku.

## 2. Kurallar çatışırsa öncelik sırası

1. Çocuğun güvenliği ve erişilebilirlik
2. TofyGo marka kuralları
3. İki platformda aynı davranış
4. Performans
5. Görsel gösteriş
6. Leeward ya da Duolingo'da nasıl yapıldığı

Bir kural işi durduruyorsa sessizce dolanma. Hangi kural olduğunu yaz ve seçenek öner.

## 3. Kararlar

Aşağıdakiler varsayılandır. Faz 0'da kullanıcıya bir kez göster, itiraz yoksa uygula.

| Konu | Karar | Neden |
|---|---|---|
| Depo | `goal-testing-development/tofygo-design-system`, **özel** | Marka sitesi de şirket içi |
| Kütüphane yapısı | Web ve native ayrı kod; tip, davranış, metin ve token ortak | Tek kod React Native Web'e bağlanır; web'de anlamsal HTML ve hız kaybolur |
| Web davranış katmanı | Radix ya da React Aria; Faz 0'da ölçerek birini seç | Odak, klavye ve ekran okuyucu yeniden yazılmaz |
| Native hareket | Reanimated ve Gesture Handler | Arayüz iş parçacığında çalışır |
| Kitle | `child` ve `adult` iki yoğunluk modu | Çocuk ekranı ile öğretmen paneli aynı ölçüyü kullanamaz |
| Doküman dili | Türkçe metin, İngilizce kod ve prop adları | Ekip Türkçe okur |
| İkon | Solar **Bold**, ayrıca TofyGo'nun 19 kendi ikonu | Marka ince çizgi ikonu yasaklıyor |
| Kırmızı | Yok. Yanlış cevap "henüz değil", silme işlemi `critical` | Marka kuralı |
| Yayın | Özel paket kaydı. npm'e ya da herkese açık adrese onaysız çıkılmaz | Geri alınamaz |

**Kullanıcıya sor, tahmin etme:** Uygulama Expo mu, düz React Native mi, hangi sürümde? Paketler nereye yüklenecek?

## 4. Kaynaklar

Yazmaya başlamadan önce oku.

**Marka:** `goal-testing-development/tofygo-branding-website`, dal `ogretim-cizimi`. Bu depoyu yalnızca oku, değiştirme.

| Dosya | İçinde ne var |
|---|---|
| `site/ai/tr/tofygo-tasarim-sistemi-tr.md` | **Başlangıç noktan.** Ölçü, bileşen, durum, kontrast tablosu, arayüz promptları |
| `site/ai/tr/AGENTS.md` | Kodlama kuralları |
| `site/ai/tr/tofygo-marka-tr.md` | Kitabın tamamı |
| `site/ai/tr/tofygo-hareket-ses-tr.md` | Eğriler, süreler, ses seviyeleri |
| `site/ai/tr/tofygo-dil-tr.md` | Çocuk, ebeveyn ve öğretmen metinleri |
| `site/ai/tr/tofygo-ogretim-cizimi-tr.md` | Soru görsellerinin kuralları |
| `site/kit/` | Logo, ikon, Tofy, Lottie, ses, font, damga, renk değerleri |
| `kaynak/src/rig/` | Tofy'nin iskeleti, 16 hareketi ve Lottie üreticisi |

Demo sitesi (`demo.goaltesting.bee2.ai`) JavaScript ile çizilir; adresi okumak yerine depodaki dosyaları kullan. claude.ai'daki sunumu açamazsın; aynı kitap `site/kit/kitap/TofyGo-marka-kitabi-v6.pdf` dosyasındadır.

**Mimari örnek:** `kscarfi/leeward-design-system`. Şunları incele: `packages/tokens`, `docs/decisions/0001` ve `0005`, `docs/build-log.md`, `scripts/check-coverage.ts`, `Button.docs.md`, `AGENTS.md`. Yapıyı al, görünümü alma. Leeward sakin bir banka, TofyGo oyuncu bir yolculuk.

**Sürümler:** Hiçbir paketin sürümünü ezberden yazma. Kurmadan önce güncel sürüme ve eş bağımlılık aralığına bak, sonra sabitle.

## 5. Mimari

```text
packages/
  tokens/         Tek kaynak: DTCG JSON → CSS, TypeScript, React Native, Figma değişkenleri
  core/           Prop tipleri, durum makineleri, metin kuralları, hareket ve ses adları
  react/          Web bileşenleri
  react-native/   Native bileşenler
  icons/          Solar alt kümesi + TofyGo ikonları, iki platform için
  motion/         Tofy, iz ve ikon hareketleri: Lottie, SVG, duran kare, liste dosyası
  lint/           Ham değer, bilinmeyen token ve yasak kalıp kuralları
  mcp-server/     Yapay zekâ araçlarına bileşen ve kural bilgisi
apps/
  docs/           Ana Storybook (web)
  docs-native/    React Native bileşenleri, React Native Web ile; ana Storybook'a bağlanır
  mobile/         Gerçek cihazda çalışan Storybook ve örnek ekranlar
```

- Bir bileşenin prop tipi `core` içinde bir kez yazılır, iki kütüphane de onu uygular. Platforma özgü prop'lar ayrı ve belgeli durur.
- Tarayıcıdaki React Native Web görünümü, native'in çalıştığının kanıtı değildir. Kanıt simülatör ya da cihazdır. Ortamında simülatör yoksa bunu açıkça yaz.

## 6. Token sistemi

Biçim: DTCG 2025.10. Önek: `--tg-`.

| Katman | Örnek | Kim kullanır |
|---|---|---|
| Ham | `ref.passport.500`, `ref.space.4` | Yalnızca anlamsal katman |
| Anlamsal | `fill.primary.default`, `text.on-primary`, `border.control` | Bileşenler ve uygulamalar |
| Bileşen | `button.height.lg`, `answer-option.fill.correct` | Yalnızca o bileşen |

- **Kapsam:** renk, yazı, boşluk, boyut, köşe, kenarlık, katman sırası, kırılım noktası, opaklık, hareket (süre, eğri, gecikme), ses, titreşim. Kodda bunlardan birinin elle yazılmış hâli hatadır.
- **Roller:** `primary`, `secondary`, `neutral`, `correct`, `not-yet`, `info`, `accent`, `critical`, `inverse`.
- **Yoğunluklar:** `default`, `strong`, `subtle`, `subtlest` ve üstüne gelen metin için `on-*`.
- **Modlar:** tema (`light`, `dark`, `auto`) × kitle (`child`, `adult`) × kontrast (`normal`, `high`). Bileşen kodu hangi modda olduğunu bilmez.
- **Web:** `data-theme`, `data-audience`, `data-contrast`. İç içe kullanılabilir, en yakın olan kazanır.
- **Native:** aynı adlarla `ThemeProvider` ve `useTokens()`. CSS değişkeni olmadığı için bileşen tokenı hook'tan okur.
- **Gölge tokenı yok.** Yükseklik renkle anlatılır: `surface.canvas`, `surface.default`, `surface.raised`, `surface.overlay`.
- **Kontrast çözücü:** Gerekli her metin, zemin, kenar ve odak çiftini her modda ölçer. Bir çift geçmezse derleme durur. Düzeltmeyi kendisi önerir, marka rengini sessizce değiştirmez.
- **Tek satır kuralı:** `passport.500` değişince iki kütüphane, Storybook ve Figma çıktısı birlikte değişmeli. Bunu testle kanıtla.

## 7. Renk, koyu mod ve renk körlüğü

Değerler `site/kit/degerler/TofyGo-degerler.json` içindedir. Ölçülmüş ve çözülmesi gereken sorunlar:

| Bugünkü değer | Oran | Yapılacak |
|---|---|---|
| Şık, giriş alanı ve sessiz buton kenarı `#D7CBF7`, beyazda | 1,52:1 | Etkileşimli kenar en az 3:1. Başlangıç önerisi `#8E74C4` (beyazda 3,86). `#D7CBF7` yalnızca ayırıcı çizgide kalır |
| "Henüz değil" kenarı `#FFD966`, `#FFECB3` üstünde | 1,16:1 | Durumu kenar rengi taşımasın: ikon, kelime ve en az 3:1 bir kenar |
| "Doğru" kenarı `#57B269`, `#C8F0D0` üstünde | 2,11:1 | Kenar `#2F6B3B` (5,12) |
| Passport `#8350DA`, Night Train `#3A2462` üstünde | 2,56:1 | Koyu modda çubuk, anahtar ve odak için kullanılmaz |

**Koyu mod:** Markanın bugün koyu arayüz paleti yok. Aşağıdaki öneriyle başla, DUR 2'de onay al:

- Yüzeyler: `#241640`, `#2F1D52`, `#3A2462`, `#4A3175`. Yükseldikçe açılır. Siyah ve gri yok.
- Ana buton: Dusk `#B596E9` zemin, Night Train metin (5,29:1).
- Kenar `#9C86CC`: dört yüzeyde de 3:1 üstünde.
- Açık modun renklerini ters çevirme. Sahne, damga ve Tofy'nin renkleri değişmez; yalnızca durdukları zemin değişir.

**Renk körlüğü:** Döteranopide açık yeşil `#C8F0D0` ile açık mercan `#FFD4CC` neredeyse aynı görünür. Oyun kartlarında renk süs olabilir, anlam taşıyamaz. Her durum gri tonda, protanopi, döteranopi ve tritanopi benzetiminde ikon, biçim ve kelimeyle ayırt edilir.

**Erişilebilirlik alt sınırı:** WCAG 2.2 AA. Ek olarak: dokunma 48 × 48 px, hedefler arası 8 px, en küçük yazı 15 px, gövde 18 px, %200 yazı boyutunda taşma yok, saniyede üçten fazla parlama yok. Her ses için görsel karşılık var.

## 8. Boyut ve responsive

Bütün kontroller aynı ölçeği kullanır. Aynı boydaki Button, TextField, Select ve SegmentedControl piksel piksel aynı yüksekliktedir; bunu test et.

| Boy | Yükseklik | Köşe | Nerede |
|---|---|---|---|
| `xs` | 32 | 12 | Yalnızca `adult`, masaüstü tablo ve araç çubuğu |
| `sm` | 40 | 14 | Kart içi, ikincil iş |
| `md` | 48 | 16 | Form varsayılanı |
| `lg` | 56 | 20 | Çocuk ekranının ana butonu, varsayılan |
| `xl` | 64 | 24 | Karşılama ve bitiş ekranı |

- `xs` ve `sm` görünür boyu küçük olsa da dokunma alanı 48 px kalır.
- Köşe, yüksekliğin yaklaşık %36'sıdır; 48 px'te giriş alanıyla aynı olsun diye 16'dır. Kart 24, etiket ve ilerleme tam yuvarlak.
- Bileşen ekrana değil, kendi kabına göre uyum sağlar: web'de container query, native'de `onLayout`.
- Şu genişliklerde test et: 320, 390, 600, 840, 1280, 1920. Yatay telefon ve iPad dahil. Yatay kaydırma hiçbirinde yok.
- Şu metinlerle test et: Türkçe uzun etiket, tek kelime, %200 yazı, boş veri, 99 öğe.
- Fareye ait hiçbir bilgi yalnızca üzerine gelince açılmaz.

## 9. Bileşenler

Her bileşen iki platformda da kullanılır. Aşağıda platformu yazılı olanlar dışında istisna yok. Faz 0'da bu listeyi bir matrise çevir: ad, web, native, kitle, boylar, durumlar, hareket.

**A. Leeward'daki 53 bileşenin tamamı:** Accordion, Alert, Avatar, AvatarGroup, Badge, Banner, Breadcrumbs, Button, Calendar, Card, Checkbox, CheckboxGroup, Chip, Combobox, DatePicker, Dialog, Divider, DropdownMenu, EmptyState, Fieldset, FileUpload, Heading, Icon, IconButton, Image, Indicator, Link, ListItem, NavigationBar, NumberInput, PageHeader, Pagination, Popover, ProgressBar, RadioGroup, SearchField, SegmentedControl, Select, Sheet, Skeleton, SkipLink, Slider, Spinner, Stack, Stepper, Switch, Table, Tabs, Text, TextField, Textarea, Toast, Tooltip.

Markaya uyması için değişenler:

- **Spinner:** Dönen halka yok. Aynı API, içinde sırayla dolan dört parmak. İlk 1 saniye hiçbir şey göstermez.
- **Skeleton:** Parlama efekti yok, sabit açık lila.
- **Tooltip:** Native'de bilgi butonu ve küçük panel.
- **Table:** Dar ekranda ve native'de kart listesi.
- **Breadcrumbs:** Native'de geri başlığı. **SkipLink:** yalnızca web.
- **FileUpload, dış bağlantı, hesap silme:** yalnızca `adult`. Çocuktan ad, okul, adres, telefon ya da fotoğraf istenmez.

**B. Leeward'ın 12 bankacılık kalıbı alınmaz.** İşi benzer olanlar TofyGo'ya çevrilir: tutar göstergesi → InkCounter, birikim hedefi → PawProgress, harcama dağılımı → ReportBars, işlem satırı → ActivityRow, alıcı satırı → ChildRow.

**C. Eksik genel bileşenler:** PasswordField, PinInput, TimePicker, TagInput, RangeSlider, ScrollArea, Carousel, Collapsible, ContextMenu, Toolbar, SideNavigation, SplitView, DescriptionList, AspectRatio, Grid, VisuallyHidden, LanguageSwitch, ThemeSwitch, AudioPlayer, VideoPlayer. Native için ayrıca: SafeAreaScreen, KeyboardAwareForm, PullToRefresh, SwipeActions.

**D. TofyGo'ya özgü:**

| Grup | Bileşenler |
|---|---|
| Soru | QuestionHeader, LearningImage, ProcessFrames, AnswerOption, AnswerGroup, FeedbackBar, HintButton, LessonProgress |
| Ses ve konuşma | AudioButton, SpeakButton, Waveform |
| Oyun | WordCard, FlashCard, MemoryTile, MatchPair, LetterTile, SpellRow, HiddenObject, GameCard |
| Yolculuk | PawProgress, Stamp, PassportPage, JourneyMap, CityWindow, VisitedDays, InkCounter |
| Tofy | TofyStage, SpeechBubble, Celebration, ScreenTransition |
| Durum | LoadingPaws, OfflineState, DayDone, ParentGate |
| Rapor | ReportCard, ReportBars, ChildRow, ActivityRow |

- **LearningImage:** Cümleyi görselin altında metin olarak gösterir. Alt metin cevabı söylemez.
- **AnswerOption:** İlk yanlışta doğru şık açılmaz. Sıra: yeniden dinle, ipucu, cevap.
- **TofyStage:** Ekranda aynı anda tek Tofy ve tek hareket olmasını kendisi sağlar.
- **PawProgress:** İlerleme geri gitmez, yüzde yazmaz.
- **ParentGate:** Mağaza, dış bağlantı ve ayarların önünde durur.

Listeyi tamamlamak için boş kabuk yazma. Bitmemiş bileşen dışa aktarılmaz.

## 10. Hareket, Tofy ve ses

**İmza:** Ağır kalkar, hızlı basar, iz bırakır.

| Eğri | Değer | Süre | Nerede |
|---|---|---|---|
| `lift` | `.3, 0, .2, 1` | 120-240 ms | Hazırlık, yükselme |
| `press` | `.6, 0, 1, .6` | 60-100 ms | Basış, damga |
| `settle` | `.2, 1.4, .4, 1` | 180-320 ms | Yalnızca konum, dönme, boyut |
| `flow` | `.45, 0, .2, 1` | 280-450 ms | Panel, ekran geçişi |

Bütçeler: basış 100 ms, ekran geçişi 280, doğru 900, henüz değil 1500, görev bitti 1900, şehir bitti 2800.

- Hareket hiçbir zaman dokunmayı bekletmez. Dokunuş onu yarıda keser, sonraki duruma geçer.
- Yalnızca `transform` ve `opacity` canlanır. Native'de JavaScript iş parçacığında hareket yok.
- Azaltılmış harekette son kare 150 ms'de belirir, başka bir şey oynamaz.
- Buton basınca yüzey 2 px iner ve bir ton koyulaşır. Gölge, dalga ve kabarık taban yok.
- Titreme, kırmızı parlama ve her doğru cevapta konfeti yok.

**Üç ayrı hareket türü, üç ayrı teknik:**

| Tür | Web | Native | Dosya |
|---|---|---|---|
| Bileşen (basış, açılma, geçiş) | CSS ya da WAAPI | Reanimated | Kod. Lottie üretilmez |
| İkon | SVG + CSS | `react-native-svg` + Reanimated | Kod, ayrıca canlı SVG |
| Tofy, damga, dört parmak, kutlama | Lottie ya da iskelet | Lottie | `.json`, `.lottie`, canlı `.svg`, duran `.svg` ve `.png` |

`react-native-svg` içindeki CSS ve SMIL animasyonlarını oynatmaz. Canlı SVG dosyası web ve belgeler içindir; native'de aynı hareket Reanimated ya da Lottie ile kurulur. Her Tofy hareketinin canlı SVG'si de üretilir, ama uygulamada oynatıcı olarak kullanılmaz.

**Hazır olan:** 16 Tofy hareketi Lottie olarak var. Sıkıştırılmış hâlleri 23-241 KB, toplam 1,6 MB. Bu yüzden:

1. Hiçbiri ilk yüklemeye girmez. Ekran ihtiyaç duyunca gelir, gelene kadar duran kare görünür.
2. `kaynak/src/rig/lottie.mjs` üreticisini iyileştir: gereksiz kareleri at, eğrileri sadeleştir. Hedef hareket başına 100 KB altı. Görünen fark olmadan inemiyorsan ölçümü yaz.
3. Web için ikinci yolu ölç: marka sitesindeki `site/js/tofy.js` bütün hareketleri 20 KB sıkıştırılmış kodla çiziyor. Lottie ile bellek, kare hızı ve boyutu karşılaştır, kararı belgele.
4. Tofy'yi yeniden çizme, rengini ve oranını değiştirme. Yeni hareket gerekiyorsa iskelet ve eklem sınırlarıyla kur.
5. Her hareketin liste dosyasında adı, süresi, döngüsü, boyutu, ne zaman kullanılacağı ve sesi yazar.
6. Her dosyayı oynatıcıda açan ve beş karesini iskeletin karesiyle karşılaştıran test yaz.

**Ses ve titreşim:** Bileşenler `onSound` ve `onHaptic` adlarını verir, varsayılan kapalıdır. İngilizce kelime çalarken efekt çalmaz.

## 11. İkonlar

- Solar'ın yalnızca **Bold** stilini kullan. Linear, Outline ve Broken markanın "ince çizgi ikon yok" kuralına takılır.
- Kaynak: `@iconify-json/solar`, lisans CC BY 4.0. 480 Design'ı `LICENSE-THIRD-PARTY.md` içinde an. npm'deki `solar-icon-set` paketi GPL-3.0 lisanslıdır, kullanma. Orijinal GitHub deposunda lisans dosyası yok.
- Bütün seti alma. İhtiyaç listesi çıkar, yaklaşık 150 ikonla başla, tek komutla ekle.
- TofyGo'nun kendi 19 ikonu (`site/kit/ikon/`) beceriler, oyunlar, pasaport ve mürekkep içindir. Solar karşılığıyla değiştirilmez. İki seti yan yana koy; ağırlık farkı görünüyorsa göster ve düzeltme öner.

**Eksik ikon üretimi:** `pnpm icons:new` komutu bir şablon açar. Kurallar: 24 × 24 ızgara, 2 birim pay, dolu leke, iç boşluk en az 1,5 birim, köşeler sürekli eğimli, tek renk `currentColor`. Denetleyici bu kuralları ölçer, ikonu 24 px'te en yakın 12 Solar ikonuyla yan yana basar. Onay kullanıcıdadır.

**Mikro etkileşim:** Her ikona hareket verme. Yalnızca bir durumu anlatanlar canlanır: dinle, yeniden, doğru, henüz değil, konuş, favori, aç-kapat, sekme seçimi, indirme. Süre en çok 420 ms, tek tur.

## 12. Duolingo karşılaştırması

Duolingo'nun hissini incele, görüntüsünü alma. Faz 0'da `docs/benchmark-duolingo.md` yaz: herkese açık kaynaklardan neyi neden yaptığı, bizim karşılığımız, almadığımız.

| Öğren | Alma |
|---|---|
| Dokunuşa anında cevap; renk, ses ve titreşimin birlikte gelmesi | Altı koyu kabarık buton |
| Karakterin öğrenciye tepki vermesi | Parlak yeşil, yuvarlak font, baykuş dili |
| Ekranda tek iş | Can, kalp, geri sayım |
| Kısa ve sık başarı anları | Seri kaybı, sıralama, lig |
| Ses ve hareketle tanınan marka | Suçlayan bildirim dili |

TofyGo'nun eğlencesi kendi dünyasından gelir: dev pati izi, parmaktan görünen şehir, pasaporta basılan damga, iz bırakan ekran geçişi, sırayla dolan dört parmak.

## 13. Dokümantasyon

**Storybook'un kendisi TofyGo gibi görünür.** Varsayılan Storybook teması kalmaz.

**Araç çubuğu:** tema, kitle, yüksek kontrast, renk körlüğü benzetimi, gri ton, azaltılmış hareket, yazı %100-200, dil TR/EN, web/native.

**Temel sayfalar:** Başlangıç (rolüne göre üç yol), İlkeler, Renk (canlı kontrast denetimi), Yazı, Boşluk ve boyut, Hareket (eğri oynatıcı, yavaş çekim), Tofy kütüphanesi, İkonlar (arama, kopyala), Ses, Dil, Erişilebilirlik, Koyu mod, Katkı.

**Her bileşen sayfasında, bu sırayla:**

1. Tek cümle: ne işe yarar. Altında canlı örnek
2. Ne zaman kullanılır, ne zaman kullanılmaz ve yerine ne kullanılır
3. Numaralı parça çizimi
4. Bütün çeşit, boy ve durumlar tek tabloda, canlı
5. **Doğru ve yanlış:** en az üç çift, gerçek bileşenle çizilmiş, altında nedeni
6. Davranış: responsive, uzun metin, boş ve hata hâli
7. Hareket: oynat, yavaşlat, eğri ve süre, kopyalanacak kod
8. Metin kuralları, çocuk ve yetişkin örnekleriyle
9. Erişilebilirlik: klavye tablosu, ekran okuyucunun söylediği cümle
10. Kod: Web ve Native sekmesi, kopyalanınca çalışan örnek
11. Prop tablosu ve token tablosu, koddan otomatik

**Ekranlar:** Yalnızca sistem bileşenleriyle kurulmuş, tıklanabilir altı ekran: karşılama, soru, doğru ve henüz değil, pasaport, ebeveyn raporu, öğretmen paneli.

**Yapay zekâ katmanı:** `AGENTS.md`, `DESIGN.md`, `llms.txt`, bileşen listesi ve MCP sunucusu.

## 14. Kalite kapıları

Tek komut: `pnpm verify`. Biri düşerse iş bitmemiştir.

| Kapı | Geçme ölçüsü |
|---|---|
| Tip ve lint | Hata 0. Ham renk, ölçü, süre 0 |
| Kontrast | Her modda gerekli çiftlerin tamamı AA |
| Bileşen testi | Fare, dokunma, klavye, ekran okuyucu adı, yarıda kesme |
| axe | Her hikâyede ihlal 0, dört modda |
| Görsel test | Onaylı referansla karşılaştırma; referans yoksa test düşer |
| Taşma | 8. bölümdeki genişlik ve metinlerde 0 |
| Native | Birim testleri, cihazda Storybook, VoiceOver ve TalkBack elle denetim listesi |
| Kapsam | Her bileşenin iki kütüphanede kodu, belgesi, hikâyesi, testi var |
| Örnekler | Belgedeki her kod bloğu derleniyor |
| Paket | Boş bir web ve boş bir native projeye kurulup çalışıyor |

**Performans hedefleri** (sıkıştırılmış, React hariç). İlk ölçümden sonra gerekçesiyle değiştirilebilir:

- Yalnızca Button: JS 6 KB altı. Kütüphanenin tamamı: 110 KB altı
- Token CSS, bütün modlar: 15 KB altı
- Tek ikon: 1 KB altı. Kullanılmayan ikon ve bileşen pakete girmez
- Fontlar: yalnızca gereken ağırlıklar, Latin ve Türkçe harf, `font-display: swap`
- Orta seviye bir Android telefonda hareketler 60 kare. Ölçemediysen öyle yaz

## 15. Fazlar

Tek seferde yapmaya çalışma. Her faz çalışan bir şeyle biter.

| Faz | İş | Sonunda |
|---|---|---|
| 0. Keşif | Kaynakları oku, depoyu aç, `CLAUDE.md`, bileşen matrisi, karşılaştırma, karar kayıtları | **DUR 1:** kararlar ve sorular |
| 1. Dikey dilim | Token çekirdeği + Button, IconButton, TextField, Card, AnswerOption, FeedbackBar, LessonProgress, TofyStage. Web ve native, açık ve koyu. Tek tam belge sayfası ve bir soru ekranı | **DUR 2:** görsel onay |
| 2. Temel | Token sisteminin tamamı, kontrast çözücü, ikonlar, hareket hattı, temel sayfalar | Kapılar çalışıyor |
| 3. Genel bileşenler | A ve C listeleri. Sıra: yazı ve düzen, eylem, form, gezinme, açılır katman, veri | Her grupta kapılar |
| 4. TofyGo bileşenleri | D listesi | Oynanabilir soru akışı |
| 5. Bütünlük | Altı ekran, yapay zekâ katmanı, performans, cihaz testleri | Tam rapor |
| 6. Yayın hazırlığı | Sürüm, değişiklik günlüğü, kurulum testi | **DUR 3:** yayın onayı |

DUR noktalarında ekran görüntüleriyle göster ve bekle. Aralarda her adımda izin isteme.

**DUR 2 en önemli andır.** Görsel yön onaylanmadan üçüncü faza geçilmez. O ekranlar şunlara cevap vermeli:

- Logo kapatılınca TofyGo olduğu anlaşılıyor mu?
- Aynı ekran başka bir eğitim uygulamasına ait olabilir mi? Olabiliyorsa yeniden tasarla.
- Çocuk iki saniyede ne yapacağını görüyor mu?
- En az bir an insanı gülümsetiyor mu?

## 16. Çalışma biçimi

- Her bileşen tek commit: kod, iki platform, test, hikâye, belge birlikte. Ana dala doğrudan yazma, faz başına bir PR aç.
- `docs/ilerleme.md` dosyasını her bileşenden sonra güncelle: biten, sıradaki, bilinen eksik. Yeni oturum oradan devam eder.
- `docs/build-log.md` içine yaptığın hataları, nasıl yakaladığını ve düzelttiğini yaz.
- Testten geçmek yetmez. Her bileşenin ekran görüntüsünü açıp bak: açık, koyu, 390 px ve 1280 px.
- Çalıştırmadığın testi geçti diye yazma. Yapamadığını ayrı bir başlıkta söyle.
- Dikey dilim onaylandıktan sonra birbirinden bağımsız bileşenleri paralel yapabilirsin; token ve `core` değişikliği tek elden yürür.

**Leeward'da yaşanmış hatalar, tekrarlama:**

- Token dönüşümü iki kez çalıştı, bütün ölçüler 16 kat küçüldü ve testler yine geçti. Derlenmiş ölçüyü kaynakla karşılaştıran test yaz.
- Görsel testler hiçbir şeyi karşılaştırmadan geçti, çünkü referans görüntü yoktu.
- Aynı adlı iki token grubu birbirini ezdi. Çakışmada derleme dursun.
- İç içe temalarda dıştaki kural içtekini ezdi. Dört birleşimi test et.
- Komutlar `;` ile bağlandığı için hata varken commit atıldı. `&&` kullan.
- Eski derlemeyi sunan sunucu yüzünden ekran görüntüleri yanlıştı. Her testin kendi portu olsun.
- 360 px'te gizli metin taşma yarattı.

## 17. Yapma

- Gradyan, gölge, parlama, çizimde kontur, cam efekti, kabarık buton
- Emoji ile ikon, kütüphane dışı Tofy, elle çizilmiş logo
- `TOFYGO`, `TOFY Go!`. Doğrusu: uygulama `TofyGo`, ayı `Tofy`
- Çocuk ekranında, kod adında ya da rotada TOEFL
- "Yanlış", "kaybettin", "acele et" gibi metinler
- Sahte veri, sahte yorum, uydurma sayı. Örnek veri açıkça örnek olsun
- Leeward'ın ya da Duolingo'nun rengi, fontu, çizimi
- Onaysız yayın, herkese açık depo ya da dış servise dosya yükleme
