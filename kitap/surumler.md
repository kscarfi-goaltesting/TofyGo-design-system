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

Bütün paketler bugün `1.0.0` numarasını taşır ve birlikte yayımlanır. Dosyaları [sürüm sayfasındadır](https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/tag/v1.0.0); [kurulum](baslangic/kurulum.md) onları adresiyle ekler.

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
