**2.0.1, 2.0.0'ın yerine geçer.** Web'de 2.0.0 kurmayın, stil dosyası hatalıydı:

- Bileşenlerin iç payı genişliğe ekleniyordu, dar ekranda taşanlar vardı.
- Klavyeyle gezerken markanın odak halkası yerine tarayıcınınki çıkıyordu.
- Yolculuk haritası, pasaport sayfası ve soru başlığı geniş ekrandaki düzenine geçmiyordu.

Ekrandan giden parçalarda iki hata daha kapandı:

- Dokunmatik ekranda açılır açılmaz kapanan pencere, görünmeden sayfada kalıyordu.
- Arka arkaya iki Enter işi iki kez yapabiliyordu, sonuç çubuğunda bir soru atlanabilirdi. Bu hata React Native'de de vardı.

README'de telefonun `metro.config.js` adımı eksikti, eklendi. Performans sayfasında telefonda ölçülen boylar da var.

Ses, titreşim ve marka artık sistemin parçası. Kırmızı `danger` rolü geldi, yeni bileşenler eklendi ve her bileşen iki platformda baştan gözden geçirildi.

<!-- ds:begin sayilar -->
|  | Kaç | Ne işe yarar |
| --- | --- | --- |
| **Bileşen** | 140 | Butondan oyun kartına. Web ve telefonda aynı ad, aynı prop, aynı boylar |
| **Token** | 2.137 | Renk, yazı, boşluk, köşe ve süre. CSS, React Native ve Figma çıktısı aynı kaynaktan çıkar |
| **Kontrast ölçümü** | 1.430 | 371 renk çifti, dört renk modunda. Biri düşerse derleme durur |
| **İkon** | 227 | Solar Bold, TofyGo’nun kendi ikonları ve aynı dilde yeni ikon çizen araç |
| **Hareket** | 19 | Tofy ve pati izi. Lottie ve SVG olarak |
| **Ses** | 38 + 10 | Dokunuşun ve sonucun sesi, on dakikalık derse müzik. Görüntüyle aynı karede başlar |
| **Örnek ekran** | 13 | Karşılamadan gün sonuna, kopyalanıp çalıştırılan ekranlar |
<!-- ds:end -->

**[Kurulum](https://kscarfi-goaltesting.github.io/TofyGo-design-system/baslangic/kurulum/)** · **[Web bileşenleri](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/)** · **[Telefon önizlemesi](https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/)**

## Yeni ne var

- **Ses ve titreşim:** `@tofygo/player` paketi görüntüyü, sesi ve titreşimi aynı karede başlatır. Efekt, müzik ve titreşim kapalı başlar.
- **Marka klasörü:** renk, yazı, logo, karakter ve ses tek klasördedir. Bileşen koduna dokunmadan yeni marka çıkar.
- **`danger`:** silme ve hata yetişkin ekranında kırmızıdır, yanında hep ikon ve kelime vardır. Çocuğun yanlış cevabı yine sarıdır.
- **Hap biçim:** butonda, alanda, sekmede ve seçim gruplarında `shape="pill"`.
- **Formlar:** `Form` gönderimi, hata özetini ve odağı yönetir.
- **Yeni bileşenler:** `AlertDialog`, `AppOpening`, `ButtonGroup`, `CoachMark`, `CopyButton`, `DateRangePicker`, `ErrorSummary`, `FieldMessage`, `FilterBar`, `Footer`, `Form`, `HintText`, `Label`, `MultiSelect`, `QRCode`, `SoundSettings`, `SoundWelcome`, `Timeline`, `Timestamp`, `ToggleButton`.
- **Yeni ekranlar:** Sınıf formu, Sınıf sayfası, Oyunlar ve Aile hesabı. Kodları belgeden kopyalanır.
- **Yan yana dizi:** yer daralınca geniş parçalar kalan yeri alır, butonun yazısı en son bölünür.
- **Küçük eklemeler:** `SafeAreaScreen` içinde `banner`, `ActionBar` içinde `keepSpace`, çalarlarda `level`. `VideoPlayer` telefonda `require('./film.mp4')` da alır.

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
