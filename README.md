# TofyGo Design System

Sekiz yaş ve üstü çocukların İngilizce yolculuğu için tek tasarım dili. React ve React Native'de aynı adlar, aynı prop'lar, aynı davranış.

<p align="center">
  <picture>
    <source srcset="docs/gorsel/tanitim-koyu.webp" media="(prefers-color-scheme: dark)">
    <img src="docs/gorsel/tanitim.webp" alt="Örnek ekranlar: öğretmen paneli, pasaport ve doğru cevap" width="960">
  </picture>
</p>

| Aç | Ne için |
|---|---|
| [Kitap](https://kscarfi-goaltesting.github.io/TofyGo-design-system/) | Tasarımcı, geliştirici, yazar ve yönetici için anlatım |
| [Storybook](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/) | Web bileşenlerini denemek, kodu kopyalamak |
| [React Native önizlemesi](https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/) | Telefon bileşenlerinin tarayıcıdaki görünümü |

## İçinde ne var

- **120 bileşen:** Butondan oyun kartına. Her biri iki kitle (çocuk, yetişkin), açık ve koyu mod, yüksek kontrast ve tutarlı boylarla.
- **Token'lar:** Ham, anlamsal ve bileşen katmanı. Bir renk değişince web, telefon ve Figma çıktısı birlikte değişir.
- **225 ikon:** Solar Bold, TofyGo'nun kendi ikonları ve aynı dilde yeni ikon üreten bir düzen.
- **Tofy'nin 16 hareketi:** Lottie ve SVG dosyaları, sesleriyle.
- **Altı örnek ekran:** Karşılama, soru, cevap, pasaport, ebeveyn raporu, öğretmen paneli.
- **Yapay zekâ için:** `AGENTS.md`, `DESIGN.md`, `llms.txt`, bir MCP sunucusu ve lint kuralları.

## Kurulum

React:

```bash
npm install \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-react-1.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-icons-1.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-art-1.0.0.tgz
```

React Native (Expo):

```bash
npm install \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-react-native-1.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-icons-1.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-art-1.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-motion-1.0.0.tgz
```

Sonra sağlayıcıyı bir kez koyun:

```tsx
import '@tofygo/react/styles.css';
import '@tofygo/art/fonts.css';
import { ListenIcon } from '@tofygo/icons';
import { Button, AppProvider } from '@tofygo/react';

export default function App() {
  return (
    <AppProvider>
      <Button icon={ListenIcon}>Listen</Button>
    </AppProvider>
  );
}
```

pnpm ayarı, Metro ayarı ve telefon paketleri [kurulum sayfasında](https://kscarfi-goaltesting.github.io/TofyGo-design-system/baslangic/kurulum/).

## Bu depoda çalışmak

Node 22.18 ya da yenisi ve pnpm 12 gerekir.

```bash
pnpm install
```

Kurulum markanın token, çizim ve ikon çıktılarını da üretir.

Web Storybook'u açar:

```bash
pnpm storybook
```

Telefon önizlemesini açar:

```bash
pnpm storybook:native
```

Bütün kalite kapılarını koşar (tip, lint, testler, erişilebilirlik, boyut, site):

```bash
pnpm verify
```

| Klasör | İçinde |
|---|---|
| `packages/tokens` | Tek token kaynağı ve çıktıları |
| `packages/core` | Ortak prop tipleri, mantık, hazır metinler |
| `packages/react`, `packages/react-native` | İki kütüphane |
| `packages/icons`, `packages/art`, `packages/motion` | İkonlar, çizimler ve fontlar, hareket ve sesler |
| `packages/lint`, `packages/mcp-server` | Lint kuralları ve yapay zekâ araçları |
| `apps/docs`, `apps/docs-native` | İki Storybook |
| `apps/mobile` | Hikâyeleri Android emülatöründe ve iPhone simülatöründe çizen uygulama |
| `kitap`, `apps/kitap` | GitBook düzeninde kitap ve onu siteye çeviren derleyici |
| `docs` | [Görev](docs/BRIEF.md), [kararlar](docs/decisions/), [bileşen matrisi](docs/bilesen-matrisi.md), [ilerleme](docs/ilerleme.md), [hata günlüğü](docs/build-log.md) |

## Kanıt

| Ne | Nerede |
|---|---|
| Ne istendi, nasıl denendi, sonuç ne | [Kabul listesi](docs/kabul-listesi.md) |
| Denenemeyenler ve bilinen sınırlar | [Rapor](docs/rapor.md) |
| Android emülatöründen ve iPhone simülatöründen görüntüler | [`native-goruntuler` dalı](https://github.com/kscarfi-goaltesting/TofyGo-design-system/tree/native-goruntuler) |
| Her gönderimde koşan denetimler | [GitHub Actions](https://github.com/kscarfi-goaltesting/TofyGo-design-system/actions) |

Katkı kuralları: [kitabın katkı bölümü](kitap/katki.md), kısa özet [CLAUDE.md](CLAUDE.md).

## Haklar

TofyGo adı, logosu, Tofy ve çizimler TofyGo'nundur. Depo herkese açıktır, ama kod ve çizimler için bir kullanım lisansı verilmemiştir (`UNLICENSED`). İçindeki başkalarına ait parçalar kendi lisanslarıyla durur:

- Solar ikonları: [480 Design](https://github.com/480-Design/Solar-Icon-Set), CC BY 4.0
- Baloo 2 ve Atkinson Hyperlegible Next: SIL Open Font License 1.1
- React Aria ve öbür kod: `packages/react/dist/LICENSE-THIRD-PARTY.txt` (derlemede üretilir)
