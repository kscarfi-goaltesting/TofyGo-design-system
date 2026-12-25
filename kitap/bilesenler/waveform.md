---
description: "Sesin sürdüğünü gösteren çubuklar."
icon: volume-high
tone: play
keywords:
  - "Waveform"
  - "ses dalgası"
  - "Ses ve konuşma"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Waveform

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Ses ve konuşma](grup-ses-ve-konusma.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=waveform--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=waveform--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/waveform--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Çocuk konuşurken onu duyduğumuz görünecekse.
- Bir ses çalarken ekranda da bir şey kıpırdayacaksa.
- Kısa bir sesin neresinde olunduğu gösterilecekse: `progress`.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Bir işin sürdüğü gösterilecekse: [Spinner](spinner.md)
- Görevde ilerleme gösterilecekse: [LessonProgress](lesson-progress.md)
- Çocuk sesin içinde ileri geri gidecekse: [AudioPlayer](audio-player.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/waveform/with-word-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/waveform/with-word-yap.png" alt="Yap: Dalganın yanında kelime de var."></picture></figure>

{% hint style="success" %}
**Yap.** Dalganın yanında kelime de var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/waveform/with-word-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/waveform/with-word-yapma.png" alt="Yapma: Ekranda yalnızca dalga var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ekranda yalnızca dalga var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Dalga süstür ve ekran okuyucu onu atlar. Ne olduğunu yazı söyler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/waveform/not-score-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/waveform/not-score-yap.png" alt="Yap: Dalga yalnızca &quot;duyuyorum&quot; diyor."></picture></figure>

{% hint style="success" %}
**Yap.** Dalga yalnızca "duyuyorum" diyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/waveform/not-score-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/waveform/not-score-yapma.png" alt="Yapma: Dalga not gibi kullanılmış."></picture></figure>

{% hint style="danger" %}
**Yapma.** Dalga not gibi kullanılmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yüksek ses iyi söyleyiş demek değildir. Sessiz konuşan çocuk kendini kötü hissetmemeli.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/waveform/one-wave-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/waveform/one-wave-yap.png" alt="Yap: Ekranda tek dalga."></picture></figure>

{% hint style="success" %}
**Yap.** Ekranda tek dalga.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/waveform/one-wave-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/waveform/one-wave-yapma.png" alt="Yapma: Her satırda ayrı bir dalga oynuyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her satırda ayrı bir dalga oynuyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Aynı anda kıpırdayan üç şeyden hiçbiri okunmaz. Yalnızca çalan ses oynar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/waveform/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/waveform/parcalar.png" alt="Waveform bileşeninin numaralı parçaları: 1 Çubuk"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Çubuk.** Ses yükseldikçe uzar. Sessizlikte bir noktaya iner.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Çubuk | Ara | Varsayılan |
| --- | --- | --- | --- | --- |
| **md** | 32 px | 4 px | 4 px | Her ekranda |
| **lg** | 56 px | 8 px | 4 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dinlerken** | Çubuklar `level` ile uzar. `useSpeech().level` doğrudan verilir. |
| **Çalarken** | Çubuklar sırayla inip kalkar. Gerçek sesin ölçümü değildir. |
| **Azaltılmış hareket** | Çubuklar durur. Ne olduğunu yanındaki yazı söyler. |
| **Dar kap** | Boyu sabittir: `md` 68, `lg` 200 px. Kapla birlikte uzamaz ve daralmaz. |
| **Uzun metin** | Yoktur: yazı taşımaz. Ne olduğunu yanındaki söz anlatır. |
| **Boş hâl** | Ses yokken çubuklar kısa ve durgundur, yeri değişmez. |
| **Hata hâli** | Yoktur: gelmeyen sesi `AudioButton` ya da `SpeakButton` söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Ses yükselince** | Çubuk uzar, alçalınca kısalır. | `motion.state` |
| **Çalarken** | Çubuklar sırayla inip kalkar. | `motion.icon` `delay.step` |
| **Ses bitince** | Çubuklar yerlerine oturur. | `motion.place` |

{% tabs %}

{% tab title="React" %}

{% code title="waveform.css" %}
```css
/* Ses yükselince */
.waveform__bar {
  transform: scaleY(var(--level));
  transition: transform var(--tg-motion-state);
}

/* Ses bitince */
.waveform__item {
  transform: translateY(var(--y));
  transition: transform var(--tg-motion-place);
}
```
{% endcode %}

{% code title="Bileşenle" %}
```tsx
<Icon icon={StarIcon} playing={playing} />
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { StarIcon } from '@tofygo/icons';
import { Icon, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Ses yükselince
<Animated.View
  style={[
    { transform: [{ scaleY: level }] },
    transition(t.motion.state, 'transform'),
  ]}
/>

// Çalarken
<Icon icon={StarIcon} playing={playing} />

// Ses bitince
<Animated.View
  style={[
    { transform: [{ translateY: y }] },
    transition(t.motion.place, 'transform'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Dalganın kendi yazısı yoktur. Yanındaki yazı ne olduğunu söyler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *I’m listening.* | *Recording…* |
| Yetişkin | *Lesson audio, 2 minutes* | *Waveform* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Hiçbir şey söylenmez.

- Ekran okuyucu dalgayı atlar. Durumu yanındaki yazı ya da buton söyler.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="WaveformExample.tsx" %}
```tsx
import { Stack, Text, Waveform, useSpeech, type CreateSpeech } from '@tofygo/react';

export default function Example({ createSpeech }: { createSpeech: CreateSpeech }) {
  const speech = useSpeech({ createSpeech });
  const listening = speech.phase === 'listening';
  return (
    <Stack gap="xs" align="center">
      <Waveform state={listening ? 'listening' : 'idle'} level={speech.level} size="lg" />
      <Text strong>{listening ? 'I’m listening.' : 'Ready when you are.'}</Text>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="WaveformExample.tsx" %}
```tsx
import { Stack, Text, Waveform, useSpeech, type CreateSpeech } from '@tofygo/react-native';

export default function Example({ createSpeech }: { createSpeech: CreateSpeech }) {
  const speech = useSpeech({ createSpeech });
  const listening = speech.phase === 'listening';
  return (
    <Stack gap="xs" align="center">
      <Waveform state={listening ? 'listening' : 'idle'} level={speech.level} size="lg" />
      <Text strong>{listening ? 'I’m listening.' : 'Ready when you are.'}</Text>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `state` | `'idle' \| 'playing' \| 'listening'` | `'idle'` | Sessiz, çalıyor ya da dinliyor. |
| `level` | `SoundLevel` | `0` | Sesin yüksekliği, 0 ile 1 arası ya da `useSpeech().level`. `listening` iken çubuklar bununla uzar. |
| `progress` | `number` |  | 0 ile 1 arası: çalınan kısım dolu görünür. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `tone` | `'default' \| 'inherit'` |  | `inherit` bulunduğu yazının rengini alır. |

### Store

Değeri tutan, değişince haber veren küçük depo. React dışından da kullanılır; işlevleri tek başına da verilebilir.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `get` (zorunlu) | `() => S` |  |  |
| `set` (zorunlu) | `(next: S) => void` |  |  |
| `subscribe` (zorunlu) | `(listener: () => void) => () => void` |  |  |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLSpanElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Waveform okur: 9 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `waveform.bar.md` | 4 px | `ref.size.4` |
| `waveform.bar.lg` | 8 px | `ref.size.8` |
| `waveform.dip` | 0.35 |  |
| `waveform.empty` | açık `#d7cbf7`, koyu `#5b4386` | `fill.progress.empty` |
| `waveform.full` | açık `#8350da`, koyu `#b596e9` | `fill.progress.full` |
| `waveform.gap.md` | 4 px | `ref.size.4` |
| `waveform.gap.lg` | 4 px | `ref.size.4` |
| `waveform.height.md` | 32 px | `ref.size.32` |
| `waveform.height.lg` | 56 px | `ref.size.56` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.step` `motion.icon` `motion.place` `motion.state` `radius.bar` `scale.mark`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SpeakButton</strong></td><td>Çocuğun konuşmasını dinleyen büyük mikrofon butonu.</td><td><a href="speak-button.md">speak-button.md</a></td><td></td></tr><tr><td><strong>AudioButton</strong></td><td>Bir kelimeyi ya da cümleyi çalan büyük buton.</td><td><a href="audio-button.md">audio-button.md</a></td><td></td></tr><tr><td><strong>AudioPlayer</strong></td><td>Hikâye gibi uzun bir sesi çalar ve yazılı hâlini gösterir.</td><td><a href="audio-player.md">audio-player.md</a></td><td></td></tr></tbody></table>
