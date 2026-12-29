**2.1.0: Tofy büyüdü, pati izi zeminlerden kalktı, seçilen 23 öneri sisteme girdi.**

Hiçbir bileşen, prop ve işlev adı kalkmadı, 2.0.1 ile yazdığınız ekran çalışır. Ekranda üç şey kendiliğinden değişir:

- **Tofy büyüdü.** Dört boyu da daha geniş yer tutar. Dar bir kutuya koyduysanız oraya bir bakın.
- **Konuşurken Tofy gelir.** `SpeakButton` kayıttayken yanında dinler. İstemezseniz `character={false}` verin.
- **Yetişkin ekranındaki tanıtım balonunda Tofy yok.** Balon tek başına durur.

<!-- ds:begin sayilar -->
|  | Kaç | Ne işe yarar |
| --- | --- | --- |
| **Bileşen** | 144 | Butondan oyun kartına. Web ve telefonda aynı ad, aynı prop, aynı boylar |
| **Token** | 2.239 | Renk, yazı, boşluk, köşe ve süre. CSS, React Native ve Figma çıktısı aynı kaynaktan çıkar |
| **Kontrast ölçümü** | 1.430 | 371 renk çifti, dört renk modunda. Biri düşerse derleme durur |
| **İkon** | 227 | Solar Bold, TofyGo’nun kendi ikonları ve aynı dilde yeni ikon çizen araç |
| **Hareket** | 19 | Tofy ve pati izi. Lottie ve SVG olarak |
| **Ses** | 38 + 10 | Dokunuşun ve sonucun sesi, on dakikalık derse müzik. Görüntüyle aynı karede başlar |
| **Örnek ekran** | 13 | Karşılamadan gün sonuna, kopyalanıp çalıştırılan ekranlar |
<!-- ds:end -->

**[Kurulum](https://kscarfi-goaltesting.github.io/TofyGo-design-system/baslangic/kurulum/)** · **[Web bileşenleri](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/)** · **[Telefon önizlemesi](https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/)**

## Yeni ne var

**Çocuk ekranlarında**

- **Damgayı çocuk basar:** `StampPress`. Yerini seçer, bastırır, bırakır. Kısa basış dokulu, uzun basış dolu iz bırakır.
- **Sorunun geçtiği yer görünür:** `SceneCard` konuşanı ve bulunduğu şehri gösterir. Ses çalarken konuşan büyür.
- **Soru telefonun boyuna uyar:** `SceneCard`, `AnswerGroup` ve `AnswerOption` içinde `size="fill"`. Dört şık da ekrandadır, basınca hiçbir şey kaymaz.
- **Kelime yerinde hecelenir:** `WordCard` içinde `parts` ve `spokenPart`. Duyulan heceyi `useSpokenPart` sesin yerinden bulur.
- **Uzağa giden harf ve kart görünür:** ötekilerin üstünden geçer, sesi yerine varınca gelir.
- **Kapak ve veda:** pasaport açılarak büyür, gece çocuğun patisinden iner. İkisi de `ScreenTransition` içindedir.
- **Açılmayan sayfa:** `OfflineState` içinde `reason="not-loaded"`. Boş bir bank çizer, damgaların güvende olduğunu söyler.

**Yetişkin ekranlarında**

- **`Table`:** `stickyHeader` sütun adlarını ekranın üstünde tutar. `narrow="rows"` telefonda satırı kısaltır, `mark` değerin yanına durum yazar.
- **`ReportBars`:** satıra basılır, ayrıntı altında açılır (`selected`, `detail`). `marks="count"` tek tek sayılır.
- **`PageHeader`:** `sticky` ile üstte kalır, `note` kısa bilgiyi yanına yazar.
- **`PagePreview`:** yazdırılacak kâğıdın küçüğü. Kaç kâğıt gerektiğini `sheetsFor` hesaplar.
- **`FoldCard`:** işi biten kart tek satıra katlanır, "Change" geri açar.

**Tofy ve pati izi**

- **`CharacterStage`:** `size="fill"` başlık ve butondan kalan yeri alır. `grounded` ayağını altındaki kartın kenarına bastırır.
- **`PageHeader` içinde `character`:** Tofy başlığın yanında durur.
- **Pati izi:** dev iz yalnızca kapaktadır, bir ekranda tek işte görünür. Bunu `one-emblem` lint kuralı da söyler.

**Belgede**

- **Kitap:** bileşen görerek bulunur, arama cevabı gösterir, altı kart sayfada denenir. Soru ekranı okudukça yanınızda kurulur.
- **Storybook:** "Parçaları göster" bileşenin parçalarını yerinde numaralar. Ses sayfasında her sesin dalgası görünür.

## Düzelenler

- Sağdan sola yazıda yolculuk haritası ve küçük butonların dokunma alanı yerinde duruyor.
- Uyarı penceresindeki liste açıklamayla birlikte okunuyor: ekran okuyucu ne silineceğini tek tek söylüyor.
- Kare kodun altındaki kısa kod 320 piksellik telefonda bölünmüyor.
- `SpellRow` sonucu, son harf yerine değince söylüyor.
- Tam ekran kutlama, veda ve bekleme alçak pencerede de sığıyor: kısalan Tofy’dir, buton ekranda kalır.
- `Surface fill` içeriğini kamera adasından ve telefonun alt çizgisinden uzak tutuyor.

## Kalkan token’lar

Pati izi ve Tofy’nin eski boyları kalkınca onları boyayan bileşen token’ları da kalktı. Kodunuzda `--tg-stamp-emblem` gibi bir adı doğrudan okuyorsanız bu tabloya bakın. Marka, anlamsal ve ham token’ların hepsi duruyor.

| Bileşen | Kalkan token | Bugün |
| --- | --- | --- |
| Celebration | `celebration` içinde `character`, `stamp`, `tallest`, `tallest-short`, `aside` | Dar ve geniş ekranın değeri ayrı: `stamp.narrow`, `stamp.wide`. `aside` yerine `beside`, `tallest-short` yerine `tallest.short` |
| FlashCard | `flash-card` içinde `back.emblem`, `front.emblem` | Kartın zemininde pati yok |
| MemoryTile | `memory-tile` içinde `back.emblem` | `back.place`: kapalı taştaki damganın rengi |
| Footer | `footer` içinde `print.color`, `print.narrow`, `print.wide` | Alt bilgide dev iz yok |
| JourneyMap | `journey-map` içinde `place` | Çizimi olmayan durak düz daire ve tiktir |
| LessonProgress | `lesson-progress` içinde `print-share` | Çubuğun ucunda tek pati var |
| ProgressBar | `progress` içinde `notch-color`, `notch.height`, `notch.width`, `print-color`, `print.size`, `print.sway` | Çubukta pati ve çentik yok |
| SoundWelcome | `sound-welcome` içinde `tallest` | Tofy kalan yeri doldurur |
| Stamp | `stamp` içinde `emblem` | Boş yer kesik çizgili bir daire, içinde pati yok |
| VisitedDays | `visited-days` içinde `emblem.md`, `emblem.lg`, `sway.md`, `sway.lg` | Gün, tikli bir damgadır |
| WordCard | `word-face` içinde `emblem.top`, `emblem.bottom` | Kelimenin arkasında pati yok |

## 1.0.0'dan geçiş

<!-- ds:begin gecis -->
Eski adlar kalktı. Kodda arayıp değiştirin.

| 1.0.0 | 2.0.0 |
| --- | --- |
| `TofyProvider`, `useTofy` | `AppProvider`, `useApp` |
| `TofyStage` | `CharacterStage` |
| `LoadingPaws` | `LoadingState` |
| `PawProgress`, `usePawProgress` | `SkillProgress`, `useSkillProgress` |
| Sağlayıcıda `onSound`, `onHaptic` | `player={createPlayer()}` |
| `@tofygo/motion/sound/*` | `@tofygo/player/sound/*` |
| `critical` | `danger` |
| `Surface` ve `SafeAreaScreen` içinde `paw` | `emblem` |
| `EmptyState` ve `FeedbackBar` içinde `tofy` | `character` |
| `CharacterStage` içinde `passport` ve `suitcase` pozu | `welcome` ve `loading` |
| `CharacterStage` içinde `map` ve `waiting` pozu | `offline` ve `empty` |
| `Avatar` içinde `ink` | `color` |
| `Skeleton` içinde `shape` | `kind` |
| `IconButton` içinde `round` | `shape="pill"` |
| `IconButton` içinde `sound` | `moment` |
| `IconButton` içinde `variant="danger"` | Yazısıyla `Button variant="danger"` |
| `FileUpload` dosyasında `state: 'not-yet'` | `state: 'failed'` |
| `loadPawWindow` | `loadEmblemWindow` |

`Surface` tonları artık renk değil iş söyler:

| 1.0.0 | 2.0.0 |
| --- | --- |
| `morning` | `page` |
| `lilac` | `calm` |
| `dusk` | `welcome` |
| `paper` | `record` |
| `sun` | `notice` |
| `mint` | `success` |
| `coral` | `play` |
| `passport` | `brand` |
| `night` | `finale` |
| `street-light` | `accent` |
<!-- ds:end -->

Paketler bir kayıt deposunda değildir. Aşağıdaki dosyalar adresleriyle kurulur ve birbirini kendileri bulur.
