# 0012. Sürümler

**Durum:** Öneri. Uygulamanın sürümü belli olunca kesinleşir ([0005](0005-native-teknoloji-ve-kanit.md)) · 23 Aralık 2026

## Karar

- Bütün paketler tam sürümle sabitlenir. Aralık (`^`, `~`) yazılmaz.
- Yayınlanalı 24 saat olmamış sürüm kurulmaz. Kötü niyetli sürümler çoğunlukla ilk saat içinde kaldırılıyor ([pnpm belgesi](https://pnpm.io/settings/dependency-resolution#minimumreleaseage)).
- Kurulum betikleri kapalıdır; gereken paket tek tek açılır.
- Uyum denetimi `pnpm peers check` ile yapılır. `pnpm install` ilk denemede hata verip kilit dosyasını yine de yazıyor, ikinci denemede sessizce geçiyor. Tek başına kapı olamaz.

## Expo 58 için denenen set

| Alan | Paket | Sürüm |
|---|---|---|
| Temel | React ve React DOM | 19.3.0 |
| | TypeScript | 6.0.3 |
| | pnpm | 12.30.1 |
| Native | Expo | 58.1.4 |
| | React Native | 0.88.2 |
| | Reanimated, Worklets | 4.7.1, 0.13.3 |
| | Gesture Handler | 3.3.0 |
| | SVG | 15.16.2 |
| | Lottie | 7.5.2 |
| Storybook | Storybook, web ve React Native Web | 11.1.0 |
| | Cihazdaki Storybook | 11.0.1 |
| | React Native Web | 0.21.4 |
| Derleme | Vite | 8.4.5 |
| Test | Vitest | 5.1.2 |
| | Jest | 30.5.2 |
| | Playwright | 1.66.1 |
| Denetim | ESLint, typescript-eslint | 10.17.0, 8.77.0 |
| | Stylelint | 18.2.0 |
| Token | Terrazzo | 2.11.0 |

Bu set katı kurallarla kuruldu ve gerçekten çalıştırıldı: iki Storybook derlendi, tarayıcı testleri, Jest, tip denetimi, ESLint ve Stylelint geçti. Aynı deneme düz React Native 0.89.1 ile de yapıldı ve geçti. **Android ve iPhone derlemesi denenmedi.**

## Neden en yenisi değil

| Paket | En yeni | Kalan sürüm | Neden |
|---|---|---|---|
| React | 19.3.1 | 19.3.0 | Expo 58 bunu sabitliyor. React ile React DOM'un sürümü bire bir aynı olmak zorunda, yoksa açılmıyor |
| React Native Web | 0.22.0 | 0.21.4 | Storybook 11.1 en çok 0.21 destekliyor |
| TypeScript | 7.1.2 | 6.0.3 | typescript-eslint 7'yi desteklemiyor |
| Babel | 8.1.9 | 7.29.21 | React Native'in Jest ayarı 7 istiyor |
| SVG | 15.16.2 | en yenisi | Expo'nun sabitlediği 15.16.0 ile React Native Web Storybook'u derlenmiyor |

## Denetim

- `pnpm verify` içinde `pnpm peers check` bulunur.
- Sürüm yükseltmesi ayrı bir commit olur ve bütün kapılardan geçer.
