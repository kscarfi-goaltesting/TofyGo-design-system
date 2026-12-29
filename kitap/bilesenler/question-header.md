---
description: "Soru cümlesi ve onu okuyan dinle butonu."
icon: circle-question
tone: brand
keywords:
  - "QuestionHeader"
  - "soru başlığı soru cümlesi"
  - "question title prompt listen"
  - "Soru"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# QuestionHeader

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Soru](grup-soru.md) | React ve React Native | Çocuk | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/question-header--belge) |

## Ne zaman kullanılır

- Şıklı, eşlemeli ya da yazmalı her sorunun başında.
- Oyunda çocuğa ne yapacağı bir cümleyle söylenirken.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=question-header--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=question-header--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Ekranın ya da bölümün adı yazılacaksa: [Heading](heading.md)
- Yalnızca bir kelime çalınacaksa: [AudioButton](audio-button.md)
- Konuşmanın geçtiği yer ve konuşan da görünecekse: [SceneCard](scene-card.md)
- Uzun bir konuşma dinletilecekse: [AudioPlayer](audio-player.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/question-header/short-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/question-header/short-yap.png" alt="Doğru: Dört kelimelik soru."></picture></figure>

{% hint style="success" %}
**Doğru.** Dört kelimelik soru.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/question-header/short-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/question-header/short-yapma.png" alt="Yanlış: İki satırı aşan yönerge."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İki satırı aşan yönerge.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk okurken başını unutmaz. Uzun cümle dil değil sabır ölçer.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/question-header/no-character-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/question-header/no-character-yap.png" alt="Doğru: Soru tek başına duruyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Soru tek başına duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/question-header/no-character-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/question-header/no-character-yapma.png" alt="Yanlış: Sorunun yanında Tofy var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sorunun yanında Tofy var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Tofy cevaptan önce görünürse çocuk şıkka değil ona bakar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/question-header/font-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/question-header/font-yap.png" alt="Doğru: Soru Atkinson ile yazılmış."></picture></figure>

{% hint style="success" %}
**Doğru.** Soru Atkinson ile yazılmış.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/question-header/font-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/question-header/font-yapma.png" alt="Yanlış: Soru başlık yazısıyla yazılmış."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Soru başlık yazısıyla yazılmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Atkinson birbirine benzeyen harfleri ayırır. Okumayı öğrenen çocuk soruyu bu yazıyla okur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/question-header/listen-again-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/question-header/listen-again-yap.png" alt="Doğru: Çocuk istediği kadar dinler."></picture></figure>

{% hint style="success" %}
**Doğru.** Çocuk istediği kadar dinler.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/question-header/listen-again-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/question-header/listen-again-yapma.png" alt="Yanlış: Kalan dinleme sayısı yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kalan dinleme sayısı yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sayaç dinlemeyi pahalı gösterir. Yeniden dinlemek öğrenmenin kendisidir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/question-header/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/question-header/parcalar.png" alt="QuestionHeader bileşeninin numaralı parçaları: 1 Dinle butonu, 2 Soru"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Dinle butonu.** Cümleyi okur. Çalarken çevresinde izi açılır. Ses verilmezse çizilmez.
2. **Soru.** Ekranın başlığıdır, kalın ve Atkinson. Telefonda 28 px, 600 px ve daha geniş kapta 36 px.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Ses** | `audio` dosyanın yeridir, bileşen kendisi çalar. Telefonda `require` de olur. |
| **Çubukla aynı ses** | Çubuktaki "Listen" aynı sesi çalacaksa `audio` yerine `useAudio` sonucu verilir. İki buton tek sesi paylaşır. |
| **Kendi çalıcınız** | Sesi başka bir çalıcı çalıyorsa `onListen` ve `playing` verilir. |
| **Uzun soru** | Cümle alt satıra iner, buton ortada kalır. Satırlar dengeli bölünür, tek başına sığmayan kelime bölünmez, küçülür. |
| **Sorunun sırası** | `position` ekranda görünmez, okuyucu sorudan önce söyler. Görünen sıra LessonProgress içindedir. |
| **Yeniden dinleme** | Çalarken basınca cümle baştan başlar. Sınırı ve sayacı yoktur. |
| **Dar kap** | Buton solda kalır, cümle yanındaki yere sarılır. Büyük yazıda o yer yetmezse cümle butonun altına iner. |
| **Boş hâl** | Ses verilmezse buton çizilmez ve cümle başa gelir. Soru cümlesi her zaman vardır. |
| **Hata hâli** | Ses gelmezse buton bunu söyler ve dokununca yeniden dener. Soru yazıyla okunur kalır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Yeni soru gelince** | Cümle alttan yükselir ve belirir. Dinle butonu yerinde kalır. | `motion.open` `motion.fade` |
| **Ekranla birlikte gelince** | Ayrıca oynamaz; girişi ScreenTransition yapar. |  |

{% tabs %}

{% tab title="React" %}

{% code title="question-header.css" %}
```css
/* Yeni soru gelince */
.question-header__panel {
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
import { animate, fade, rise, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Yeni soru gelince
<Animated.View style={animate([rise(t.offset.enter), t.motion.open], [fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- En fazla sekiz kelime ve tek cümle.
- Soru doğrudan sorulur: "Look and choose" gibi yönergeyle başlamaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *What is the talk about?* | *Listen carefully and select the main idea of the talk.* |
| Çocuk | *Where is the cat?* | *Can you find the correct answer?* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Question 6 of 10. What is the talk about?, heading level 1
>
> Listen to the question, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter ya da Boşluk</kbd> | Dinle butonundayken soruyu okur. |

- Ekranın birinci düzey başlığıdır. Ekran değişince ScreenTransition odağı buraya getirir.
- Buton solda görünür ama sorudan sonra okunur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="QuestionHeaderExample.tsx" %}
```tsx
import { AnswerGroup, QuestionHeader, Stack } from '@tofygo/react';

export default function Example({ onResult }: { onResult?: (isCorrect: boolean) => void }) {
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader audio="/audio/where-is-the-cat.mp3" position={{ value: 3, total: 10 }}>
        Where is the cat?
      </QuestionHeader>
      <AnswerGroup
        label="Where is the cat?"
        options={[
          { value: 'box', label: 'In the box' },
          { value: 'tree', label: 'In the tree' },
        ]}
        answer="tree"
        onResult={(_attempts, correct) => onResult?.(correct)}
      />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="QuestionHeaderExample.tsx" %}
```tsx
import { AnswerGroup, QuestionHeader, Stack } from '@tofygo/react-native';

export default function Example({ onResult }: { onResult?: (isCorrect: boolean) => void }) {
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader audio={require('./audio/where-is-the-cat.mp3')} position={{ value: 3, total: 10 }}>
        Where is the cat?
      </QuestionHeader>
      <AnswerGroup
        label="Where is the cat?"
        options={[
          { value: 'box', label: 'In the box' },
          { value: 'tree', label: 'In the tree' },
        ]}
        answer="tree"
        onResult={(_attempts, correct) => onResult?.(correct)}
      />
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
| `children` (zorunlu) | `string` |  | En fazla sekiz kelime: "Which one is a cat?" |
| `audio` | `AudioSource \| SharedAudio` |  | Sorunun sesi: dosyanın yeri ya da `useAudio`'nun verdiği ses. Verilirse dinle butonu çıkar. |
| `onListen` | `() => void` |  | Butona basılınca. Sesi uygulama kendi çalıcısıyla çalıyorsa `playing` ile birlikte verilir. |
| `playing` | `boolean` |  | Uygulama sesi çalarken `true`. |
| `position` | `Place \| string` |  | Görevdeki yeri: `{ value: 3, total: 10 }`. Ekran okuyucu başta "Question 3 of 10" der. Soru değilse kendi cümlenizi verin: "Word 3 of 10". |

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

### Place

Sıradaki yer: üçüncü soru, toplam on. Cümlesini bileşen ekranın dilinde kurar.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `value` (zorunlu) | `number` |  |  |
| `total` (zorunlu) | `number` |  |  |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>QuestionHeader okur: 5 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `question-header.gap` | 16 px | `space.sm` |
| `question-header.max-width` | 560 px | `ref.size.560` |
| `question-header.text-width` | 120 px | `ref.size.120` |
| `question-header.type.narrow` | çocuk Atkinson Hyperlegible Next 700, 28/1.2, yetişkin Atkinson Hyperlegible Next 700, 22/1.2 | `type.question-narrow` |
| `question-header.type.wide` | çocuk Atkinson Hyperlegible Next 700, 36/1.2, yetişkin Atkinson Hyperlegible Next 700, 28/1.2 | `type.question-wide` |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.fade` `motion.open` `text.default`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SceneCard</strong></td><td>Konuşmanın geçtiği yer: şehrin sahnesi, konuşan komşu ve dinle butonu.</td><td><a href="scene-card.md">scene-card.md</a></td><td></td></tr><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="answer-group.md">answer-group.md</a></td><td></td></tr><tr><td><strong>AudioButton</strong></td><td>Bir kelimeyi ya da cümleyi çalan büyük buton.</td><td><a href="audio-button.md">audio-button.md</a></td><td></td></tr><tr><td><strong>LearningImage</strong></td><td>Sorunun ya da metnin büyük görseli ve altındaki tek cümle.</td><td><a href="learning-image.md">learning-image.md</a></td><td></td></tr><tr><td><strong>LessonProgress</strong></td><td>Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.</td><td><a href="lesson-progress.md">lesson-progress.md</a></td><td></td></tr><tr><td><strong>HintButton</strong></td><td>İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu.</td><td><a href="hint-button.md">hint-button.md</a></td><td></td></tr></tbody></table>
