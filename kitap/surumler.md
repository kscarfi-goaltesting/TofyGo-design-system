---
description: "Sürüm numarası ne anlatır, bugün hangi sürümler deneniyor."
icon: tag
tone: success
keywords:
  - "changelog"
  - "güncelleme"
---

# Sürümler

## Numara ne anlatır

<figure><img src=".gitbook/assets/sema/surumler/numara.svg" alt="Büyük, küçük ve yama sürüm"></figure>

Bütün paketler bugün `3.0.3` numarasını taşır ve birlikte yayımlanır. Dosyaları [sürüm sayfasındadır](https://github.com/kscarfi/TofyGo-design-system/releases/tag/v3.0.3); [kurulum](baslangic/kurulum.md) onları adresiyle ekler.

Bileşen token’ı bu kuralın dışındadır: boyadığı parça kalkınca küçük sürümde de kalkabilir. Kalkanların adını bu sayfa yazar.

## 3.0.3

Webde [CharacterStage](bilesenler/character-stage.md), `size="fill"` ile yüksekliği verilmemiş bir kutuda boş kalmaz: karakter 128 px boyunda görünür. React Native’de bu kusur yoktu. Adlar ve prop’lar aynıdır.

## 3.0.2

Paketlerin içindeki bağlantılar yeni adresi gösterir: depo `kscarfi` hesabına taşındı. [Banner](bilesenler/banner.md), `closeAfter={0}` verilince ekrana “0” yazmaz. Adlar ve prop’lar aynıdır.

## 3.0.1

Telefonda dikey [Stepper](bilesenler/stepper.md) düzeldi: 3.0.0’da adımların arası ekran boyu kadar açılıyordu. Web paketinin kodu aynıdır. TofyGo paketleri artık [lisans metnini](https://github.com/kscarfi/TofyGo-design-system/blob/main/LICENSE) de taşır.

## 3.0.0

Kenarlar yumuşadı, haber bileşenleri renk ve süre aldı, iki bileşen kalktı. Ekranda dört şey kendiliğinden değişir:

- **Kenarlar yumuşak.** Kart, şık ve sessiz buton açık lila bir çizgi alır. Giriş alanının kenarı da açıldı ama 3:1 oranını korur.
- **Şıklar büyüdü.** `lg` 64, `xl` 72 piksel. Kısa ekranda eski boyuna iner.
- **Tofy çubuğun arkasından çıkar.** [FeedbackBar](bilesenler/feedback-bar.md) içinde daha büyüktür, sözden yer almaz.
- **Beyaz zemin.** [AudioPlayer](bilesenler/audio-player.md) ve [CoachMark](bilesenler/coach-mark.md) beyazdır.

Var olanlara eklenenler:

| Bileşen | Yeni |
| --- | --- |
| [AspectRatio](bilesenler/aspect-ratio.md), [Image](bilesenler/image.md) | On iki oran: kareden `21:9` ve `9:16` arasına |
| [Avatar](bilesenler/avatar.md), [AvatarGroup](bilesenler/avatar-group.md) | `shape="circle"` |
| [Indicator](bilesenler/indicator.md) | `tone` ile dokuz renk |
| [Calendar](bilesenler/calendar.md), [DatePicker](bilesenler/date-picker.md) | Ay ve yıl butonu |
| [ThemeSwitch](bilesenler/theme-switch.md), [LanguageSwitch](bilesenler/language-switch.md) | `shape="pill"` |
| [Stepper](bilesenler/stepper.md) | `orientation="vertical"` |
| [Alert](bilesenler/alert.md), [Toast](bilesenler/toast.md), [Banner](bilesenler/banner.md) | `variant="tinted"` ile renkli zemin |
| [Banner](bilesenler/banner.md), [Toast](bilesenler/toast.md) | `closeAfter` ve `showTime`: süreyle kapanır. Kısalan çizgi yalnızca yetişkin ekranındadır |
| [AudioPlayer](bilesenler/audio-player.md) | `tone="record"` eski krem kâğıdı verir |

### 2.1.0’dan geçiş

| 2.1.0 | 3.0.0 |
| --- | --- |
| `Footer` | Yok. [Stack](bilesenler/stack.md) ve [Link](bilesenler/link.md) ile kendi alt bilginizi kurun |
| `CityWindow` | Yok. Şehri [LearningImage](bilesenler/learning-image.md) ya da [SceneCard](bilesenler/scene-card.md) gösterir |
| `SafeAreaScreen` ve `Surface` içinde `city` | Yok. Prop’u silin, zemin sade kalır |
| Krem `AudioPlayer` | `AudioPlayer tone="record"` |
| `footer.*`, `city-window.*`, `day.*` token’ları | Yok |

## 2.1.0

Tofy büyüdü, pati izi zeminlerden kalktı, seçilen 23 öneri sisteme girdi. Hiçbir bileşen, prop ve işlev adı kalkmadı, 2.0.1 ile yazılan ekran çalışır. Ekranda üç şey kendiliğinden değişir:

- **Tofy büyüdü.** Dört boyu da daha geniş yer tutar. Dar bir kutuya koyduysanız oraya bir bakın.
- **Konuşurken Tofy gelir.** [SpeakButton](bilesenler/speak-button.md) kayıttayken yanında dinler. İstemezseniz `character={false}` verin.
- **Yetişkin ekranındaki tanıtım balonunda Tofy yok.** Balon tek başına durur.

Yeni bileşenler:

- [StampPress](bilesenler/stamp-press.md): damgayı çocuk basar, yerini de o seçer.
- [SceneCard](bilesenler/scene-card.md): sorunun kiminle ve nerede geçtiğini gösterir.
- [PagePreview](bilesenler/page-preview.md): yazdırılacak kâğıdın küçüğü.
- [FoldCard](bilesenler/fold-card.md): işi biten kart tek satıra katlanır.

Var olanlara eklenenler:

| Bileşen | Yeni |
| --- | --- |
| [CharacterStage](bilesenler/character-stage.md) | `size="fill"` kalan yeri alır, `grounded` ayağını alttaki kenara bastırır |
| [AnswerGroup](bilesenler/answer-group.md), [AnswerOption](bilesenler/answer-option.md) | `size="fill"` kalan yeri doldurur, dört çizimli şık da ekranda kalır |
| [WordCard](bilesenler/word-card.md) | `parts` ve `spokenPart` ile hece hece okunur |
| [ScreenTransition](bilesenler/screen-transition.md) | `kind="cover"` pasaportu açar, `kind="night"` günü kapatır |
| [Table](bilesenler/table.md) | `stickyHeader`, `narrow="rows"` ve hücrede `mark` |
| [ReportBars](bilesenler/report-bars.md) | `selected`, `detail` ve `marks="count"` |
| [PageHeader](bilesenler/page-header.md) | `sticky`, `note` ve `character` |
| [OfflineState](bilesenler/offline-state.md) | `reason="not-loaded"` |

Dev pati izi artık yalnız kapaktadır, bir ekranda tek işte görünür. Bunu [lint kuralı](baslangic/kurulum.md) `one-emblem` da söyler.

### Kalkan token’lar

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

## 2.0.1

Web’de 2.0.0 yerine bunu kurun. 2.0.0’ın stil dosyası hatalıydı:

- Bileşenlerin iç payı genişliğe ekleniyordu, dar ekranda taşanlar vardı.
- Klavyeyle gezerken markanın odak halkası yerine tarayıcınınki çıkıyordu.
- Yolculuk haritası, pasaport sayfası ve soru başlığı geniş ekrandaki düzenine geçmiyordu.

Ekrandan giden parçalarda iki hata daha kapandı:

- Dokunmatik ekranda açılır açılmaz kapanan pencere, görünmeden sayfada kalıyordu.
- Arka arkaya iki Enter işi iki kez yapabiliyordu, sonuç çubuğunda bir soru atlanabilirdi. Bu hata React Native’de de vardı.

README’de telefonun `metro.config.js` adımı eksikti, eklendi. [Performans](temeller/performans.md) sayfasında telefonda ölçülen boylar da var.

## 1.0.0'dan geçiş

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

## Denenen set

| Alan | Paket | Sürüm |
| --- | --- | --- |
| Temel | React ve React DOM | 19.3.0 |
| Temel | TypeScript | 6.0.3 |
| React Native | Expo | 58.1.4 |
| React Native | React Native | 0.88.2 |
| React Native | Reanimated | 4.7.1 |
| React Native | Worklets | 0.13.3 |
| React Native | Gesture Handler | 3.3.0 |
| React Native | SVG | 15.16.2 |
| React Native | Lottie | 7.5.2 |

{% hint style="info" %}
Uygulamanızın sürümü aralığın dışındaysa kurulum uyarır. React Native, Reanimated ve Worklets birbirine bağlıdır, onlarda aralık denenen sürümle sınırlıdır. Öbürlerinde aynı büyük sürüm yeter.
{% endhint %}

## Sürüm yükseltirken

- Sürümler `pnpm-workspace.yaml` dosyasındaki `catalog` bölümünde bir kez yazılır.
- Pakete giren bağımlılıklar tam sürümle sabitlenir. Aralık yalnızca eş bağımlılıkta yazılır.
- Yayınlanalı 24 saat olmamış sürüm kurulmaz.
- Expo hangi React ve React Native sürümünü sabitliyorsa o kullanılır.
