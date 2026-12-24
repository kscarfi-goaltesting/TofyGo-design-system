---
description: "Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir."
icon: circle-question
tone: passport
keywords:
  - "FeedbackBar"
  - "Soru"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# FeedbackBar

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Soru](grup-soru.md) | React ve React Native | Çocuk |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=feedback-bar--correct&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=feedback-bar--correct&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/feedback-bar--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Çocuk bir soruyu cevaplayınca, her seferinde.
- İpucu ya da cevap gösterilecekse.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Görev ya da şehir bittiyse: [Celebration](celebration.md)
- Kısa bir haber verilecekse: [Toast](toast.md)
- Bağlantı koptuysa: [OfflineState](offline-state.md)

{% endcolumn %}
{% endcolumns %}

## Yap ve yapma

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/say-next-step-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/say-next-step-yap.webp" alt="Yap: &quot;Not yet. Listen once more.&quot; ve Listen."></picture></figure>

{% hint style="success" %}
**Yap.** "Not yet. Listen once more." ve Listen.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/say-next-step-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/say-next-step-yapma.webp" alt="Yapma: &quot;Wrong!&quot; ve yalnızca Next."></picture></figure>

{% hint style="danger" %}
**Yapma.** "Wrong!" ve yalnızca Next.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Suçlayan söz çocuğu durdurur. Sıradaki iş yazınca yeniden dener.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/quiet-hint-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/quiet-hint-yap.webp" alt="Yap: İpucu kısa ve cevabı söylemiyor."></picture></figure>

{% hint style="success" %}
**Yap.** İpucu kısa ve cevabı söylemiyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/quiet-hint-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/quiet-hint-yapma.webp" alt="Yapma: İpucu cevabın kendisi."></picture></figure>

{% hint style="danger" %}
**Yapma.** İpucu cevabın kendisi.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İpucu bir kapı açar, içeriyi göstermez. Çocuk kendisi bulunca öğrenir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/one-praise-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/one-praise-yap.webp" alt="Yap: Sade bir &quot;Yes!&quot;."></picture></figure>

{% hint style="success" %}
**Yap.** Sade bir "Yes!".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/one-praise-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/one-praise-yapma.webp" alt="Yapma: Her doğruda büyük övgü."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her doğruda büyük övgü.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Büyük söz yirmi soruda değerini yitirir. Kutlama görev sonuna saklanır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/parcalar.webp" alt="FeedbackBar bileşeninin numaralı parçaları: 1 Tofy, 2 Sonuç, 3 Açıklama, 4 Ana buton"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Tofy.** Arayüz durunca oynar. Cevaptan önce görünmez.
2. **Sonuç.** Bir ikon ve bir cümle. Zemin beyaz kalır, renk ikondadır.
3. **Açıklama.** İsteğe bağlı. İpucu burada yazar.
4. **Ana buton.** İlk andan çalışır. Odak kendiliğinden buraya gelir.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Sıra** | Önce şıkkın rengi, sonra işareti, sonra bu çubuk, en son Tofy. Hiçbiri çocuğu bekletmez. |
| **Dokununca** | Ekrana dokunmak süren hareketi son hâline getirir. Sonraki soruya yalnızca buton geçirir. |
| **Dar kap** | Buton sözün altına iner ve satırı doldurur. Geniş kapta sağda durur. |
| **Aynı sonuç** | Art arda iki "henüz değil" gelirse `playKey` değiştirilir. Çubuk ve ses baştan başlar. |
| **Kapanınca** | Aşağı iner. Odak, geldiği şıkka döner. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Gelirken** | Çubuk alttan kayar. | `delay.answer` `motion.slide` `motion.fade` |
| **Çubuk durunca** | Tofy başını sallar ya da patisini uzatır. Bir kez. | `budget.correct` `budget.not-yet` |
| **Kapanırken** | Belirdiğinden hızlı çekilir. | `motion.close` |
| **Azaltılmış harekette** | Çubuk kaymadan belirir, Tofy tek karede durur. | `motion.reduced` |

## Metin

- Hazır cümleler yeter. Değiştirirsen en çok sekiz kelime.
- "Wrong", "fail" ve "lost" yazılmaz.
- Ünlem yalnızca doğruda ve bir tanedir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Not yet. Listen once more.* | *Wrong answer! Try harder.* |
| Çocuk | *Yes! That’s the one.* | *Perfect! You are a genius!!!* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Not yet. Listen once more.
>
> Listen, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | Odak butonda olduğu için sıradaki işi başlatır. |
| <kbd>Shift + Tab</kbd> | Şıklara geri döner. |

- Sonuç bir kez duyurulur.
- Tofy süstür, okuyucu atlar. Söylediği her şey yazıda da vardır.
- Sesin karşılığı ekranda hep görünür.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="FeedbackBarExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, FeedbackBar, Stack } from '@tofygo/react';

export default function Example() {
  const [answered, setAnswered] = useState(false);
  return (
    <Stack gap="none">
      <Stack padding="md">
        <Button variant="secondary" onPress={() => setAnswered(true)}>
          Answer the question
        </Button>
      </Stack>
      <FeedbackBar kind={answered ? 'correct' : null} message="A cat says “meow”." onAction={() => setAnswered(false)} />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="FeedbackBarExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, FeedbackBar, Stack } from '@tofygo/react-native';

export default function Example() {
  const [answered, setAnswered] = useState(false);
  return (
    <Stack gap="none">
      <Stack padding="md">
        <Button variant="secondary" onPress={() => setAnswered(true)}>
          Answer the question
        </Button>
      </Stack>
      <FeedbackBar kind={answered ? 'correct' : null} message="A cat says “meow”." onAction={() => setAnswered(false)} />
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
| `kind` (zorunlu) | `'correct' \| 'not-yet' \| 'hint' \| 'revealed'` |  | Hangi sonuç. `null` ise çubuk kapalıdır. |
| `onAction` (zorunlu) | `() => void` |  | Buton ilk andan çalışır, hareketin bitmesi beklenmez. |
| `title` | `string` |  | Verilmezse duruma göre gelir: "Yes!", "Not yet. Listen once more." |
| `message` | `string` |  | İpucu ya da kısa açıklama. En fazla sekiz kelime. |
| `actionLabel` | `string` |  | Butonun yazısı. Verilmezse duruma göre "Next" ya da "Listen". |
| `playKey` | `string \| number` |  | Aynı sonuç arka arkaya gelirse değişir: `flow.attempts`. Çubuk ve ses baştan başlar. |
| `tofy` | `boolean` |  | Tofy görünmesin istenirse `false`. |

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

<summary>FeedbackBar okur: 6 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `feedback-bar.border` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `feedback-bar.fill` | açık `#ffffff`, koyu `#3a2462` | `surface.raised` |
| `feedback-bar.gap` | 16 px | `space.sm` |
| `feedback-bar.padding` | 24 px | `space.md` |
| `feedback-bar.radius` | 24 px | `radius.card` |
| `feedback-bar.text-width` | 120 px |  |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.answer` `layer.sticky` `line-width.divider` `motion.close` `motion.fade` `motion.slide` `size.content.default` `size.content.narrow` `space.xs` `text.default` `type.body` `type.card.narrow`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="answer-group.md">answer-group.md</a></td><td></td></tr><tr><td><strong>HintButton</strong></td><td>İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu.</td><td><a href="hint-button.md">hint-button.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr><tr><td><strong>TofyStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini doğru yerde ve bir kez oynatır.</td><td><a href="tofy-stage.md">tofy-stage.md</a></td><td></td></tr></tbody></table>
