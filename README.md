# TofyGo Design System

Sekiz yaş ve üstü çocukların İngilizce yolculuğu için tek tasarım dili: web'de ve telefonda aynı bileşen, aynı hareket, aynı ses.

<p align="center">
  <picture>
    <source srcset="docs/gorsel/tanitim-koyu.webp" media="(prefers-color-scheme: dark)">
    <img src="docs/gorsel/tanitim.webp" alt="Gerçek ekranlar: öğretmen paneli, karşılama ve cevaplanan soru" width="960">
  </picture>
</p>

**[Belgeyi açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/)** · **[Web bileşenlerini deneyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/)** · **[Telefon önizlemesine bakın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/)**

## Bir dakikada başlayın

### React

<!-- ds:begin kur-web -->
```bash
npm install \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v3.0.0/tofygo-react-3.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v3.0.0/tofygo-icons-3.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v3.0.0/tofygo-art-3.0.0.tgz
```

`src/App.tsx`:

```tsx
import '@tofygo/react/styles.css';
import '@tofygo/art/fonts.css';
import { ListenIcon } from '@tofygo/icons';
import { AppProvider, Button, SafeAreaScreen } from '@tofygo/react';

export default function App() {
  return (
    <AppProvider>
      <SafeAreaScreen>
        <Button icon={ListenIcon} onPress={() => console.log('Listen')}>
          Listen
        </Button>
      </SafeAreaScreen>
    </AppProvider>
  );
}
```

Vite projesi hazır bir `src/index.css` ile gelir. `src/main.tsx` içindeki satırıyla birlikte silin: kendi rengi ve ortalaması ekranı bozar.
<!-- ds:end -->

### React Native

Expo projesinde:

<!-- ds:begin kur-telefon -->
```bash
npm install \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v3.0.0/tofygo-react-native-3.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v3.0.0/tofygo-icons-3.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v3.0.0/tofygo-art-3.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v3.0.0/tofygo-motion-3.0.0.tgz
npx expo install expo-font \
  lottie-react-native \
  react-native-gesture-handler \
  react-native-keyboard-controller \
  react-native-reanimated \
  react-native-safe-area-context \
  react-native-svg \
  react-native-worklets
```

`metro.config.js`, karakterin hareket dosyaları için:

```js
const { getDefaultConfig } = require('expo/metro-config');
const { withCharacterMotion } = require('@tofygo/motion/metro');

module.exports = withCharacterMotion(getDefaultConfig(__dirname));
```

`App.tsx`:

```tsx
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { fontSources } from '@tofygo/art/native';
import { ListenIcon } from '@tofygo/icons/icons/Listen';
import { AppProvider, Button, SafeAreaScreen } from '@tofygo/react-native';

export default function App() {
  const [ready] = useFonts(fontSources);
  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <AppProvider>
        <SafeAreaScreen>
          <Button icon={ListenIcon} onPress={() => console.log('Listen')}>
            Listen
          </Button>
        </SafeAreaScreen>
      </AppProvider>
    </SafeAreaProvider>
  );
}
```
<!-- ds:end -->

Koyu mod, büyük yazı ve azaltılmış hareket kendiliğinden çalışır. Expo projesi açık temaya kilitli gelir: `app.json` içinde `userInterfaceStyle` değerini `automatic` yapın. Lint kuralları ve pnpm'in istediği satır [kurulum sayfasındadır](https://kscarfi-goaltesting.github.io/TofyGo-design-system/baslangic/kurulum/).

## İçinde ne var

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

## Kim nereye bakar

| Siz | Önce | Sonra |
| --- | --- | --- |
| **Tasarımcı** | [İlkeler](https://kscarfi-goaltesting.github.io/TofyGo-design-system/temeller/ilkeler/) | [Renk](https://kscarfi-goaltesting.github.io/TofyGo-design-system/temeller/renk/), [hareket](https://kscarfi-goaltesting.github.io/TofyGo-design-system/temeller/hareket/), [Figma değişkenleri](https://kscarfi-goaltesting.github.io/TofyGo-design-system/temeller/tokenlar/) |
| **Geliştirici** | [Kurulum](https://kscarfi-goaltesting.github.io/TofyGo-design-system/baslangic/kurulum/) | [Yarım saatte soru ekranı](https://kscarfi-goaltesting.github.io/TofyGo-design-system/baslangic/ilk-ekran/), [bütün bileşenler](https://kscarfi-goaltesting.github.io/TofyGo-design-system/bilesenler/) |
| **Ürün yöneticisi** | [Örnek ekranlar](https://kscarfi-goaltesting.github.io/TofyGo-design-system/ekranlar/) | [Kabul listesi](docs/kabul-listesi.md), [kararlar](docs/decisions/) |
| **Yapay zekâ aracı** | [AGENTS.md](AGENTS.md) | [DESIGN.md](DESIGN.md), [llms.txt](llms.txt), [MCP sunucusu](https://kscarfi-goaltesting.github.io/TofyGo-design-system/yapay-zeka/) |

## Nasıl kurulu

<p align="center">
  <picture>
    <source srcset="docs/gorsel/mimari-koyu.webp" media="(prefers-color-scheme: dark)">
    <img src="docs/gorsel/mimari.webp" alt="Sekiz katman, üstten alta: ekran, ürün bileşeni, birleşik bileşen, temel bileşen, temel parça, bileşen token'ı, anlamsal token, marka paketi" width="520">
  </picture>
</p>

Her katman yalnızca altındakini kullanır; tersini bir test düşürür. Marka en altta tek klasördür. Bileşen onun adını, rengini ve sesini bilmez.

### Yeni marka çıkarın

Boş marka klasörünü açın. Komut eksikleri sırayla söyler.

```bash
pnpm marka:yeni acme --ad "Acme"
```

Tek renk verin, öbürleri ondan çıkar. Her çift dört modda ölçülür.

```bash
pnpm marka:renk acme brand=#0b7a5b
```

Font, köşe ve logo da gelince bütün bileşenler yeni markayla açılır. Bileşen koduna dokunulmaz.

<p align="center">
  <picture>
    <source srcset="docs/gorsel/markalar-koyu.webp" media="(prefers-color-scheme: dark)">
    <img src="docs/gorsel/markalar.webp" alt="Aynı cevap ekranı üç markada. TofyGo mor ve ayılı, Kerte petrol yeşili ve köşeli, Pırpır mavi ve yuvarlak" width="960">
  </picture>
</p>

Soldan sağa: TofyGo, Kerte ve Pırpır. Son ikisi sistemi denemek için uydurulmuş markalardır. Örnek ekranların hepsi üç markada yan yana: [Markalar](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-markalar--belge).

```bash
BRAND=acme pnpm storybook
```

Adım adım: [Yeni marka çıkarma](https://kscarfi-goaltesting.github.io/TofyGo-design-system/baslangic/yeni-marka/). Kararın gerekçesi: [Marka tek klasördür](docs/decisions/0015-marka-paketi.md).

## Kısa örnekler

Örneklerdeki kod iki platformda da aynıdır. Telefonda yalnızca paketin adı değişir: `@tofygo/react-native`.

### Tema ve kitle

İçteki sağlayıcı yalnızca sizin verdiğinizi değiştirir. Yetişkin ekranında yazılar ve boylar küçülür.

<!-- ds:begin tema-kitle -->
```tsx
import { AppProvider, Button, Heading, Stack } from '@tofygo/react';

export function ParentArea() {
  return (
    <AppProvider theme="dark" audience="adult">
      <Stack>
        <Heading level={2}>This week</Heading>
        <Button>See the report</Button>
      </Stack>
    </AppProvider>
  );
}
```
<!-- ds:end -->

### Biçim

Hap biçim tek prop'tur. Verilmezse markanın biçimi kullanılır.

<!-- ds:begin bicim -->
```tsx
import { Button, SearchField, Stack } from '@tofygo/react';

export function FindCity({ onSearch }: { onSearch: () => void }) {
  return (
    <Stack>
      <SearchField label="Find a city" shape="pill" />
      <Button shape="pill" onPress={onSearch}>
        Search
      </Button>
    </Stack>
  );
}
```
<!-- ds:end -->

### Silme ve hata

Kırmızı yalnızca yetişkinin gördüğü silme ve hatadadır. Çocuğun yanlış cevabı sarıdır ve "Not yet" der.

<!-- ds:begin danger -->
```tsx
import { useState } from 'react';
import { TrashIcon } from '@tofygo/icons';
import { AlertDialog, Button } from '@tofygo/react';

export function DeleteClass({ onDelete }: { onDelete: () => Promise<void> }) {
  const [asking, setAsking] = useState(false);
  return (
    <>
      <Button variant="danger" icon={TrashIcon} onPress={() => setAsking(true)}>
        Delete the class
      </Button>
      <AlertDialog
        open={asking}
        onOpenChange={setAsking}
        title="Delete class 4A?"
        description="24 children leave the class. You cannot undo this."
        confirmLabel="Delete class 4A"
        onConfirm={onDelete}
      />
    </>
  );
}
```
<!-- ds:end -->

### Ses ve titreşim

Bileşen ses dosyası istemez, bir an ister: basış, doğru cevap, damga. Oynatıcı o anın sesini ve titreşimini görüntüyle aynı karede verir. Efekt, müzik ve titreşim kapalı başlar.

<!-- ds:begin ses -->
```tsx
import type { ReactNode } from 'react';
import { createPlayer } from '@tofygo/player';
import { AppProvider } from '@tofygo/react';

const player = createPlayer();

export function Root({ children }: { children: ReactNode }) {
  return <AppProvider player={player}>{children}</AppProvider>;
}
```
<!-- ds:end -->

## Klasörler

| Klasör | İçinde |
| --- | --- |
| [`brands`](brands) | Markalar: renk, yazı, logo, karakter, ikon ve sesler |
| [`packages/tokens`](packages/tokens) | Token kaynağı ve CSS, React Native, Figma çıktıları |
| [`packages/core`](packages/core) | İki kütüphanenin ortak prop tipleri, mantığı ve hazır metinleri |
| [`packages/react`](packages/react), [`packages/react-native`](packages/react-native) | İki kütüphane |
| [`packages/player`](packages/player) | Ses ve titreşim oynatıcısı |
| [`packages/icons`](packages/icons), [`packages/art`](packages/art), [`packages/motion`](packages/motion) | İkonlar, çizimler ve fontlar, hareketler |
| [`packages/lint`](packages/lint), [`packages/mcp-server`](packages/mcp-server) | Lint kuralları ve yapay zekâ aracı |
| [`apps/docs`](apps/docs), [`apps/docs-native`](apps/docs-native) | İki Storybook |
| [`apps/mobile`](apps/mobile) | Hikâyeleri Android ve iPhone'da çizen uygulama |
| [`kitap`](kitap), [`apps/kitap`](apps/kitap) | Belge ve onu siteye çeviren derleyici |
| [`docs`](docs) | Kararlar, bileşen matrisi, denetim kayıtları |

## Komutlar

Önce bir kez:

```bash
pnpm install
```

| Komut | Ne yapar |
| --- | --- |
| `pnpm storybook` | Web bileşenlerini açar |
| `pnpm storybook:native` | Telefon bileşenlerini tarayıcıda açar |
| `pnpm marka` | Token, ikon, çizim ve sesleri kaynaktan yeniden üretir |
| `pnpm icons:add` | Solar'dan ikon ekler; `pnpm icons:new` yenisini çizer |
| `pnpm kitap` | Belge sitesini derler |
| `pnpm verify` | Bütün kalite kapılarını koşar; `--list` adımları gösterir |

## Desteklenenler

<!-- ds:begin destek -->
| Nerede | En eski |
| --- | --- |
| Chrome ve Edge | 120 |
| Safari: Mac, iPhone, iPad | 16.4 |
| Firefox | 121 |
| Samsung Internet | 25 |
| iPhone ve iPad uygulaması | iOS ve iPadOS 16.4 |
| Android uygulaması | Android 7 |
| React | 19 |
| Expo ve React Native | 58 ve 0.88 |
| Bu depoda çalışmak için | Node 22.18.0, pnpm 12 |
<!-- ds:end -->

En eski sürümler, kodun kullandığı özelliklerden ve kurulu paketlerden hesaplanır. Denetimler Chromium, Firefox ve Safari'nin motorunda koşar.

## Sürüm ve katkı

- **Sürümler** [GitHub'dan iner](https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases). Numaranın ne anlattığı [sürümler sayfasındadır](https://kscarfi-goaltesting.github.io/TofyGo-design-system/surumler/).
- **Yayın** kendiliğindendir. `main` dalına giden her değişiklik [bütün kapılardan](https://github.com/kscarfi-goaltesting/TofyGo-design-system/actions) geçer, sonra site yenilenir.
- **Bir bileşen tek commit'tir:** iki platformun kodu, testi, örneği ve belgesi birlikte gider.
- **Adım adım:** [katkı sayfası](https://kscarfi-goaltesting.github.io/TofyGo-design-system/katki/). Kısa özeti [CLAUDE.md](CLAUDE.md) içindedir.

## Bilinen sınırlar

- Bileşenler Android emülatöründe ve iPhone simülatöründe çizildi. Gerçek telefonda ve tablette denenmedi.
- Ekran okuyucu adları ve sıraları testlidir. VoiceOver, TalkBack ve NVDA ile dinlenmedi.
- Titreşim, tarayıcıda yalnızca Android'deki Chrome'da çalışır.
- iPhone'daki Safari videoyu tam ekran yapmaya izin vermez. Buton orada görünmez.
- Paketler bir kayıt deposunda değildir; adresleriyle kurulur.

Denenemeyenlerin tamamı [raporda](docs/rapor.md) yazar.

## Haklar

© 2026 TofyGo. Tüm hakları saklıdır. Kod, tokenlar, belgeler, çizimler, sesler, TofyGo adı, logosu ve Tofy açık kaynak değildir.

Deponun herkese açık olması kullanım izni vermez. Yazılı izin olmadan kopyalanamaz ve başka bir üründe kullanılamaz. Metnin tamamı: [LICENSE](LICENSE).

Başkalarına ait parçalar kendi lisanslarıyla durur:

- **Solar ikonları:** [480 Design](https://github.com/480-Design/Solar-Icon-Set), CC BY 4.0
- **Baloo 2 ve Atkinson Hyperlegible Next:** SIL Open Font License 1.1
- **React Aria ve öbür kod:** `packages/react/dist/LICENSE-THIRD-PARTY.txt`, derlemede üretilir
