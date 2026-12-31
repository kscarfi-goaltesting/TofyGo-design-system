**3.0.0: kenarlar yumuşadı, haber bileşenleri renk ve süre aldı, iki bileşen kalktı.**

**3.0.3 webde kaybolan `CharacterStage`’i düzeltir.** `size="fill"` yüksekliği verilmemiş bir kutuda boş kalıyordu, şimdi karakter 128 px boyunda görünür. React Native’de bu kusur yoktu. Adlar ve prop’lar aynıdır.

**3.0.2 paketlerin içindeki bağlantıları yeniler.** Depo `kscarfi` hesabına taşındı, 3.0.1 paketleri eski adresi gösteriyordu. `Banner` de `closeAfter={0}` verilince ekrana “0” yazmaz. Adlar ve prop’lar aynıdır.

**3.0.1 telefondaki dikey `Stepper`’ı düzeltir.** 3.0.0’da adımların arası ekran boyu kadar açılıyordu. Web paketinin kodu aynıdır. TofyGo paketleri artık lisans metnini de taşır: tüm hakları saklıdır.

`Footer`, `CityWindow` ve `city` prop’u kalktı. Kullanıyorsanız aşağıdaki tabloya bakın. Öbür adların hepsi yerinde. Ekranda dört şey kendiliğinden değişir:

- **Kenarlar yumuşak.** Kart, şık ve sessiz buton açık lila bir çizgi alır. Giriş alanının kenarı da açıldı ama 3:1 oranını korur.
- **Şıklar büyüdü.** `lg` 64, `xl` 72 piksel. Kısa ekranda eski boyuna iner.
- **Tofy çubuğun arkasından çıkar.** `FeedbackBar` içinde daha büyüktür, sözden yer almaz.
- **Beyaz zemin.** `AudioPlayer` ve `CoachMark` beyazdır. Eski krem çalıcı için `tone="record"` verin.

<!-- ds:begin sayilar -->
|  | Kaç | Ne işe yarar |
| --- | --- | --- |
| **Bileşen** | 142 | Butondan oyun kartına. Web ve telefonda aynı ad, aynı prop, aynı boylar |
| **Token** | 2.275 | Renk, yazı, boşluk, köşe ve süre. CSS, React Native ve Figma çıktısı aynı kaynaktan çıkar |
| **Kontrast ölçümü** | 1.500 | 377 renk çifti, dört renk modunda. Biri düşerse derleme durur |
| **İkon** | 227 | Solar Bold, TofyGo’nun kendi ikonları ve aynı dilde yeni ikon çizen araç |
| **Hareket** | 19 | Tofy ve pati izi. Lottie ve SVG olarak |
| **Ses** | 38 + 10 | Dokunuşun ve sonucun sesi, on dakikalık derse müzik. Görüntüyle aynı karede başlar |
| **Örnek ekran** | 13 | Karşılamadan gün sonuna, kopyalanıp çalıştırılan ekranlar |
<!-- ds:end -->

**[Kurulum](https://kscarfi.github.io/TofyGo-design-system/baslangic/kurulum/)** · **[Web bileşenleri](https://kscarfi.github.io/TofyGo-design-system/storybook/)** · **[Telefon önizlemesi](https://kscarfi.github.io/TofyGo-design-system/native/)**

## Yeni ne var

- **`AspectRatio` ve `Image`:** on iki oran. Kareden `21:9` ve `9:16` arasına.
- **`Avatar` ve `AvatarGroup`:** `shape="circle"` tam daire.
- **`Indicator`:** `tone` ile dokuz renk. Kırmızı yalnızca yetişkin ekranında.
- **`Calendar` ve `DatePicker`:** ay ve yıl birer buton. Basınca liste günlerin yerinde açılır.
- **`ThemeSwitch` ve `LanguageSwitch`:** `shape="pill"`.
- **`Stepper`:** `orientation="vertical"`. Açıklamalar dar ekranda da görünür.
- **`Alert`, `Toast`, `Banner`:** `variant="tinted"` kutuyu tonun rengine boyar.
- **`Banner` içinde `closeAfter`, `Toast` içinde `showTime`:** haber süreyle kapanır. Kısalan çizgi yalnızca yetişkin ekranında çizilir: çocuk ekranında geri sayım yoktur.
- **`AudioPlayer`:** `tone="plain"` ya da `tone="record"`.
- **`Combobox`:** temizle ikonu okun hemen yanında.

## 2.1.0’dan geçiş

| 2.1.0 | 3.0.0 |
| --- | --- |
| `Footer` | Yok. `Stack` ve `Link` ile kendi alt bilginizi kurun |
| `CityWindow` | Yok. Şehri `LearningImage scene` ya da `SceneCard` gösterir |
| `SafeAreaScreen` ve `Surface` içinde `city` | Yok. Prop’u silin, zemin sade kalır |
| `AudioPlayer` (krem) | `AudioPlayer tone="record"` |
| Token: `footer.*`, `city-window.*`, `day.*` | Yok |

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
