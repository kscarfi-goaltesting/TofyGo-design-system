---
description: "Bir kelimeyi ya da cümleyi çalan büyük buton."
icon: volume-high
tone: play
keywords:
  - "AudioButton"
  - "dinle ses butonu kelimeyi çal hoparlör"
  - "listen play sound pronounce speaker"
  - "Ses ve konuşma"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# AudioButton

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Ses ve konuşma](grup-ses-ve-konusma.md) | React ve React Native | Çocuk | [Storybook'ta 7 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/audio-button--belge) |

## Ne zaman kullanılır

- Çocuk bir kelimeyi ya da kısa bir cümleyi duyacaksa.
- Dinleme sorusunda soru sesle soruluyorsa.
- Kelimeyi bir de yavaş duyması iyi olacaksa: `slow`.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=audio-button--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=audio-button--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Ses bir hikâye kadar uzunsa: [AudioPlayer](audio-player.md)
- Çocuk kendisi konuşacaksa: [SpeakButton](speak-button.md)
- Buton ses dışında bir iş yapıyorsa: [IconButton](icon-button.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-button/word-near-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-button/word-near-yap.png" alt="Doğru: Buton kelimenin hemen altında."></picture></figure>

{% hint style="success" %}
**Doğru.** Buton kelimenin hemen altında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-button/word-near-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-button/word-near-yapma.png" alt="Yanlış: Kelime bir kartta, butonu ötekinde."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kelime bir kartta, butonu ötekinde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk hangi sesin hangi kelimeye ait olduğunu yerinden anlar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-button/slow-small-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-button/slow-small-yap.png" alt="Doğru: Yavaş dinleme küçük ve sakin."></picture></figure>

{% hint style="success" %}
**Doğru.** Yavaş dinleme küçük ve sakin.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-button/slow-small-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-button/slow-small-yapma.png" alt="Yanlış: İki büyük mor buton yan yana."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İki büyük mor buton yan yana.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İki eş buton arasında çocuk seçim yapmak zorunda kalır. Önce normal hız duyulur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-button/hide-answer-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-button/hide-answer-yap.png" alt="Doğru: `label` &quot;Listen to the word&quot; diyor."></picture></figure>

{% hint style="success" %}
**Doğru.** `label` "Listen to the word" diyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-button/hide-answer-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-button/hide-answer-yapma.png" alt="Yanlış: Dinleme sorusunda buton cevabı okuyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Dinleme sorusunda buton cevabı okuyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu butonun adını söyler. Ad cevabı taşırsa soru biter.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-button/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-button/parcalar.png" alt="AudioButton bileşeninin numaralı parçaları: 1 Yastık, 2 İkon, 3 İz"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Yastık.** 56, 80 ya da 96 px. Yazısı yoktur, hoparlör her dilde aynı şeyi söyler.
2. **İkon.** Hoparlör. Yavaş dinlemede kaplumbağa.
3. **İz.** Ses sürdükçe butonun çevresinde durur.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Köşe | Varsayılan |
| --- | --- | --- | --- |
| **md** | 56 px | 20 px |  |
| **lg** | 80 px | 28 px | Çocuk |
| **xl** | 96 px | 32 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Çalarken yeniden dokununca** | Ses baştan başlar. İki kez basan çocuk sessizlik değil kelimeyi duyar. |
| **Başka bir ses başlayınca** | Bu ses durur. Aynı anda tek ses çalar. |
| **Efektler** | Ses sürerken bütün efektler susar. Butonun kendi tıklama sesi de yoktur. |
| **Boş hâl** | Ses henüz gelmemişken buton basılır kalır. Bir saniye sonra ikonun yerine pati gelir. |
| **Hata hâli** | Ses gelmezse ikon değişir ve altında “No sound right now. Try again.” yazar. Yeniden dokununca yeniden dener. |
| **Paylaşılan ses** | Aynı sesi ekrandaki başka bir buton da çalacaksa `source` olarak `useAudio` sonucu verilir. |
| **Sesi uygulama çalıyorsa** | `source` verilmez. `onPress`, `playing` ve `loading` kullanılır. |
| **Native** | Sesi çalan parçayı uygulama `AppProvider` ile verir. Web'de verilmezse tarayıcı çalar. |
| **Dar kap** | Butonun boyu değişmez. Altındaki söz iki kısa satırdır: buton parmağın altında kalır, yanındaki soru sıkışmaz. |
| **Uzun metin** | Kelime butonda görünmez, ekran okuyucu tamamını söyler. Altındaki söz alt satıra iner. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | 2 px iner ve bir ton koyulaşır, bırakınca döner. | `motion.press-in` `motion.press-out` `motion.trace` |
| **Ses başlayınca** | Hoparlörün dalgası bir kez yayılır, çevresinde iz açılır. | `motion.icon` `motion.place` `motion.fade` |
| **Ses bitince** | İz silinir. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="audio-button.css" %}
```css
/* Basınca */
.audio-button {
  transition: transform var(--tg-motion-press-out);
}

.audio-button:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.audio-button__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.audio-button:active .audio-button__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

/* Ses başlayınca */
.audio-button__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Ses bitince */
.audio-button__mark[data-closing] {
  animation: tg-fade-out var(--tg-motion-fade) forwards;
}
```
{% endcode %}

{% code title="Bileşenle" %}
```tsx
<Icon icon={StarIcon} playKey={count} />
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { StarIcon } from '@tofygo/icons';
import { Icon, animate, fade, fadeOut, settleFrom, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Basınca
<Animated.View
  style={[
    { transform: [{ translateY: pressed ? t.offset.press : 0 }] },
    transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
  ]}
/>

<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>

// Ses başlayınca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

<Icon icon={StarIcon} playKey={count} />

// Ses bitince
<Animated.View style={animate([fadeOut, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- `text` çalınan yazının aynısıdır.
- Cevabı ele veriyorsa `label` verilir ve cevabı söylemez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Listen to the word* | *Click to play audio* |
| Çocuk | *Listen: umbrella* | *umbrella.mp3* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Listen: umbrella, button
>
> Listen slowly: umbrella, button
>
> The sound is coming…
>
> No sound right now. Try again.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter ya da Boşluk</kbd> | Çalar. Çalıyorsa baştan başlatır. |

- Butonun adı çalarken değişmez: okuyucu kelimenin üstüne konuşmaz.
- Söylenen kelime ekranda yazıyla da bulunur.
- Butonun adında kelime İngilizce, gerisi arayüzün dilinde okunur. Native’de ad tek dil taşır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="AudioButtonExample.tsx" %}
```tsx
import { AudioButton, Stack, Text, type AudioSource } from '@tofygo/react';

export default function Example({ word = 'umbrella', source = '/words/umbrella.mp3' }: { word?: string; source?: AudioSource }) {
  return (
    <Stack gap="sm" align="center">
      <Text size="word">{word}</Text>
      <Stack direction="horizontal" gap="md" align="center">
        <AudioButton text={word} source={source} />
        <AudioButton text={word} source={source} slow />
      </Stack>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="AudioButtonExample.tsx" %}
```tsx
import { AudioButton, Stack, Text, type AudioSource } from '@tofygo/react-native';

export default function Example({ word = 'umbrella', source = require('./words/umbrella.mp3') }: { word?: string; source?: AudioSource }) {
  return (
    <Stack gap="sm" align="center">
      <Text size="word">{word}</Text>
      <Stack direction="horizontal" gap="md" align="center">
        <AudioButton text={word} source={source} />
        <AudioButton text={word} source={source} slow />
      </Stack>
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
| `text` (zorunlu) | `string` |  | Çalınan yazı. Ekran okuyucu "Listen: cat" der. Cevabı ele veriyorsa `label` verilir. |
| `label` | `string` |  | Cevabı söylemeyen ad: "Listen to the word". |
| `source` | `AudioSource \| SharedAudio` |  | Sesin yeri ya da `useAudio`'nun verdiği ses. Ses telaffuz listesinden gelir. |
| `onPress` | `() => void` |  | Butona basılınca. Sesi uygulama kendi çalıcısıyla çalıyorsa `playing` ile birlikte verilir. |
| `playing` | `boolean` |  | Uygulama sesi çalarken `true`. |
| `loading` | `boolean` |  | Ses gelirken `true`. |
| `onEnd` | `() => void` |  | Sonuna gelince çalışır. |
| `slow` | `boolean` |  | Aynı kelimeyi 0,75 hızında çalar. İkonu kaplumbağa olur, sesin perdesi değişmez. |
| `size` | `'md' \| 'lg' \| 'xl'` | `slow ? 'md' : 'lg'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |

### SharedAudio

`useAudio`'nun verdiği ses. Ekranın kendisi çalar: soru ile çubuktaki "Listen" aynı sesi paylaşır.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `playing` (zorunlu) | `boolean` |  | Şu an çalıyor. |
| `loading` (zorunlu) | `boolean` |  | Ses geliyor. |
| `failed` (zorunlu) | `boolean` |  | Ses gelmedi. |
| `play` (zorunlu) | `() => void` |  | Kaldığı yerden çalar. Bitmişse baştan başlar. |
| `pause` (zorunlu) | `() => void` |  | Durur, yerini unutmaz. |
| `toggle` (zorunlu) | `() => void` |  | Çalıyorsa durur, duruyorsa çalar. |
| `replay` (zorunlu) | `(speed?: 'normal' \| 'slow') => void` |  | Baştan çalar. Hız verilirse o hızla: `replay('slow')`. `SpeakButton`'ın `onSample`'ına olduğu gibi verilir. |
| `setRate` (zorunlu) | `(rate: number) => void` |  | Hızı değiştirir; `audioRates[0]` yavaş dinlemedir. Sesin perdesi değişmez. |
| `position` | `number` |  | Bulunduğu saniye. Hız değişse de kaydın kendi saniyesidir. |
| `duration` | `number \| null` |  | Toplam saniye; daha bilinmiyorsa `null`. |
| `rate` | `number` |  | Çalma hızı: 1 olağan, 0,75 yavaş. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLButtonElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>AudioButton okur: 21 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `audio-button.disabled.fill` | açık `#efe8fb`, koyu `#3a2462` | `fill.disabled` |
| `audio-button.disabled.icon` | açık `#5f5180`, koyu `#b596e9` | `icon.disabled` |
| `audio-button.fill` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `audio-button.gap` | 8 px | `space.xs` |
| `audio-button.halo.md` | 8 px | `ref.size.8` |
| `audio-button.halo.lg` | 8 px | `ref.size.8` |
| `audio-button.halo.xl` | 12 px | `ref.size.12` |
| `audio-button.icon` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `audio-button.message` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `audio-button.message-width` | 7 |  |
| `audio-button.pressed` | açık `#7345c4`, koyu `#a98ae0` | `fill.primary.pressed` |
| `audio-button.radius.md` | 20 px | `radius.control.lg` |
| `audio-button.radius.lg` | 28 px | `radius.place.lg` |
| `audio-button.radius.xl` | 32 px | `radius.place.xl` |
| `audio-button.size.md` | 56 px | `size.control.lg` |
| `audio-button.size.lg` | 80 px | `ref.size.80` |
| `audio-button.size.xl` | 96 px | `ref.size.96` |
| `audio-button.slow.fill` | açık `#e3ddfc`, koyu `#5b4386` | `fill.secondary.default` |
| `audio-button.slow.icon` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-secondary` |
| `audio-button.slow.pressed` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `audio-button.trace` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `line-width.selected` `motion.fade` `motion.place` `scale.rest` `text.default`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Telefonda sesi bağlamak</strong></td><td>React Native’de çalıcıyı uygulama verir. Hazır kodu burada.</td><td><a href="../baslangic/ses-ve-video.md">../baslangic/ses-ve-video.md</a></td><td></td></tr><tr><td><strong>AudioPlayer</strong></td><td>Hikâye gibi uzun bir sesi çalar ve yazılı hâlini gösterir.</td><td><a href="audio-player.md">audio-player.md</a></td><td></td></tr><tr><td><strong>SpeakButton</strong></td><td>Çocuğun konuşmasını dinleyen büyük mikrofon butonu.</td><td><a href="speak-button.md">speak-button.md</a></td><td></td></tr><tr><td><strong>Waveform</strong></td><td>Sesin sürdüğünü gösteren çubuklar.</td><td><a href="waveform.md">waveform.md</a></td><td></td></tr><tr><td><strong>IconButton</strong></td><td>Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.</td><td><a href="icon-button.md">icon-button.md</a></td><td></td></tr></tbody></table>
