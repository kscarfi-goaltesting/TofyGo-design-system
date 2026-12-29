---
description: "Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap."
icon: circle-question
tone: brand
keywords:
  - "AnswerGroup"
  - "şıklar çoktan seçmeli soru cevaplar"
  - "multiple choice quiz question answers options"
  - "Soru"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# AnswerGroup

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Soru](grup-soru.md) | React ve React Native | Çocuk | [Storybook'ta 5 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/answer-group--belge) |

## Ne zaman kullanılır

- Doğru cevabı olan bir soru sorulacaksa.
- Yanlış cevaptan sonra çocuk yeniden deneyecekse.
- Şıklar çizimliyse iki sütunlu ızgara için.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=answer-group--list&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=answer-group--list&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Doğru cevabı yoksa: [RadioGroup](radio-group.md)
- Harf harf yazılacaksa: [SpellRow](spell-row.md)
- İki sütun eşlenecekse: [MatchPair](match-pair.md)
- Kareler sıraya dizilecekse: [ProcessFrames](process-frames.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-group/not-yet-first-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-group/not-yet-first-yap.png" alt="Doğru: İlk yanlışta doğru şık kapalı kalıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** İlk yanlışta doğru şık kapalı kalıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-group/not-yet-first-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-group/not-yet-first-yapma.png" alt="Yanlış: İlk yanlışta doğru şık açılmış."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İlk yanlışta doğru şık açılmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Cevap hemen açılırsa çocuk dinlemeyi bırakır. Önce yeniden dinler, sonra ipucu gelir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-group/few-options-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-group/few-options-yap.png" alt="Doğru: Üç şık."></picture></figure>

{% hint style="success" %}
**Doğru.** Üç şık.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-group/few-options-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-group/few-options-yapma.png" alt="Yanlış: Altı şık."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Altı şık.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çok şık dikkat sorusuna döner. Çocuk İngilizceyi değil, listeyi okumaya çalışır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-group/same-kind-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-group/same-kind-yap.png" alt="Doğru: Bütün şıklar çizimli."></picture></figure>

{% hint style="success" %}
**Doğru.** Bütün şıklar çizimli.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-group/same-kind-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-group/same-kind-yapma.png" alt="Yanlış: Bir şık çizimli, ikisi yazı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Bir şık çizimli, ikisi yazı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Farklı duran şık cevabı ele verir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-group/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-group/parcalar.png" alt="AnswerGroup bileşeninin numaralı parçaları: 1 Grup, 2 Şık"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Grup.** Tek Tab durağıdır. Adı sorunun cümlesidir.
2. **Şık.** İki ile dört tane. Aralarında 16 px boşluk var, dokunma alanları bu boşluğa 4’er px girer.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **lg** | 64 px | 16 px | 16 px | 20 px kalın, yetişkinde 18 px kalın | Çocuk |
| **xl** | 72 px | 16 px | 16 px | 20 px kalın, yetişkinde 18 px kalın |  |
| **fill** | 56 px | 16 px | 16 px | 20 px kalın, yetişkinde 18 px kalın |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Sıra** | Birinci yanlışta "yeniden dinle", ikincide ipucu, üçüncüde cevap sakince gösterilir. Sınırlar `hintAfter` ve `revealAfter` ile değişir. |
| **Çizimli şıklar** | `layout="grid"` ile yan yana durur. Dört kart 840 px’ten dar kapta ikişer iner, daha genişinde tek sıra olur. Kart genişledikçe çizim de büyür. Yazı büyütülünce tek sütuna iner, kelime bölünmez. |
| **Telefonda dört kart** | `size="fill"` sorudan ve alttaki çubuktan kalan yeri doldurur. Yer daraldıkça çizim 48 px’e kadar küçülür, dört kart kaydırmadan görünür. Yatay telefonda çizim kelimenin yanına geçer. |
| **Dil** | `lang` sorunun ve şıkların dilidir, varsayılanı `en`. Klavye ipucu arayüzün dilinde kalır. |
| **Sonuç sunucudaysa** | `answer` verilmez. Şık "Checking…" der, sonuç gelince `flow.resolve` çağrılır. |
| **Birlikte çalışma** | `useAnswerFlow` sonucunu hem buna hem FeedbackBar’a verin. İkisi aynı anda, doğru sırayla oynar. |
| **İpucu** | Sırası gelince `flow.isHintReady` olur, ekran HintButton’ı şıkların altına koyar. |
| **Acele yok** | Süre, can ve sayaç yoktur. Çocuk istediği kadar bekler. |
| **Dar kap** | Şıklar alt alta durur ve kabı doldurur. Çizimli şıklar ikişer iner. |
| **Uzun metin** | Uzun şık kendi kutusunu uzatır, öbürleri yerinde kalır. Aynı sıradaki çizimler hizalı kalır. |
| **Boş hâl** | Yoktur: en az iki şık verilir. Soru gelene kadar ekranda `Skeleton` durur. |
| **Hata hâli** | Yanlış şık “Not yet” der, sonra kapanır. Öbürleri açık kalır, puan ve can eksilmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Soru gelince** | Şıklar birlikte belirir, teker teker gelmez. | `motion.fade` |
| **Cevaptan sonra** | Şıklar yerinde kalır. Önce renk, sonra işaret, sonra alttaki çubuk gelir. | `delay.answer` `motion.check` |

{% tabs %}

{% tab title="React" %}

{% code title="answer-group.css" %}
```css
/* Soru gelince */
.answer-group {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Cevaptan sonra */
.answer-group__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
  animation-delay: var(--tg-delay-answer);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, settleFrom, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Soru gelince
<Animated.View style={animate([fade, t.motion.fade])} />

// Cevaptan sonra
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check, { delay: t.delay.answer }])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- `label` sorunun kendisidir, şıklardan önce okunur.
- Şıklar aynı kalıpta yazılır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Which one is a cat?* | *Choose the correct option from the list below* |
| Çocuk | *What does she need?* | *Question 4* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Which one is a cat?, radio group
>
> a cat, radio button, not checked, 1 of 3

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Gruba bir kez gelir, sonra çubuğun butonuna geçer. |
| <kbd>Ok tuşları</kbd> | Şıklar arasında gezer. Izgarada satırları ve sütunları bilir. |
| <kbd>Boşluk</kbd> <kbd>Enter</kbd> | Cevap verir. |

- Ok tuşu cevap vermez. Tarayıcının kendi davranışı seçerdi, bu yüzden değiştirildi.
- Klavyeyle gelince grubun altında kısa bir ipucu belirir. Ekran okuyucu aynı cümleyi grubun açıklaması olarak okur.
- Sonuç FeedbackBar tarafından bir kez duyurulur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="AnswerGroupExample.tsx" %}
```tsx
import { AnswerGroup, FeedbackBar, Stack, Text, useAnswerFlow } from '@tofygo/react';

const options = [
  { value: 'cat', label: 'a cat' },
  { value: 'dog', label: 'a dog' },
  { value: 'bird', label: 'a bird' },
];

export default function Example() {
  const flow = useAnswerFlow({ answer: 'cat', hasHint: true });
  return (
    <Stack gap="none">
      <Stack gap="md" padding="md">
        <Text size="question">Which one says “meow”?</Text>
        <AnswerGroup label="Which one says meow?" options={options} flow={flow} />
      </Stack>
      <FeedbackBar kind={flow.feedback} playKey={flow.attempts} hasAudio={false} message={flow.feedback === 'hint' ? 'It has soft paws.' : undefined} onAction={flow.proceed} />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="AnswerGroupExample.tsx" %}
```tsx
import { AnswerGroup, FeedbackBar, Stack, Text, useAnswerFlow } from '@tofygo/react-native';

const options = [
  { value: 'cat', label: 'a cat' },
  { value: 'dog', label: 'a dog' },
  { value: 'bird', label: 'a bird' },
];

export default function Example() {
  const flow = useAnswerFlow({ answer: 'cat', hasHint: true });
  return (
    <Stack gap="none">
      <Stack gap="md" padding="md">
        <Text size="question">Which one says “meow”?</Text>
        <AnswerGroup label="Which one says meow?" options={options} flow={flow} />
      </Stack>
      <FeedbackBar kind={flow.feedback} playKey={flow.attempts} hasAudio={false} message={flow.feedback === 'hint' ? 'It has soft paws.' : undefined} onAction={flow.proceed} />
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
| `label` (zorunlu) | `string` |  | Sorunun cümlesi. Ekran okuyucu şıklardan önce okur. |
| `options` (zorunlu) | `readonly Pick<AnswerOptionProps, 'value' \| 'label' \| 'word' \| 'source' \| 'lang'>[]` |  | İki ile dört şık. |
| `lang` | `'en' \| 'tr'` | `'en'` | Sorunun dili. Ekran okuyucu doğru sesle okur. Şıkkın dili ayrıca verilebilir. |
| `flow` | `AnswerFlow` |  | `useAnswerFlow()` sonucu. FeedbackBar da kullanılıyorsa ikisine aynısı verilir. |
| `onChoose` | `(value: string) => void` |  | Şıkka basılınca değeriyle çalışır. |
| `onResult` | `(attempts: number, correct: boolean) => void` |  | Soru bitince bir kez. |
| `layout` | `'list' \| 'grid'` | `'list'` | Görselli şıkta yan yana durur, dar kapta ikişer iner. |
| `size` | `'lg' \| 'xl' \| 'fill'` | `'lg'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. `fill` telefonda sorudan ve alttaki çubuktan kalan yeri doldurur: yer darsa çizimler küçülür, dört kart kaydırmadan görünür. Kabı esnek bir dikey dizidir (`Stack grow`). |
| `answer` | `string` |  | Doğru şık. Sonuç sunucudan geliyorsa verilmez; o zaman `resolve` çağrılır. |
| `hasHint` | `boolean` |  | Bu soruda ipucu var mı? Yoksa ikinci yanlışta da yeniden dinlenir. |
| `hintAfter` | `number` |  | İpucunun geldiği yanlış sayısı. |
| `revealAfter` | `number` |  | Cevabın sakince gösterildiği yanlış sayısı. |

### AnswerFlow

Sorunun durumu ve yapılabilecekler.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `feedback` (zorunlu) | `'correct' \| 'not-yet' \| 'hint' \| 'revealed'` |  | Çubuğun hâli. Çubuk kapalıysa `null`. |
| `isFinished` (zorunlu) | `boolean` |  | Doğru bulundu ya da cevap gösterildi. |
| `isHintReady` (zorunlu) | `boolean` |  | İpucunun sırası geldi ve soru sürüyor: `HintButton` şimdi ekrana gelir. |
| `option` (zorunlu) | `{ status: AnswerFlowOptionStatus; isOpen: boolean }` |  |  |
| `choose` (zorunlu) | `void` |  |  |
| `resolve` (zorunlu) | `void` |  | Sunucudan gelen sonuç. |
| `settle` (zorunlu) | `void` |  | Dokunuş hareketi son durumuna getirir. |
| `proceed` (zorunlu) | `void` |  | Çubuğun butonu: "henüz değil" ve ipucundan sonra soruya döner. |
| `phase` (zorunlu) | `'idle' \| 'checking' \| 'correct' \| 'not-yet' \| 'hint' \| 'revealed'` |  |  |
| `chosen` (zorunlu) | `string \| null` |  | Son dokunulan şık. |
| `missed` (zorunlu) | `readonly string[]` |  | Denenmiş, henüz olmayan şıklar; deneme sırasıyla. |
| `attempts` (zorunlu) | `number` |  | Verilen cevap sayısı. |
| `answer` (zorunlu) | `string \| null` |  | Doğru şık. Yalnızca bulununca ya da gösterilince dolar. |
| `settled` (zorunlu) | `boolean` |  | Hareket bitti ya da dokunuşla kesildi. |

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

<summary>AnswerGroup okur: 2 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `answer-option.row` | 840 px | `breakpoint.lg` |
| `answer-option.tile-min` | 128 px | `ref.size.128` |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.fade` `space.sm`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>AnswerOption</strong></td><td>Sorunun bir şıkkı; dokunmak cevap vermektir.</td><td><a href="answer-option.md">answer-option.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="feedback-bar.md">feedback-bar.md</a></td><td></td></tr><tr><td><strong>QuestionHeader</strong></td><td>Soru cümlesi ve onu okuyan dinle butonu.</td><td><a href="question-header.md">question-header.md</a></td><td></td></tr><tr><td><strong>HintButton</strong></td><td>İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu.</td><td><a href="hint-button.md">hint-button.md</a></td><td></td></tr></tbody></table>
