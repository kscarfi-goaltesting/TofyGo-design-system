---
description: "React ve React Native için paketleri ekleme ve ilk ayar."
icon: download
tone: calm
keywords:
  - "expo"
  - "vite"
  - "npm"
  - "pnpm"
  - "metro"
  - "typescript"
  - "eslint"
---

# Kurulum

İki platformda da dört iş var: paketi ekleyin, sağlayıcıyı koyun, uygulamayı onunla açın, bir bileşen çizin.

{% hint style="info" %}
**Paketler GitHub’dan iner.** Hesap gerekmez. İçlerinde birbirlerinin adresi yazar, gerisini kendileri bulur.
{% endhint %}

{% stepper %}
{% step %}

### Paketi ekleyin

{% tabs %}

{% tab title="React" %}

{% code title="Terminal" %}
```bash
npm install \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-react-1.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-icons-1.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-art-1.0.0.tgz
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Terminal" %}
```bash
npm install \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-react-native-1.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-icons-1.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-art-1.0.0.tgz \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-motion-1.0.0.tgz
npx expo install expo-font lottie-react-native react-native-gesture-handler \
  react-native-keyboard-controller react-native-reanimated react-native-safe-area-context \
  react-native-svg react-native-worklets
```
{% endcode %}

{% endtab %}

{% endtabs %}

İkonlar ayrı pakettedir. Uygulamaya yalnızca kullandığınız ikon girer; telefonda bunun için ikonu kendi dosyasından alın.

pnpm kullanıyorsanız `pnpm-workspace.yaml` dosyasına şu satırı ekleyin. Yoksa adresle gelen iç paketleri kurmaz.

```yaml
blockExoticSubdeps: false
```

{% endstep %}

{% step %}

### Sağlayıcıyı bir kez koyun

{% tabs %}

{% tab title="React" %}

{% code title="Root.tsx" %}
```tsx
import '@tofygo/react/styles.css';
import '@tofygo/art/fonts.css';
import { AppProvider } from '@tofygo/react';
import App from './App';

export default function Root() {
  return (
    <AppProvider>
      <App />
    </AppProvider>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Root.tsx" %}
```tsx
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { fontSources } from '@tofygo/art/native';
import { AppProvider } from '@tofygo/react-native';
import App from './App';

export default function Root() {
  const [ready] = useFonts(fontSources);
  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <AppProvider>
        <App />
      </AppProvider>
    </SafeAreaProvider>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

Sağlayıcı temayı, dili, kitleyi, sesi ve hareketi taşır. Hiçbir şey vermezseniz cihazın ayarına uyar.

{% endstep %}

{% step %}

### Uygulamayı `Root` ile açın

{% tabs %}

{% tab title="React" %}

{% code title="main.tsx" %}
```tsx
import { createRoot } from 'react-dom/client';
import Root from './Root';

createRoot(document.getElementById('root')!).render(<Root />);
```
{% endcode %}

Vite projesi hazır bir `index.css` ile gelir. Onu silin: kendi rengi ve ortalaması ekranı bozar.

{% endtab %}

{% tab title="React Native" %}

{% code title="index.ts" %}
```tsx
import { registerRootComponent } from 'expo';
import Root from './Root';

registerRootComponent(Root);
```
{% endcode %}

Expo projesi açık temaya kilitli gelir. Koyu tema için şu satırı değiştirin.

{% code title="app.json" %}
```json
{ "expo": { "userInterfaceStyle": "automatic" } }
```
{% endcode %}

{% endtab %}

{% endtabs %}

{% endstep %}

{% step %}

### Bir bileşen çizin

{% tabs %}

{% tab title="React" %}

{% code title="Listen.tsx" %}
```tsx
import { ListenIcon } from '@tofygo/icons';
import { Button } from '@tofygo/react';

<Button icon={ListenIcon}>Listen</Button>;
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Listen.tsx" %}
```tsx
import { ListenIcon } from '@tofygo/icons/icons/Listen';
import { Button } from '@tofygo/react-native';

<Button icon={ListenIcon}>Listen</Button>;
```
{% endcode %}

{% endtab %}

{% endtabs %}

Mor bir buton gördüyseniz kurulum bitti.

{% endstep %}
{% endstepper %}

<figure><picture><source srcset="../.gitbook/assets/kapak/button--primary-dar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/kapak/button--primary-dar.png" alt="Mor Continue butonu"></picture></figure>

## React Native için ek paketler

Bu paketlerin sürümünü uygulamanız belirler. Kütüphane yalnızca aralığı söyler.

| Paket | Aralık | Ne için |
| --- | --- | --- |
| `react-native` | `0.88.x` | Temel |
| `react-native-reanimated` | `~4.7.0` | Hareket |
| `react-native-worklets` | `0.13.x` | Hareketin ayrı iş parçacığı |
| `react-native-gesture-handler` | `^3.3.0` | Sürükleme |
| `react-native-svg` | `^15.16.0` | İkon ve çizim |
| `lottie-react-native` | `^7.5.0` | Tofy’nin hareketleri |
| `react-native-safe-area-context` | `^5.11.0` | Çentik ve kenar payı |
| `react-native-keyboard-controller` | `^1.22.0` | Klavye açılınca form |

Tofy’nin hareket dosyaları `.lottie` uzantılıdır. Metro’ya bunu bir kez söyleyin.

{% code title="metro.config.js" %}
```js
const { getDefaultConfig } = require('expo/metro-config');
const { withCharacterMotion } = require('@tofygo/motion/metro');

module.exports = withCharacterMotion(getDefaultConfig(__dirname));
```
{% endcode %}

## Kod denetçisi (lint)

İsterseniz kuralları araç denetler: elle yazılan renk, olmayan token, gölge, çocuğa söylenmeyen söz.

{% code title="Terminal" %}
```bash
npm install --save-dev eslint typescript-eslint stylelint \
  https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-lint-1.0.0.tgz
```
{% endcode %}

{% code title="eslint.config.mjs" %}
```js
import tofygo from '@tofygo/lint';

export default [
  ...tofygo.configs.recommended,
  // Her ekran çocuk ekranı sayılır.
  // Yetişkin klasörünü siz söylersiniz.
  {
    files: ['src/parent/**'],
    rules: {
      'tofygo/no-forbidden-copy': ['error', { audience: 'parent' }],
    },
  },
];
```
{% endcode %}

## Sağlayıcının ayarları

| Ayar | Değer | Verilmezse |
| --- | --- | --- |
| `theme` | `light`, `dark`, `auto` | Cihazın teması |
| `audience` | `child`, `adult` | Çocuk ekranı |
| `contrast` | `normal`, `high`, `auto` | Cihazın ayarı |
| `motion` | `auto`, `reduce` | Cihazın ayarı |
| `locale` | `en`, `tr` | İngilizce |
| `messages` | Değişen sözler | [Hazır metinler](../metin/hazir-metinler.md) |
| `onSound` | Ses çalan işlev | Ses yok |
| `onHaptic` | Titreşim veren işlev | Titreşim yok |
| `createAudio`, `createVideo` | Yalnızca React Native: [çalıcıyı kuran işlev](ses-ve-video.md) | Ses ve video çalmaz |

{% content-ref url="ilk-ekran.md" %}
[ilk-ekran.md](ilk-ekran.md)
{% endcontent-ref %}
