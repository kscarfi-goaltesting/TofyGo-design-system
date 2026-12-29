---
description: "İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu."
icon: circle-question
tone: brand
keywords:
  - "HintButton"
  - "ipucu yardım"
  - "help clue tip"
  - "Soru"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# HintButton

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Soru](grup-soru.md) | React ve React Native | Çocuk | [Storybook'ta 5 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/hint-button--belge) |

## Ne zaman kullanılır

- Çocuk aynı soruyu iki kez denediyse.
- Soruda bakılacak bir yer, dinlenecek bir kelime varsa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=hint-button--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=hint-button--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Cevaptan hemen sonra tek cümle söylenecekse: [FeedbackBar](feedback-bar.md)
- Bir alanın ne istediği anlatılacaksa: [Tooltip](tooltip.md)
- Konu anlatılacaksa: [LearningImage](learning-image.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-button/no-answer-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-button/no-answer-yap.png" alt="Doğru: Bakılacak yeri söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Bakılacak yeri söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-button/no-answer-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-button/no-answer-yapma.png" alt="Yanlış: Cevabı söylüyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Cevabı söylüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk cevabı kendisi bulunca öğrenir ve sevinir. İpucu ona bir yol açar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-button/no-price-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-button/no-price-yap.png" alt="Doğru: İpucu her zaman bedelsiz."></picture></figure>

{% hint style="success" %}
**Doğru.** İpucu her zaman bedelsiz.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-button/no-price-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-button/no-price-yapma.png" alt="Yanlış: Kalan ipucu sayısı yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kalan ipucu sayısı yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sayı görünce çocuk en çok ihtiyaç duyduğu anda ipucunu saklar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-button/quiet-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-button/quiet-yap.png" alt="Doğru: İpucu butonu ikinci planda."></picture></figure>

{% hint style="success" %}
**Doğru.** İpucu butonu ikinci planda.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-button/quiet-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-button/quiet-yapma.png" alt="Yanlış: İki ana buton yan yana."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İki ana buton yan yana.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekranın tek ana işi cevaplamaktır. İpucu isteyene görünür, kimseyi çağırmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-button/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-button/parcalar.png" alt="HintButton bileşeninin numaralı parçaları: 1 Buton, 2 Tofy, 3 Söz"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Buton.** İpucunu açar ve kapatır. Ana butondan sakindir.
2. **Tofy.** Elini çenesine koyup düşünür. Çocukla birlikte düşündüğünü gösterir.
3. **Söz.** En çok iki cümle. Nereye bakılacağını söyler.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | İkon | Varsayılan |
| --- | --- | --- | --- | --- | --- | --- |
| **md** | 48 px | 16 px | 20 px | 18 px kalın | 24 px | Çocuk |
| **lg** | 56 px | 20 px | 28 px | 20 px kalın | 24 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Ne zaman görünür** | İkinci denemeden sonra. `flow.isHintReady` bunu söyler, bileşen deneme saymaz. |
| **Çubukla birlikte** | Çubuktaki "Show a hint" çubuğu kapatır, ipucu `defaultOpen` ile açık gelir. Çocuk denerken ekranda durur. |
| **Alçak ekran** | İpucu ekranın altında kalırsa ekran ona iner. Yatay telefonda Tofy en küçük boyuna iner, ipucu sorunun altına sığar. |
| **Kapatma** | Aynı butonla kapanır, yazısı "Hide the hint" olur. Yeniden açmanın sınırı yoktur. |
| **Boylar** | `md` şıkların altında, `lg` tablette. Söz de aynı boya geçer. |
| **Dar kap** | Tofy küçülmez, söz alt satıra iner. En uzun kelime yanına sığmazsa balon Tofy’nin altına geçer. |
| **Uzun metin** | İpucu alt satıra iner ve kutu uzar. Çocuğa en fazla iki kısa cümle verin. |
| **Boş hâl** | Yoktur: ipucu olmayan soruda buton konmaz. |
| **Hata hâli** | Yoktur: ipucu yazıyla birlikte gelir, sonradan inmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca** | Tofy bir tur düşünür, söz onun yanından kayarak belirir. | `motion.appear` `motion.fade` |
| **Kapanınca** | İkisi birlikte silinir. | `motion.close` |
| **Basınca** | Buton 2 px iner ve tonu koyulaşır. | `motion.press-in` `motion.trace` |

{% tabs %}

{% tab title="React" %}

{% code title="hint-button.css" %}
```css
/* Açılınca */
.hint-button {
  transition:
    transform var(--tg-motion-appear),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: translateX(var(--tg-offset-enter));
  }
}

/* Kapanınca */
.hint-button[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}

/* Basınca */
.hint-button:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.hint-button__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.hint-button:active .hint-button__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Açılınca
<Animated.View style={animate([{ from: { transform: [{ translateX: t.offset.enter }] }, to: { transform: [{ translateX: 0 }] } }, t.motion.appear], [fade, t.motion.fade])} />

// Kapanınca
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>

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
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- İpucu nereye bakılacağını ya da neyin dinleneceğini söyler.
- Doğru şıktaki kelime ipucunda geçmez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Look at the sky in the picture.* | *It is not sunny or snowy.* |
| Çocuk | *Listen for the word after “because”.* | *Think harder!* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Show a hint, button
>
> Tofy says: Look at the sky in the picture.
>
> Hide the hint, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter ya da Boşluk</kbd> | İpucunu açar ya da kapatır. Odak butonda kalır. |

- Bir basışla açılınca ipucu kendiliğinden bir kez okunur.
- Tofy süstür, okunmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="HintButtonExample.tsx" %}
```tsx
import { AnswerGroup, FeedbackBar, HintButton, QuestionHeader, Stack, useAnswerFlow } from '@tofygo/react';

export default function Example() {
  const flow = useAnswerFlow({ answer: 'rainy' });
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader>How is the weather?</QuestionHeader>
      <AnswerGroup
        label="How is the weather?"
        flow={flow}
        options={[
          { value: 'sunny', label: 'It is sunny' },
          { value: 'rainy', label: 'It is rainy' },
          { value: 'snowy', label: 'It is snowy' },
        ]}
      />
      {/* İkinci denemeden sonra çubuk "Show a hint" der. Basınca çubuk kapanır, yerine ipucu gelir. */}
      {flow.isHintReady && !flow.feedback && <HintButton hint="Look at the sky in the picture." defaultOpen />}
      <FeedbackBar kind={flow.feedback} playKey={flow.attempts} hasAudio={false} onAction={flow.proceed} />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="HintButtonExample.tsx" %}
```tsx
import { AnswerGroup, FeedbackBar, HintButton, QuestionHeader, Stack, useAnswerFlow } from '@tofygo/react-native';

export default function Example() {
  const flow = useAnswerFlow({ answer: 'rainy' });
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader>How is the weather?</QuestionHeader>
      <AnswerGroup
        label="How is the weather?"
        flow={flow}
        options={[
          { value: 'sunny', label: 'It is sunny' },
          { value: 'rainy', label: 'It is rainy' },
          { value: 'snowy', label: 'It is snowy' },
        ]}
      />
      {/* İkinci denemeden sonra çubuk "Show a hint" der. Basınca çubuk kapanır, yerine ipucu gelir. */}
      {flow.isHintReady && !flow.feedback && <HintButton hint="Look at the sky in the picture." defaultOpen />}
      <FeedbackBar kind={flow.feedback} playKey={flow.attempts} hasAudio={false} onAction={flow.proceed} />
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
| `hint` (zorunlu) | `string` |  | İpucu cümlesi. Cevabı söylemez. |
| `open` | `boolean` |  | Açık mı? Verilirse siz yönetirsiniz. |
| `defaultOpen` | `boolean` |  | İlk hâli açık olsun mu? Sonrasını bileşen kendisi yönetir. |
| `onOpenChange` | `(open: boolean) => void` |  | Açılınca `true`, kapanınca `false` ile çalışır. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |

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

<summary>HintButton okur: 4 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `character-stage.size.sm` | 128 px | `ref.size.128` |
| `character-stage.size.md` | 200 px | `ref.size.200` |
| `hint-button.beside` | 24 px | `space.md` |
| `hint-button.gap` | 16 px | `space.sm` |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.close` `motion.fade`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SpeechBubble</strong></td><td>Tofy'nin sözünü taşıyan, kuyruksuz ve sıcak renkli kutu.</td><td><a href="speech-bubble.md">speech-bubble.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="feedback-bar.md">feedback-bar.md</a></td><td></td></tr><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="answer-group.md">answer-group.md</a></td><td></td></tr><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td></td></tr></tbody></table>
