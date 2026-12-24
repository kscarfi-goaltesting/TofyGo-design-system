---
description: "Önce kelime duyulur. Efekt onun arkasında kalır."
icon: volume-high
tone: sun
keywords:
  - "efekt"
  - "haptic"
  - "sound"
---

# Ses ve titreşim

## Dört ses ailesi

<figure><img src="../.gitbook/assets/sema/ses/aileler.svg" alt="Dört ses ailesi ve düzeyleri: tahta, kâğıt, mürekkep, ıslık"></figure>

Her nokta bir sestir. Sağa gittikçe ses yükselir.

{% content-ref url="ses-listesi.md" %}
[ses-listesi.md](ses-listesi.md)
{% endcontent-ref %}

## Kurallar

- Ses ve titreşim varsayılan olarak kapalıdır. Uygulama açar.
- İngilizce kelime çalarken hiçbir efekt çalmaz.
- Her sesin görsel karşılığı vardır. Sesi kapatan çocuk hiçbir şey kaçırmaz.
- Efektler kelimenin düzeyine göre hazırlandı; ayrıca kısılmaz.
- Art arda gelen doğru cevapta aynı ses yinelenmez, dört çeşit sırayla çalar.

## Titreşim

| Ne zaman | Token | Cihazda |
| --- | --- | --- |
| Dokununca | `haptic.tap` | Seçim |
| Butona basınca | `haptic.press` | Hafif darbe |
| Doğru cevapta | `haptic.correct` | Başarı bildirimi |
| Henüz değilde | `haptic.not-yet` | Hafif darbe |
| Damga basınca | `haptic.stamp` | Ağır darbe |
| Kutlamada | `haptic.celebrate` | Başarı bildirimi |

{% hint style="info" %}
Yanlış cevapta uyarı titreşimi yoktur. Yanlış cevap cezalandırılmaz.
{% endhint %}

## Kod

Bileşen sesin adını ister, uygulama çalar. Efektler `@tofygo/motion` paketindedir. Telefonda kuruludur, web’e siz eklersiniz.

{% code title="Terminal, yalnızca web" %}
```bash
npm install https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v1.0.0/tofygo-motion-1.0.0.tgz
```
{% endcode %}

{% tabs %}

{% tab title="React" %}

{% code title="Root.tsx" %}
```tsx
import { loadSound } from '@tofygo/motion';
import { TofyProvider } from '@tofygo/react';

<TofyProvider
  onSound={async (name) => {
    await new Audio(await loadSound(name)).play();
  }}
>
  <App />
</TofyProvider>;
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Root.tsx" %}
```tsx
import { createAudioPlayer } from 'expo-audio';
import { soundSources } from '@tofygo/motion/native';
import { TofyProvider, type SoundName } from '@tofygo/react-native';

/** Efekti çalar, bitince çalıcıyı bırakır. Bırakılmayan çalıcılar bellekte birikir. */
const playSound = (name: SoundName) => {
  const player = createAudioPlayer(soundSources[name][0]);
  player.addListener('playbackStatusUpdate', (status) => {
    if (status.didJustFinish || status.error) player.remove();
  });
  player.play();
};

<TofyProvider onSound={playSound}>
  <App />
</TofyProvider>;
```
{% endcode %}

{% endtab %}

{% endtabs %}

Titreşim için `onHaptic` aynı yolla verilir. Öğretilen kelimenin sesi ayrıdır: [Ses, video ve mikrofon](../baslangic/ses-ve-video.md).
