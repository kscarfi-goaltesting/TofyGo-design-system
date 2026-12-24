---
description: "Eşleme oyunu: çocuk soldaki çizime, sonra sağdaki kelimeye dokunur."
icon: gamepad
tone: mint
keywords:
  - "MatchPair"
  - "eşleştirme eşleştir"
  - "Oyun"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# MatchPair

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Oyun](grup-oyun.md) | React ve React Native | Çocuk |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=match-pair--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=match-pair--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/match-pair--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Üç ile altı kelime birlikte tekrar edilirken.
- Kelime çizimiyle ya da kısa anlamıyla eşleştirilecekse.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Parçalar kapalı duracaksa: [MemoryTile](memory-tile.md)
- Tek bir soru sorulacaksa: [AnswerGroup](answer-group.md)
- Kelime harf harf kurulacaksa: [SpellRow](spell-row.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/match-pair/few-pairs-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/match-pair/few-pairs-yap.webp" alt="Yap: Üç çift var, hepsi ekrana sığıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Üç çift var, hepsi ekrana sığıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/match-pair/few-pairs-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/match-pair/few-pairs-yapma.webp" alt="Yapma: Yedi çift var, çocuk kaydırarak arıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yedi çift var, çocuk kaydırarak arıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Eşinin yerini görmeyen çocuk kelimeyi değil yeri aklında tutar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/match-pair/mixed-order-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/match-pair/mixed-order-yap.webp" alt="Yap: Kelimeler çizimlerle farklı sırada."></picture></figure>

{% hint style="success" %}
**Yap.** Kelimeler çizimlerle farklı sırada.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/match-pair/mixed-order-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/match-pair/mixed-order-yapma.webp" alt="Yapma: Her kelime çiziminin tam karşısında."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her kelime çiziminin tam karşısında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Aynı sırada duran çiftler okumadan, yan yana dokunarak biter.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/match-pair/one-answer-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/match-pair/one-answer-yap.webp" alt="Yap: Her çizimin tek bir kelimesi var."></picture></figure>

{% hint style="success" %}
**Yap.** Her çizimin tek bir kelimesi var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/match-pair/one-answer-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/match-pair/one-answer-yapma.webp" alt="Yapma: Aynı kelime sağda iki kez yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Aynı kelime sağda iki kez yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İki doğru varken biri kabul edilmezse çocuk bildiği şeyden şüphe eder.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/match-pair/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/match-pair/parcalar.webp" alt="MatchPair bileşeninin numaralı parçaları: 1 Sol sütun, 2 Parça, 3 Cümle"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Sol sütun.** Çizimler. Kelimesi çift bulununca altında belirir.
2. **Parça.** Büyük bir dokunma alanı. İki sütunun satırları hizadadır.
3. **Cümle.** Sıradaki işi ve sonucu söyler. Yeri baştan ayrılmıştır.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dokunma** | İki yandan da başlanır. Aynı parçaya yeniden dokununca seçim kalkar. |
| **Eşleşirse** | Çift yeşil kalır ve yerinden oynamaz. |
| **Eşleşmezse** | İkili kısa süre durur, sonra sessizce kapanır. Yeni dokunuş beklemez. |
| **Dar kap** | İki sütun kalır, yazı alt satıra iner. Satırlar birlikte uzar. |
| **Sıra** | Bileşen karıştırmaz. Uygulama sağ sütunu bir kez karıştırıp verir. |
| **Uzun metin** | Yazı kutusunda alt satıra iner. Yan yana duran iki parça birlikte uzar. |
| **Boş hâl** | Yoktur: iki sütunda da en az iki parça verilir. |
| **Hata hâli** | Eşleşmeyen ikili kısa süre durur ve sessizce kapanır. Ekran okuyucu “Not a pair yet.” der. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Seçince** | Zemin ve kenar renk alır, sağ üst köşeye işaret basılır. | `motion.state` `motion.check` |
| **Çift bulununca** | Önce ilk dokunulan basar, hemen ardından eşi. Çizim kalkar, kelimesi altında belirir. | `motion.place` `delay.pair` `motion.lift` |

{% tabs %}

{% tab title="React" %}

{% code title="match-pair.css" %}
```css
/* Seçince */
.match-pair__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.match-pair[data-selected] .match-pair__fill {
  opacity: 1;
}

.match-pair__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
}

/* Çift bulununca */
.match-pair__picture {
  transition: transform var(--tg-motion-press-in);
}

.match-pair[data-lifted] .match-pair__picture {
  transform: scale(var(--tg-scale-lifted));
  transition: transform var(--tg-motion-lift);
}

.match-pair__mark {
  animation: tg-settle var(--tg-motion-place) backwards;
  animation-delay: var(--tg-delay-pair);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, settleFrom, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Seçince
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check])} />

// Çift bulununca
<Animated.View
  style={[
    { transform: [{ scale: lifted ? t.scale.lifted : 1 }] },
    transition(lifted ? t.motion.lift : t.motion.pressIn, 'transform'),
  ]}
/>

<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place, { delay: t.delay.pair }])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Oyunun adı bir iş söyler: "Match the words".
- Parçada tek kelime ya da en çok 8 kelimelik bir cümle yazar.
- Deneme sayısı çocuğa yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Not a pair yet.* | *Wrong! Try again.* |
| Çocuk | *key: pair found.* | *Correct! +10 points* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Match the words, group
>
> Left side, group
>
> key, button
>
> key Picked, button
>
> Picked: key. Now pick its pair.
>
> key: pair found.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Sütuna girer, sonra öbür sütuna geçer. |
| <kbd>Yukarı ve aşağı ok</kbd> | Sütunda gezer. Bulunan parçaları atlar. |
| <kbd>Home ve End</kbd> | Sütunun ilk ve son parçasına gider. |
| <kbd>Enter ya da Boşluk</kbd> | Parçayı seçer ya da eşler. |

- Sürükleme yoktur, her şey dokunarak yapılır.
- Seçili, doğru ve henüz eşleşmeyen parça işaretle de ayrılır.
- Klavyeyle gelince cümlenin yerinde kısa bir ipucu belirir. Ekran okuyucu onu sütunun açıklaması olarak okur.
- Çizimin adı okuyucuya söylenir; görmeyen çocuk da oynar.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="MatchPairExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, MatchPair, Stack, type WordName } from '@tofygo/react';

const words: readonly WordName[] = ['key', 'bread', 'camera', 'boots'];
const pictures = words.map((word) => ({ id: `${word}-picture`, pairId: word, text: word, word }));
// Kelimeler çizimlerden farklı sırada verilir.
const names = ['camera', 'key', 'boots', 'bread'].map((word) => ({ id: `${word}-name`, pairId: word, text: word }));

export default function Example() {
  const [done, setDone] = useState(false);

  return (
    <Stack gap="md">
      <Heading level={2}>Match the Words</Heading>
      <MatchPair label="Match the words" left={pictures} right={names} onDone={() => setDone(true)} />
      {done && <Button onPress={() => {}}>Continue</Button>}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="MatchPairExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, MatchPair, Stack, type WordName } from '@tofygo/react-native';

const words: readonly WordName[] = ['key', 'bread', 'camera', 'boots'];
const pictures = words.map((word) => ({ id: `${word}-picture`, pairId: word, text: word, word }));
// Kelimeler çizimlerden farklı sırada verilir.
const names = ['camera', 'key', 'boots', 'bread'].map((word) => ({ id: `${word}-name`, pairId: word, text: word }));

export default function Example() {
  const [done, setDone] = useState(false);

  return (
    <Stack gap="md">
      <Heading level={2}>Match the Words</Heading>
      <MatchPair label="Match the words" left={pictures} right={names} onDone={() => setDone(true)} />
      {done && <Button onPress={() => {}}>Continue</Button>}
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
| `label` (zorunlu) | `string` |  | Oyunun adı: "Match the words". |
| `left` (zorunlu) | `readonly MatchPairItem[]` |  | Üç ile altı parça. |
| `right` (zorunlu) | `readonly MatchPairItem[]` |  | Sağ sütundaki parçalar. Sırası soldakinden farklı verilir. |
| `onMatch` | `(pairId: string) => void` |  | Bir çift tutunca kimliğiyle çalışır. |
| `onDone` | `(attempts: number) => void` |  | Bütün çiftler bitince deneme sayısıyla çalışır. |

### MatchPairItem

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `text` (zorunlu) | `string` |  | Yazı. Çizimli parçada da ekran okuyucu bunu söyler. |
| `word` | `'apple' \| 'backpack' \| 'ball' \| 'bench' \| 'bicycle' \| 'boots' \| 'bottle' \| 'bread' \| 'bus' \| 'camera' \| 'cheese' \| 'clock' \| 'flower' \| 'hat' \| 'ice-cream' \| 'key' \| 'lamp' \| 'letter' \| 'map' \| 'orange' \| 'suitcase' \| 'tea' \| 'ticket' \| 'umbrella'` |  | TofyGo’nun kelime çizimi. |
| `source` | `ImageSource` |  | Kendi görseliniz. |
| `pairId` (zorunlu) | `string` |  |  |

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

<summary>MatchPair okur: 18 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `match-pair.column-gap` | 24 px | `space.md` |
| `match-pair.gap` | 16 px | `space.sm` |
| `match-pair.height` | 96 px |  |
| `match-pair.max-width` | 480 px | `size.content.narrow` |
| `match-pair.message` | Atkinson Hyperlegible Next 700, 18/1.5 | `type.body-strong` |
| `match-pair.padding` | 8 px | `inner.sm` |
| `match-pair.radius` | 20 px | `radius.control.lg` |
| `match-pair.section-gap` | 24 px | `space.md` |
| `match-pair.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `word-face.border.correct` | açık `#2f6b3b`, koyu `#57b269` | `border.correct` |
| `word-face.border.default` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `word-face.border.not-yet` | açık `#765e04`, koyu `#ffd966` | `border.not-yet` |
| `word-face.border.selected` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `word-face.fill.correct` | açık `#c8f0d0`, koyu `#194829` | `fill.correct.subtle` |
| `word-face.fill.default` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `word-face.fill.not-yet` | açık `#ffecb3`, koyu `#4f390f` | `fill.not-yet.subtle` |
| `word-face.fill.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `word-face.fill.selected` | açık `#efe8fb`, koyu `#4a3175` | `surface.selected` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.pair` `line-width.control` `line-width.selected` `motion.fade` `motion.open` `motion.place`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>MemoryTile</strong></td><td>Hafıza oyununun taşı: kapalı durur, dokununca döner, eşini bulunca yeşil kalır.</td><td><a href="memory-tile.md">memory-tile.md</a></td><td></td></tr><tr><td><strong>WordCard</strong></td><td>Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında.</td><td><a href="word-card.md">word-card.md</a></td><td></td></tr><tr><td><strong>SpellRow</strong></td><td>Harf dizme oyunu: çocuk kelimeyi dinler ve tepsideki harflerden kurar.</td><td><a href="spell-row.md">spell-row.md</a></td><td></td></tr><tr><td><strong>GameCard</strong></td><td>Oyun seçme kartı: tek renkli büyük yüzey, köşeden taşan pati izi ve oyunun adı.</td><td><a href="game-card.md">game-card.md</a></td><td></td></tr></tbody></table>
