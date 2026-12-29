---
description: "Hikâye gibi uzun bir sesi çalar ve yazılı hâlini gösterir."
icon: table
tone: notice
keywords:
  - "AudioPlayer"
  - "ses oynatıcı ses çalar hikâye dinleme"
  - "story podcast play pause transcript"
  - "Veri ve içerik"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# AudioPlayer

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 7 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/audio-player--belge) |

## Ne zaman kullanılır

- Çocuk bir hikâye ya da uzun bir metin dinleyecekse.
- Ses on saniyeden uzunsa ve geri alınması gerekecekse.
- Ebeveyn bir ders kaydını dinleyecekse.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=audio-player--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=audio-player--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Tek bir kelime ya da cümle çalınacaksa: [AudioButton](audio-button.md)
- Görüntü de varsa: [VideoPlayer](video-player.md)
- Yalnızca ne kadar kaldığı gösterilecekse: [ProgressBar](progress-bar.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-player/long-only-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-player/long-only-yap.png" alt="Doğru: Tek kelimede yalnızca dinle butonu."></picture></figure>

{% hint style="success" %}
**Doğru.** Tek kelimede yalnızca dinle butonu.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-player/long-only-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-player/long-only-yapma.png" alt="Yanlış: Tek kelime için koca bir çalıcı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Tek kelime için koca bir çalıcı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Bir saniyelik sesin geri alınacak yeri yoktur. Çocuk dört butonun arasında kelimeyi arar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-player/full-text-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-player/full-text-yap.png" alt="Doğru: Metin sesin tamamı."></picture></figure>

{% hint style="success" %}
**Doğru.** Metin sesin tamamı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-player/full-text-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-player/full-text-yapma.png" alt="Yanlış: Metin yalnızca bir özet."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Metin yalnızca bir özet.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Duymayan çocuk hikâyeyi buradan okur. Özet ona hikâyenin yarısını verir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-player/plain-title-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-player/plain-title-yap.png" alt="Doğru: Başlık hikâyenin adı."></picture></figure>

{% hint style="success" %}
**Doğru.** Başlık hikâyenin adı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-player/plain-title-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-player/plain-title-yapma.png" alt="Yanlış: Başlık dosyanın adı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Başlık dosyanın adı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk dosya adından ne dinleyeceğini anlamaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-player/record-keeps-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-player/record-keeps-yap.png" alt="Doğru: Krem kâğıt çocuğun kendi kaydında."></picture></figure>

{% hint style="success" %}
**Doğru.** Krem kâğıt çocuğun kendi kaydında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-player/record-keeps-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-player/record-keeps-yapma.png" alt="Yanlış: Ekrandaki her çalıcı krem kâğıtta."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Ekrandaki her çalıcı krem kâğıtta.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Krem kâğıt sistemde "bu sende kalır" der: pasaport, defter, kayıt. Her yerde görünürse bunu söyleyemez.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/audio-player/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/audio-player/parcalar.png" alt="AudioPlayer bileşeninin numaralı parçaları: 1 Başlık, 2 Çubuk, 3 Oynat, 4 On saniye, 5 Hız ve metin"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Başlık.** Neyin dinlendiği.
2. **Çubuk.** Sürüklenir ya da dokunulur. Ses parmak kalkınca oraya gider.
3. **Oynat.** 64 ya da 80 px. Çalarken durdurur, bitince baştan başlatır.
4. **On saniye.** Sürüklemenin buton karşılığı.
5. **Hız ve metin.** Hız sırayla değişir. Metin aynı yerde açılır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | En geniş | Varsayılan |
| --- | --- | --- |
| **md** | 480 px | Her ekranda |
| **lg** | 640 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Zemin** | `tone="plain"` varsayılandır: beyaz kart, koyu temada koyu kart. `tone="record"` krem kayıt kâğıdıdır ve koyu temada da aydınlık kalır. |
| **Başlangıç** | Kendiliğinden başlamaz. Ses ilk dokunuşta istenir, önceden indirilmez. |
| **Boş hâl** | Ses henüz inmemişken çubuk ve ileri butonu kapalıdır. Ses gelince açılır. |
| **Başka bir ses başlayınca** | Hikâye durur, yeri kaybolmaz. |
| **Hata hâli** | Ses gelmezse ne olduğu yazar. Oynat butonu kaldığı yerden yeniden dener, metin yine okunur. |
| **Dar kap** | Alt butonlar alt satıra iner. Geniş yerde `md` en çok 480, `lg` en çok 640 px olur. |
| **Native** | Sesi çalan parçayı uygulama `AppProvider` ile verir. Sürükleme için uygulamanın kökünde Gesture Handler bulunur. |
| **Uzun metin** | Başlık alt satıra iner. Hikâyenin yazısı butonla açılır ve oynatıcının altında uzar. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Oynat ve durdur** | Yeni ikon küçükten gelip yerine oturur. | `motion.check` `motion.fade` |
| **Çubuğu tutunca** | Topuz biraz büyür, bırakınca döner. | `motion.press-out` |
| **Metin açılınca** | Metin alttan gelir, ok döner. Kapanınca yalnızca silinir. | `motion.open` `motion.fade` `motion.toggle` |

{% tabs %}

{% tab title="React" %}

{% code title="audio-player.css" %}
```css
/* Oynat ve durdur */
.audio-player__mark {
  animation:
    tg-settle var(--tg-motion-check) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Çubuğu tutunca */
.audio-player__thumb {
  transition: transform var(--tg-motion-press-out);
}

/* Metin açılınca */
.audio-player__arrow {
  transition: transform var(--tg-motion-toggle);
}

.audio-player[data-open] .audio-player__arrow {
  transform: rotate(180deg);
}

.audio-player__panel {
  animation:
    tg-rise var(--tg-motion-open) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, rise, settleFrom, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Oynat ve durdur
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check], [fade, t.motion.fade])} />

// Çubuğu tutunca
<Animated.View
  style={[
    { transform: [{ scale: pressed ? t.scale.lifted : 1 }] },
    transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
  ]}
/>

// Metin açılınca
<Animated.View
  style={[
    { transform: [{ rotate: open ? '180deg' : '0deg' }] },
    transition(t.motion.toggle, 'transform'),
  ]}
/>

<Animated.View style={animate([rise(t.offset.enter), t.motion.open], [fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık hikâyenin adıdır, en çok iki satır.
- `transcript` söylenen her şeydir. Konuşan değişince yeni satıra geçilir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *The little seal* | *audio_final_2.mp3* |
| Yetişkin | *Lesson recording, Class 4B* | *Click play to start* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> The little seal, group
>
> Position, slider, 0:12 of 1:45
>
> Play, button
>
> Back 10 seconds, button
>
> Speed, 1×, button
>
> Show the words, button, collapsed

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Çubuk, geri, oynat, ileri, hız ve metin sırasıyla gezer. |
| <kbd>Ok tuşları</kbd> | Çubuktayken 5 saniye geri ya da ileri gider. |
| <kbd>Home ve End</kbd> | Başa ya da sona gider. |
| <kbd>Enter ya da Boşluk</kbd> | Üstünde durulan butona basar. |

- Web’de başlığın sırası `level` ile sayfaya uyar, varsayılanı 3’tür. Boyu değişmez.
- Yer her saniye duyurulmaz, okuyucu sesin üstüne konuşmaz.
- Native'de çubuk parmakla yukarı ya da aşağı kaydırılınca 5 saniye atlar.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="AudioPlayerExample.tsx" %}
```tsx
import { useState } from 'react';
import { AudioPlayer, Button, Stack } from '@tofygo/react';

const words = 'Deniz has a small blue boat. Every morning she sails to the island.';

export default function Example({ onNext }: { onNext?: () => void }) {
  const [heard, setHeard] = useState(false);
  return (
    <Stack gap="md" align="stretch">
      <AudioPlayer title="The little seal" source="/stories/the-little-seal.mp3" transcript={words} onEnd={() => setHeard(true)} />
      <Button onPress={onNext} variant={heard ? 'primary' : 'secondary'}>
        {heard ? 'Continue' : 'Skip the story'}
      </Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="AudioPlayerExample.tsx" %}
```tsx
import { useState } from 'react';
import { AudioPlayer, Button, Stack } from '@tofygo/react-native';

const words = 'Deniz has a small blue boat. Every morning she sails to the island.';

export default function Example({ onNext }: { onNext?: () => void }) {
  const [heard, setHeard] = useState(false);
  return (
    <Stack gap="md" align="stretch">
      <AudioPlayer title="The little seal" source={require('./stories/the-little-seal.mp3')} transcript={words} onEnd={() => setHeard(true)} />
      <Button onPress={onNext} variant={heard ? 'primary' : 'secondary'}>
        {heard ? 'Continue' : 'Skip the story'}
      </Button>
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
| `title` (zorunlu) | `string` |  | Hikâyenin ya da şarkının adı: "The little seal". Çaların başlığı olur. |
| `source` (zorunlu) | `AudioSource` |  | Ses dosyasının yeri. |
| `transcript` (zorunlu) | `string` |  | Sesin yazılı hâli. Ekranda açılıp okunur; duymayan çocuk için zorunludur. |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3` | Yalnızca web'de etkilidir: başlığın sayfadaki sırası. Telefonda başlığın düzeyi yoktur. |
| `speeds` | `readonly number[]` | `audioRates` | Seçilebilen hızlar. |
| `onEnd` | `() => void` |  | Sonuna gelince çalışır. |
| `tone` | `'plain' \| 'record'` | `'plain'` | Zemin. `plain` beyaz karttır, `record` krem kâğıt: hikâye ve anı köşesi için. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLDivElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>AudioPlayer okur: 19 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `audio-player.chip.fill` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `audio-player.chip.gap` | 8 px | `space.xs` |
| `audio-player.chip.height` | 48 px | `size.control.md` |
| `audio-player.chip.padding` | 16 px | `inner.lg` |
| `audio-player.chip.pressed` | açık `#e3ddfc`, koyu `#5b4386` | `fill.neutral.pressed` |
| `audio-player.chip.radius` | 16 px | `radius.control.md` |
| `audio-player.chip.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `audio-player.chip.type` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `audio-player.gap` | 16 px | `space.sm` |
| `audio-player.max-width.md` | 480 px | `ref.size.480` |
| `audio-player.max-width.lg` | 640 px | `ref.size.640` |
| `audio-player.message` | Atkinson Hyperlegible Next 700, 18/1.5 | `type.body-strong` |
| `audio-player.plain.chip-fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `audio-player.plain.words-fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `audio-player.words.fill` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `audio-player.words.padding` | 24 px | `space.md` |
| `audio-player.words.radius` | 16 px | `radius.inner` |
| `audio-player.words.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `audio-player.words.type` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.fade` `motion.open` `motion.toggle`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Telefonda sesi bağlamak</strong></td><td>React Native’de çalıcıyı uygulama verir. Hazır kodu burada.</td><td><a href="../baslangic/ses-ve-video.md">../baslangic/ses-ve-video.md</a></td><td></td></tr><tr><td><strong>AudioButton</strong></td><td>Bir kelimeyi ya da cümleyi çalan büyük buton.</td><td><a href="audio-button.md">audio-button.md</a></td><td></td></tr><tr><td><strong>VideoPlayer</strong></td><td>Kısa bir anlatım videosunu altyazısıyla oynatır.</td><td><a href="video-player.md">video-player.md</a></td><td></td></tr><tr><td><strong>ProgressBar</strong></td><td>Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.</td><td><a href="progress-bar.md">progress-bar.md</a></td><td></td></tr><tr><td><strong>Waveform</strong></td><td>Sesin sürdüğünü gösteren çubuklar.</td><td><a href="waveform.md">waveform.md</a></td><td></td></tr></tbody></table>
