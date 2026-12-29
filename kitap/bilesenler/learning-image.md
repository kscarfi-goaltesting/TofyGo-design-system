---
description: "Sorunun ya da metnin büyük görseli ve altındaki tek cümle."
icon: circle-question
tone: brand
keywords:
  - "LearningImage"
  - "soru görseli soru resmi"
  - "picture question illustration caption"
  - "Soru"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# LearningImage

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Soru](grup-soru.md) | React ve React Native | Çocuk | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/learning-image--belge) |

## Ne zaman kullanılır

- Soru bir görsele bakılarak cevaplanacaksa.
- Okunan metindeki bir şeyi göstermek kolaylaştırıyorsa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=learning-image--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=learning-image--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Bir iş adım adım anlatılacaksa: [ProcessFrames](process-frames.md)
- Tek kelime öğretiliyorsa: [WordCard](word-card.md)
- Görselde bir şey aranacaksa: [HiddenObject](hidden-object.md)
- Sayfanın süsü ise: [Image](image.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/learning-image/alt-keeps-answer-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/learning-image/alt-keeps-answer-yap.png" alt="Doğru: Anlatım ipucu veriyor, kelimeyi söylemiyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Anlatım ipucu veriyor, kelimeyi söylemiyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/learning-image/alt-keeps-answer-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/learning-image/alt-keeps-answer-yapma.png" alt="Yanlış: Anlatım cevabın kendisi."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Anlatım cevabın kendisi.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Okuyucu kullanan çocuk soruyu herkes gibi düşünerek çözer.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/learning-image/one-sentence-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/learning-image/one-sentence-yap.png" alt="Doğru: Görselin altında tek cümle var."></picture></figure>

{% hint style="success" %}
**Doğru.** Görselin altında tek cümle var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/learning-image/one-sentence-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/learning-image/one-sentence-yapma.png" alt="Yanlış: Bir paragraf var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Bir paragraf var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Göz görsel ile yazı arasında gidip gelir. Uzun metin bu yolu koparır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/learning-image/one-picture-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/learning-image/one-picture-yap.png" alt="Doğru: Görsel tek başına."></picture></figure>

{% hint style="success" %}
**Doğru.** Görsel tek başına.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/learning-image/one-picture-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/learning-image/one-picture-yapma.png" alt="Yanlış: Yanında Tofy bir yeri gösteriyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yanında Tofy bir yeri gösteriyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Tofy derste bir şey öğretmez, çocuğun yanında durur. İşaret etmesi cevabı ele verir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/learning-image/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/learning-image/parcalar.png" alt="LearningImage bileşeninin numaralı parçaları: 1 Görsel, 2 Cümle"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Görsel.** Köşesi 24 px. Yeri yüklenmeden önce ayrılır.
2. **Cümle.** Görselin altında gerçek yazıdır. Resmin içine yazılmaz.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Genişlik | Varsayılan |
| --- | --- | --- |
| **md** | 280 px |  |
| **lg** | 560 px | Çocuk |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boylar** | `md` en çok 280 px, `lg` en çok 560 px genişler. Dar kapta ikisi de kabı doldurur. |
| **Kaynak** | Uygulamanın görseli `source` ile gelir. TofyGo çizimi için `word` ya da `scene` verilir. |
| **Oran** | Verilmezse 4:3, sahnede 16:9. Kelime çizimi kırpılmaz, lila zeminde ortalanır. |
| **Hata hâli** | Görsel gelmezse aynı yerde açık lila zemin ve anlatım yazar. Ekran kaymaz, soru cevaplanabilir kalır. |
| **Dar kap** | Kabını doldurur ve oranını korur. Altındaki cümle alt satıra iner. |
| **Uzun metin** | Yalnızca `caption` görünür, uzunsa alt satıra iner. Tek cümle yeğlenir. |
| **Boş hâl** | `caption` verilmezse yeri kalmaz. Görsel gelene kadar çerçevenin yeri ayrılmıştır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Görsel yüklenince** | Ayrılan yerde belirir. Yerinden oynamaz. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="learning-image.css" %}
```css
/* Görsel yüklenince */
.learning-image {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Görsel yüklenince
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Cümle en fazla sekiz kelime.
- Soruda görselin altına cümle yazılmaz, cevap oradan okunmasın.
- Anlatım ne görüldüğünü söyler, sorulan kelimeyi söylemez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *The sun warms the air inside.* | *Figure 2: Greenhouse effect* |
| Çocuk | *Ants live in rooms under the ground.* | *Click to enlarge the picture* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> A glass house full of plants, image
>
> The sun warms the air inside.

- Görsel ile cümle bir bütündür (`figure`). Cümle ayrıca okunur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="LearningImageExample.tsx" %}
```tsx
import { AnswerGroup, LearningImage, QuestionHeader, Stack } from '@tofygo/react';

export default function Example({ onChoose }: { onChoose?: (value: string) => void }) {
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader>What do we need today?</QuestionHeader>
      <LearningImage word="umbrella" alt="Something for rainy days" size="md" />
      <AnswerGroup
        label="What do we need today?"
        options={[
          { value: 'umbrella', label: 'An umbrella' },
          { value: 'hat', label: 'A hat' },
        ]}
        onChoose={(value) => onChoose?.(value)}
      />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="LearningImageExample.tsx" %}
```tsx
import { AnswerGroup, LearningImage, QuestionHeader, Stack } from '@tofygo/react-native';

export default function Example({ onChoose }: { onChoose?: (value: string) => void }) {
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader>What do we need today?</QuestionHeader>
      <LearningImage word="umbrella" alt="Something for rainy days" size="md" />
      <AnswerGroup
        label="What do we need today?"
        options={[
          { value: 'umbrella', label: 'An umbrella' },
          { value: 'hat', label: 'A hat' },
        ]}
        onChoose={(value) => onChoose?.(value)}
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
| `alt` (zorunlu) | `string` |  | Görselde ne olduğu. Cevabı söylemez. |
| `source` | `ImageSource` |  | Uygulamanın görseli. |
| `word` | `'letter' \| 'apple' \| 'backpack' \| 'ball' \| 'bench' \| 'bicycle' \| 'boots' \| 'bottle' \| 'bread' \| 'bus' \| 'camera' \| 'cheese' \| 'clock' \| 'flower' \| 'hat' \| 'ice-cream' \| 'key' \| 'lamp' \| 'map' \| 'orange' \| 'suitcase' \| 'tea' \| 'ticket' \| 'umbrella'` |  | Markanın hazır çizimi: `apple`. `source` verilirse o görünür. |
| `scene` | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo' \| 'night-train' \| 'world-map'` |  | Hazır şehir ya da yolculuk çizimi: `istanbul`, `night-train`. 16:9 yer ayrılır. |
| `caption` | `string` |  | Görselin altındaki cümle. |
| `ratio` | `'1:1' \| '5:4' \| '4:3' \| '3:2' \| '16:10' \| '16:9' \| '2:1' \| '21:9' \| '4:5' \| '3:4' \| '2:3' \| '9:16'` | `scene ? '16:9' : '4:3'` | Görselin oranı. Yeri baştan ayrılır. |
| `size` | `'md' \| 'lg'` | `'lg'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

<summary>LearningImage okur: 4 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `learning-image.caption` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |
| `learning-image.gap` | 16 px | `space.sm` |
| `learning-image.width.md` | 280 px | `ref.size.280` |
| `learning-image.width.lg` | 560 px | `ref.size.560` |

</details>

Doğrudan okuduğu anlamsal değerler: `text.default`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>QuestionHeader</strong></td><td>Soru cümlesi ve onu okuyan dinle butonu.</td><td><a href="question-header.md">question-header.md</a></td><td></td></tr><tr><td><strong>ProcessFrames</strong></td><td>Bir işin adımlarını kare kare gösterir, istenirse çocuk kareleri sıraya koyar.</td><td><a href="process-frames.md">process-frames.md</a></td><td></td></tr><tr><td><strong>Image</strong></td><td>Yerini baştan ayıran, gelmezse yerine ne olduğunu yazan görsel.</td><td><a href="image.md">image.md</a></td><td></td></tr><tr><td><strong>WordCard</strong></td><td>Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında.</td><td><a href="word-card.md">word-card.md</a></td><td></td></tr></tbody></table>
