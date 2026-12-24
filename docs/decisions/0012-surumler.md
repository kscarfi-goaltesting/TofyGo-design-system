# 0012. Sürümler

**Durum:** Onaylandı. Kullanıcı kararları bana bıraktı (23 Aralık 2026)

**24 Aralık 2026:** Expo 58 kesinleşti. Sürümler `pnpm-workspace.yaml` içindeki `catalog:` bölümünde bir kez yazılır. Aşağıdaki tablo denemenin yapıldığı günü gösterir.

## Karar

- Geliştirme bağımlılıkları ve pakete giren bağımlılıklar tam sürümle sabitlenir. Aralık (`^`, `~`) yazılmaz.
- **Eş bağımlılıkta aralık yazılır**, çünkü sürümü uygulama belirler ([0005](0005-native-teknoloji-ve-kanit.md)). Aralık yalnızca denediğimiz sürümleri kapsar.
- `react-aria-components` uygulamaya ayrıca kurulmaz; kodu web paketinin içine derlenir ([0004](0004-web-davranis-katmani.md)). Lisans metni (Apache-2.0) `LICENSE-THIRD-PARTY.md` içinde durur.
- Yayınlanalı 24 saat olmamış sürüm kurulmaz. Kötü niyetli sürümler çoğunlukla ilk saat içinde kaldırılıyor ([pnpm belgesi](https://pnpm.io/settings/dependency-resolution#minimumreleaseage)).
- Kurulum betikleri kapalıdır; gereken paket tek tek açılır.
- Uyum iki yerde denetlenir: kurulumda `strictPeerDependencies: true`, ayrıca `pnpm peers check`. pnpm 12.30.1 uyumsuz kurulumu her denemede durdurdu. Eski pnpm 10.28 ikinci denemede sessizce geçiyordu; ikinci adım bu yüzden kalıyor.
- Node 22.22.2 ve üstü ya da 24.15.0 ve üstü istenir. Denemeler Node 22.24.0 ile yapıldı.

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
| Web | `react-aria-components` ([0004](0004-web-davranis-katmani.md)) | 1.23.0 |
| | `lottie-web` | 5.13.0 |
| Storybook | Storybook, web ve React Native Web | 11.1.0 |
| | Cihazdaki Storybook | 11.0.1 |
| | React Native Web | 0.21.4 |
| Derleme | Vite | 8.4.5 |
| Test | Vitest | 5.1.2 |
| | Jest, `@babel/runtime` | 30.5.2, 7.29.20 |
| | Playwright | 1.66.1 |
| Denetim | ESLint, typescript-eslint | 10.17.0, 8.77.0 |
| | Stylelint | 18.2.0 |
| Token | Terrazzo | 2.11.0 |

Web'in iki satırı dışındaki set katı kurallarla kuruldu ve birer küçük örnekle çalıştırıldı. İki Storybook derlendi; bir tarayıcı testi, bir Jest testi, tip denetimi, ESLint ve Stylelint geçti. Jest ilk çalıştırmada düştü, `@babel/runtime` eklenince geçti. Aynı deneme düz React Native 0.89.1 ile de geçti. `react-aria-components` ayrı bir düzenekte, React 19.3.1 ile ölçüldü. `lottie-web` henüz çalıştırılmadı. **Android ve iPhone derlemesi denenmedi.**

## Neden en yenisi değil

| Paket | En yeni | Kalan sürüm | Neden |
|---|---|---|---|
| React | 19.3.1 | 19.3.0 | Expo 58 bunu sabitliyor. React ile React DOM'un sürümü bire bir aynı olmak zorunda, yoksa açılmıyor |
| Expo | 58.1.5 | 58.1.4 | Yayınlanalı 24 saat olmamıştı |
| React Native | 0.89.1 | 0.88.2 | Expo 58 bunu sabitliyor |
| Reanimated | 4.9.0 | 4.7.1 | Expo 58 bunu sabitliyor |
| Worklets | 0.15.0 | 0.13.3 | Expo 58 bunu sabitliyor |
| Gesture Handler | 3.5.2 | 3.3.0 | Expo 58 bunu sabitliyor |
| Lottie | 7.5.3 | 7.5.2 | Yayınlanalı 24 saat olmamıştı |
| Stylelint | 18.3.0 | 18.2.0 | Yayınlanalı 24 saat olmamıştı |
| React Native Web | 0.22.0 | 0.21.4 | Storybook 11.1 en çok 0.21 destekliyor |
| TypeScript | 7.1.2 | 6.0.3 | typescript-eslint 7'yi desteklemiyor |
| Babel | 8.1.9 | 7.29.21 | React Native'in Jest ayarı 7 istiyor |
| SVG | 15.16.2 | en yenisi | Expo'nun sabitlediği 15.16.0 ile React Native Web Storybook'u derlenmiyor |

## Denetim

- `pnpm verify` içinde `pnpm peers check` bulunur.
- Sürüm yükseltmesi ayrı bir commit olur ve bütün kapılardan geçer.
