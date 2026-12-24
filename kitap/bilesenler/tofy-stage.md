---
description: "Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar."
icon: paw
tone: morning
keywords:
  - "TofyStage"
  - "ayı karakter sahne"
  - "Tofy"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# TofyStage

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Tofy](grup-tofy.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=tofy-stage--hello&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=tofy-stage--hello&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/tofy-stage--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Karşılamada, boş ekranda, ipucunda ve gün sonunda.
- Cevaptan sonra, FeedbackBar içinde kendiliğinden.
- Görev ve şehir kutlamasında, Celebration içinde kendiliğinden.
- Tam ekran anlarda bir pozla: elinde pasaport, valiz ya da harita.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Bir şey bekleniyorsa: [Spinner](spinner.md)
- Bağlantı koptuysa: haritalı Tofy onun içindedir: [OfflineState](offline-state.md)
- Bir hata ya da silme uyarısı varsa: [Alert](alert.md)
- Tofy bir cümle söyleyecekse, yanına: [SpeechBubble](speech-bubble.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tofy-stage/after-the-answer-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tofy-stage/after-the-answer-yap.webp" alt="Yap: Tofy cevaptan sonra, çubukta."></picture></figure>

{% hint style="success" %}
**Yap.** Tofy cevaptan sonra, çubukta.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tofy-stage/after-the-answer-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tofy-stage/after-the-answer-yapma.webp" alt="Yapma: Tofy şıkların yanında bekliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Tofy şıkların yanında bekliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk Tofy’nin bakışından cevabı okumaya çalışır ve soruyu unutur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tofy-stage/one-tofy-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tofy-stage/one-tofy-yap.webp" alt="Yap: Ekranda tek Tofy."></picture></figure>

{% hint style="success" %}
**Yap.** Ekranda tek Tofy.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tofy-stage/one-tofy-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tofy-stage/one-tofy-yapma.webp" alt="Yapma: Yan yana iki Tofy."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yan yana iki Tofy.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Tofy tektir ve yol arkadaşıdır. Kopyası olunca bir süse döner.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tofy-stage/big-enough-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tofy-stage/big-enough-yap.webp" alt="Yap: Tofy en az 96 px, tam boy."></picture></figure>

{% hint style="success" %}
**Yap.** Tofy en az 96 px, tam boy.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tofy-stage/big-enough-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tofy-stage/big-enough-yapma.webp" alt="Yapma: Tofy bir rozet gibi yazının içinde."></picture></figure>

{% hint style="danger" %}
**Yapma.** Tofy bir rozet gibi yazının içinde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Küçük Tofy’nin yüzü okunmaz. Orada ikon daha çok şey anlatır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tofy-stage/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tofy-stage/parcalar.webp" alt="TofyStage bileşeninin numaralı parçaları: 1 Duran kare, 2 Hareket"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Duran kare.** Hareket inene kadar ve azaltılmış harekette görünür.
2. **Hareket.** Lottie. Bir kez oynar, sonra Tofy sakince nefes alır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Varsayılan |
| --- | --- | --- |
| **sm** | 96 px |  |
| **md** | 160 px | Her ekranda |
| **lg** | 280 px |  |
| **xl** | 480 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Tek hareket** | Aynı anda bir Tofy oynar. İkincisi varsa duran karede bekler. |
| **Dokununca** | Süren hareket son karesine gider. `interactive` ise Tofy el sallar; ödülü ve sayacı yoktur. |
| **Okurken** | `paused` verilince durur. Ekrandan çıkınca ve sekme arkada kalınca da durur. |
| **Hata hâli** | Hareket inemezse duran kare kalır, Tofy hiç kaybolmaz. Yavaş ağda önce 4 KB’lık bu kare çizilir. |
| **Poz** | `pose` verilince Tofy elinde eşyasıyla durur: pasaport, kitap, kalem ya da şehrin simidi. `motion` da varsa önce o oynar. |
| **Boylar** | 96, 160, 280 ve 480 px. `xl` tam ekran içindir: karenin saydam payı yer tutmaz, kısa ekranda küçülür. |
| **Dar kap** | Kabını aşmaz, oranını koruyarak küçülür. |
| **Uzun metin** | Yoktur: Tofy’nin sözü ayrı bir `SpeechBubble` içindedir. |
| **Boş hâl** | `motion` verilmezse Tofy durduğu yerde nefes alır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Ekran açılınca** | Verilen hareketi bir kez oynar, sonra bir tur nefes alır ve durur. | `delay.breath` |
| **Poz verildiyse, hareket bitince** | Tofy pozuna oturur ve orada kalır. | `motion.place` |
| **`playKey` değişince** | Aynı hareket yeniden oynar. | `delay.breath` |
| **Azaltılmış harekette** | En anlamlı kare belirir. `onEnd` yine çağrılır, uygulama beklemez. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="tofy-stage.css" %}
```css
/* Poz verildiyse, hareket bitince */
.tofy-stage__mark {
  animation: tg-settle var(--tg-motion-place) backwards;
}
```
{% endcode %}

{% code title="Bileşenle" %}
```tsx
<TofyStage motion="hello" playKey={count} />
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { TofyStage, animate, settleFrom, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Ekran açılınca
<TofyStage motion="hello" playKey={count} />

// Poz verildiyse, hareket bitince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place])} />

// playKey değişince
<TofyStage motion="hello" playKey={count} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Tofy kısa konuşur ve suçlamaz.
- Alt metin duruşu tek cümleyle anlatır.
- Tofy çocuğu geri çağırmaz, üzülmez, kıskandırmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Hi! I’m Tofy.* | *Tofy is sad because you left.* |
| Yetişkin | *Tofy gülümseyerek el sallıyor.* | *maskot.json* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Tofy smiles and waves, image
>
> Tofy holds out a purple passport, image
>
> Say hi to Tofy, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | `interactive` ise Tofy’ye selam verdirir. |

- Süs olan yerde `alt=""` ver, okuyucu atlasın.
- Kendiliğinden başlayan hareket beş saniyeyi geçmez.
- Saniyede üçten fazla parlama yoktur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="TofyStageExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, Stack, Surface, TofyStage } from '@tofygo/react';

export default function Example() {
  const [greeted, setGreeted] = useState(false);
  return (
    <Surface tone="dusk" paw="top-right" rounded>
      <Stack align="center" gap="sm">
        <TofyStage motion="hello" onEnd={() => setGreeted(true)} />
        <Heading level={2}>Hi! I’m Tofy.</Heading>
        <Button>{greeted ? 'Open it' : 'Hi, Tofy!'}</Button>
      </Stack>
    </Surface>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="TofyStageExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, Stack, Surface, TofyStage } from '@tofygo/react-native';

export default function Example() {
  const [greeted, setGreeted] = useState(false);
  return (
    <Surface tone="dusk" paw="top-right" rounded>
      <Stack align="center" gap="sm">
        <TofyStage motion="hello" onEnd={() => setGreeted(true)} />
        <Heading level={2}>Hi! I’m Tofy.</Heading>
        <Button>{greeted ? 'Open it' : 'Hi, Tofy!'}</Button>
      </Stack>
    </Surface>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `motion` | `'correct' \| 'hello' \| 'breathe' \| 'listen' \| 'speak' \| 'point' \| 'think' \| 'found' \| 'stamp' \| 'jump' \| 'walk' \| 'rest' \| 'peek-in' \| 'not-yet' \| 'high-five' \| 'pass-by'` |  | On altı hareketten biri. Hangisinin nerede kullanıldığı hareket sayfasında yazar. Yalnızca `pose` verilirse gerekmez. |
| `pose` | `'passport' \| 'suitcase' \| 'map' \| 'waiting' \| 'reading' \| 'writing' \| 'sign' \| 'istanbul' \| 'london' \| 'new-york' \| 'tokyo'` |  | Elinde pasaport, valiz ya da haritayla, ya da oturup beklerken. `motion` da verilirse önce hareket oynar, sonra Tofy bu pozda kalır. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 96, 160, 280 ya da 480 px. `xl` tam ekran içindir: saydam pay yer tutmaz, kısa ekranda küçülür. 96 px'ten küçük Tofy yoktur. |
| `playKey` | `string \| number` |  | Aynı hareketi yeniden oynatmak için değiştirilir. |
| `paused` | `boolean` |  | Çocuk okurken `true`: duran kare görünür. |
| `delay` | `number` | `0` | Hareketten önce arayüzün bitmesi beklenir, milisaniye. |
| `alt` | `string` |  | Duruşu anlatan bir cümle. Verilmezse hazır cümle okunur. Süsse boş dizgi verilir. |
| `interactive` | `boolean` |  | Tofy'ye dokununca selam verir. Yalnızca soru ve şık olmayan ekranda. Ödülü ve sayacı yoktur. |
| `onEnd` | `(motion: TofyMotion) => void` |  | Hareket bitince adıyla çalışır. |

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

<summary>TofyStage okur: 9 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `tofy-stage.size.sm` | 96 px |  |
| `tofy-stage.size.md` | 160 px |  |
| `tofy-stage.size.lg` | 280 px |  |
| `tofy-stage.size.xl` | 480 px |  |
| `tofy-stage.tallest.narrow` | 0.6 |  |
| `tofy-stage.tallest.wide` | 0.5 |  |
| `tofy-stage.trim.bottom` | 0.08 |  |
| `tofy-stage.trim.inline` | 0.16 |  |
| `tofy-stage.trim.top` | 0.12 |  |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.place` `radius.card` `scale.pressed`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SpeechBubble</strong></td><td>Tofy'nin sözünü taşıyan, kuyruksuz ve sıcak renkli kutu.</td><td><a href="speech-bubble.md">speech-bubble.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="feedback-bar.md">feedback-bar.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr><tr><td><strong>HintButton</strong></td><td>İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu.</td><td><a href="hint-button.md">hint-button.md</a></td><td></td></tr></tbody></table>
