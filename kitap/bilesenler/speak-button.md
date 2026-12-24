---
description: "Çocuğun konuşmasını dinleyen büyük mikrofon butonu."
icon: volume-high
tone: coral
keywords:
  - "SpeakButton"
  - "konuş mikrofon söyle"
  - "Ses ve konuşma"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SpeakButton

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Ses ve konuşma](grup-ses-ve-konusma.md) | React ve React Native | Çocuk |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=speak-button--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=speak-button--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 7 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/speak-button--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Çocuk bir kelimeyi ya da cümleyi sesli söyleyecekse.
- Speaking görevinde cevap sesle veriliyorsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Çocuk yalnızca dinleyecekse: [AudioButton](audio-button.md)
- Cevap seçerek verilebiliyorsa: [AnswerGroup](answer-group.md)
- Dinlenen ses yalnızca gösterilecekse: [Waveform](waveform.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/no-score-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/no-score-yap.webp" alt="Yap: Duyduğunu söylüyor: &quot;I heard you.&quot;"></picture></figure>

{% hint style="success" %}
**Yap.** Duyduğunu söylüyor: "I heard you."
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/no-score-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/no-score-yapma.webp" alt="Yapma: Yanında söyleyiş puanı yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yanında söyleyiş puanı yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Puan gören çocuk bir daha konuşmak istemez. Konuşmanın kendisi yeterlidir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/other-way-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/other-way-yap.webp" alt="Yap: İzin yokken &quot;Listen instead&quot; var."></picture></figure>

{% hint style="success" %}
**Yap.** İzin yokken "Listen instead" var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/other-way-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/other-way-yapma.webp" alt="Yapma: İzin yokken çocuk bu ekranda kalıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** İzin yokken çocuk bu ekranda kalıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İzni çoğu zaman çocuk değil bir büyük kapatır. Görev onsuz da sürmeli.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/sentence-near-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/sentence-near-yap.webp" alt="Yap: Söylenecek cümle butonun üstünde."></picture></figure>

{% hint style="success" %}
**Yap.** Söylenecek cümle butonun üstünde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/sentence-near-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/sentence-near-yapma.webp" alt="Yapma: Ekranda yalnızca mikrofon var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ekranda yalnızca mikrofon var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk ne söyleyeceğini aklında tutmak zorunda kalmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/parcalar.webp" alt="SpeakButton bileşeninin numaralı parçaları: 1 Buton, 2 Zemin, 3 Cümle, 4 Yardımcı satır"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Buton.** 96 ya da 120 px. Bir dokunuş başlatır, bir dokunuş bitirir.
2. **Zemin.** Dinlerken görünür, sesle birlikte büyür.
3. **Cümle.** Şu an ne olduğunu söyler.
4. **Yardımcı satır.** Ne zaman dokunulacağını ya da kimin yardım edeceğini söyler.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Varsayılan |
| --- | --- | --- |
| **lg** | 96 px |  |
| **xl** | 120 px | Çocuk |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **İzin** | İlk dokunuşta istenir, daha önce değil. |
| **Dinlerken** | Basılı tutmak gerekmez. Yeniden dokununca söz biter. |
| **Hata hâli** | İzin yoksa cümle suçlamaz ve öbür yolu gösterir. Butona dokununca izin yeniden istenir. |
| **Cihaz dinleyemiyorsa** | Buton kapanır, "Listen instead" kalır. |
| **Kaydın saklanması** | Bileşen bunu bilemez ve kendisi yazmaz. Uygulama doğru cümleyi `privacyNote` ile verir. |
| **Efektler** | Dinlerken çalan kelime durur ve bütün efektler susar. |
| **Bağlanış** | `useSpeech` sonucu doğrudan verilir. Mikrofonu dinleyen parçayı uygulama yazar. |
| **Dar kap** | Butonun boyu değişmez. Altındaki söz ve “Listen instead” alt alta iner. |
| **Uzun metin** | Söylenecek söz butonda görünmez, sorunun içindedir. Butonun altındaki söz alt satıra iner. |
| **Boş hâl** | Konuşma başlamadan “Tap and speak” yazar. Ses duyulmazsa “Let’s say it once more.” der. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Dinleme başlayınca** | Mikrofonun yerine çubuklar gelir, arkasında zemin açılır. | `motion.check` `motion.fade` |
| **Konuşunca** | Zemin ve çubuklar sesle büyüyüp küçülür. | `motion.state` |
| **Söz bitince** | Çubuklar düz bir noktalı çizgiye iner. | `motion.place` |

{% tabs %}

{% tab title="React" %}

{% code title="speak-button.css" %}
```css
/* Dinleme başlayınca */
.speak-button__mark {
  animation:
    tg-settle var(--tg-motion-check) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Konuşunca */
.speak-button__bar {
  transform: scaleY(var(--level));
  transition: transform var(--tg-motion-state);
}

/* Söz bitince */
.speak-button__item {
  transform: translateY(var(--y));
  transition: transform var(--tg-motion-place);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, settleFrom, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Dinleme başlayınca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check], [fade, t.motion.fade])} />

// Konuşunca
<Animated.View
  style={[
    { transform: [{ scaleY: level }] },
    transition(t.motion.state, 'transform'),
  ]}
/>

// Söz bitince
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

- Cümleler hazır gelir. Hiçbiri çocuğun yanlış yaptığını söylemez.
- `privacyNote` ebeveyne yazılır ve yalnızca doğruysa yazılır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Let’s say it once more.* | *Wrong. Try again.* |
| Çocuk | *I heard you.* | *Score: 7 / 10* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Tap and say: I like cats, button
>
> I’m listening.
>
> Tap when you finish, button
>
> I heard you.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter ya da Boşluk</kbd> | Dinlemeyi başlatır, yeniden basınca bitirir. |

- Odak hep aynı butonda kalır.
- Azaltılmış harekette zemin ve çubuklar durur, cümle aynı kalır.
- Hiçbir durum yalnızca renkle anlatılmaz: ikon ve cümle de değişir.
- Butonun adında kelime İngilizce, gerisi arayüzün dilinde okunur. Native’de ad tek dil taşır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SpeakButtonExample.tsx" %}
```tsx
import { SpeakButton, Stack, Text, useSpeech, type CreateSpeech } from '@tofygo/react';

/** `createSpeech` mikrofonu dinleyen parçadır; izni o ister. `onSkip` konuşmadan devam eden yoldur. */
export default function Example({ createSpeech, onHeard, onSkip }: { createSpeech: CreateSpeech; onHeard?: (text: string) => void; onSkip?: () => void }) {
  const speech = useSpeech({ createSpeech, onHeard });
  return (
    <Stack gap="md" align="center">
      <Text size="question">I like cats.</Text>
      <SpeakButton text="I like cats." phase={speech.phase} level={speech.level} onStart={speech.start} onStop={speech.stop} onSkip={onSkip} />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SpeakButtonExample.tsx" %}
```tsx
import { SpeakButton, Stack, Text, useSpeech, type CreateSpeech } from '@tofygo/react-native';

/** `createSpeech` mikrofonu dinleyen parçadır; izni o ister. `onSkip` konuşmadan devam eden yoldur. */
export default function Example({ createSpeech, onHeard, onSkip }: { createSpeech: CreateSpeech; onHeard?: (text: string) => void; onSkip?: () => void }) {
  const speech = useSpeech({ createSpeech, onHeard });
  return (
    <Stack gap="md" align="center">
      <Text size="question">I like cats.</Text>
      <SpeakButton text="I like cats." phase={speech.phase} level={speech.level} onStart={speech.start} onStop={speech.stop} onSkip={onSkip} />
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
| `text` (zorunlu) | `string` |  | Söylenecek yazı: "I like cats." |
| `phase` (zorunlu) | `'idle' \| 'asking' \| 'listening' \| 'processing' \| 'heard' \| 'not-heard' \| 'denied' \| 'unavailable'` |  | Konuşmanın hâli. `denied` ve `unavailable` suçlamadan başka bir yol önerir. |
| `onStart` (zorunlu) | `() => void` |  | İlk dokunuş: dinlemeye başlar. İzin ancak şimdi istenir. |
| `onStop` (zorunlu) | `() => void` |  | İkinci dokunuş: söz bitti. |
| `level` | `SoundLevel` | `0` | Sesin yüksekliği, 0 ile 1 arası. Halka bununla büyür. `useSpeech().level` de verilebilir. |
| `onSkip` | `() => void` |  | İzin yokken ya da cihaz dinleyemezken görünen öbür yol. |
| `privacyNote` | `string` |  | Kaydın saklanıp saklanmadığını ebeveyne söyleyen cümle. Doğrusunu uygulama bilir; verilmezse hiçbir şey yazılmaz. |
| `size` | `'lg' \| 'xl'` | `'xl'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |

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
| `ref` | `Ref<HTMLButtonElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>SpeakButton okur: 19 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `speak-button.disabled.fill` | açık `#efe8fb`, koyu `#3a2462` | `fill.disabled` |
| `speak-button.disabled.icon` | açık `#5f5180`, koyu `#b596e9` | `icon.disabled` |
| `speak-button.fill` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `speak-button.gap` | 16 px | `space.sm` |
| `speak-button.hint` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |
| `speak-button.icon` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `speak-button.label` | Atkinson Hyperlegible Next 700, 20/1.2 | `type.control.xl` |
| `speak-button.note` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `speak-button.off.fill` | açık `#e3ddfc`, koyu `#5b4386` | `fill.neutral.pressed` |
| `speak-button.off.icon` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-secondary` |
| `speak-button.off.pressed` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `speak-button.pressed` | açık `#7345c4`, koyu `#a98ae0` | `fill.primary.pressed` |
| `speak-button.ring` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `speak-button.ring-full` | 1.4 |  |
| `speak-button.ring-rest` | 1.12 |  |
| `speak-button.size.lg` | 96 px |  |
| `speak-button.size.xl` | 120 px |  |
| `speak-button.text-gap` | 4 px | `inner.xs` |
| `speak-button.width` | 320 px |  |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `line-width.selected` `motion.check` `motion.fade` `motion.place` `motion.state` `radius.full` `text.default` `text.soft`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Telefonda sesi bağlamak</strong></td><td>React Native’de mikrofonu uygulama verir. Hazır kodu burada.</td><td><a href="../baslangic/ses-ve-video.md">../baslangic/ses-ve-video.md</a></td><td></td></tr><tr><td><strong>AudioButton</strong></td><td>Bir kelimeyi ya da cümleyi çalan büyük buton.</td><td><a href="audio-button.md">audio-button.md</a></td><td></td></tr><tr><td><strong>Waveform</strong></td><td>Sesin sürdüğünü gösteren çubuklar.</td><td><a href="waveform.md">waveform.md</a></td><td></td></tr><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="answer-group.md">answer-group.md</a></td><td></td></tr></tbody></table>
