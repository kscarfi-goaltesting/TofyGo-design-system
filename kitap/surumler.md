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

Bütün paketler bugün `2.0.1` numarasını taşır ve birlikte yayımlanır. Dosyaları [sürüm sayfasındadır](https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/tag/v2.0.1); [kurulum](baslangic/kurulum.md) onları adresiyle ekler.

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
