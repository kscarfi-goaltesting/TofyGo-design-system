---
description: "Hafıza oyununun taşı: kapalı durur, dokununca döner, eşini bulunca yeşil kalır."
icon: gamepad
tone: mint
keywords:
  - "MemoryTile"
  - "Oyun"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# MemoryTile

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Oyun](grup-oyun.md) | React ve React Native | Çocuk |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=memory-tile--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=memory-tile--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 8 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/memory-tile--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Çocuk kelime ile çizimi hafızadan eşleştirecekse.
- İki aynı kart aranacaksa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Bütün parçalar baştan görünüyorsa: [MatchPair](match-pair.md)
- Tek kart dönüp anlamını gösterecekse: [FlashCard](flash-card.md)
- Kelime yalnızca tanıtılıyorsa: [WordCard](word-card.md)

{% endcolumn %}
{% endcolumns %}

## Yap ve yapma

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/word-and-art-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/word-and-art-yap.webp" alt="Yap: Bir taşta çizim, eşinde kelime var."></picture></figure>

{% hint style="success" %}
**Yap.** Bir taşta çizim, eşinde kelime var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/word-and-art-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/word-and-art-yapma.webp" alt="Yapma: İki taşta da aynı çizim var."></picture></figure>

{% hint style="danger" %}
**Yapma.** İki taşta da aynı çizim var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çizimle çizim eşleşince çocuk kelimeyi hiç okumaz. Oyun İngilizce değil, resim hatırlatır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/stay-open-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/stay-open-yap.webp" alt="Yap: Bulunan çift yeşil olarak yerinde kalıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Bulunan çift yeşil olarak yerinde kalıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/stay-open-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/stay-open-yapma.webp" alt="Yapma: Bulunan çift yeniden kapalı gibi duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bulunan çift yeniden kapalı gibi duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk neyi bulduğunu görmek ister. Kaybolan çift kazanılan şeyi geri almak gibidir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/few-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/few-yap.webp" alt="Yap: Dört taş var, hepsi parmakla rahat basılıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Dört taş var, hepsi parmakla rahat basılıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/few-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/few-yapma.webp" alt="Yapma: Dar yere küçük küçük taşlar sıkışmış."></picture></figure>

{% hint style="danger" %}
**Yapma.** Dar yere küçük küçük taşlar sıkışmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Taş küçülünce çizim okunmaz ve parmak yanındakine değer. Az çift, çok tur daha iyi öğretir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/parcalar.webp" alt="MemoryTile bileşeninin numaralı parçaları: 1 Taş, 2 Çizim, 3 Kelime, 4 İşaret"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Taş.** Kapalı yüzünde dev pati izi vardır. Bütün kapalı taşlar aynıdır.
2. **Çizim.** Yalnızca taş açıkken görünür. Eşi çizim yerine kelime taşır.
3. **Kelime.** Çift bulununca çizimin altında belirir.
4. **İşaret.** Bulunan çiftin köşesindeki onay.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Oyunun kuralı** | Taş kendi başına karar vermez. Hangi taşın açık olduğunu `useMemoryGame` söyler. |
| **Eşleşmezse** | İki taş kısa süre açık kalır, sonra sessizce kapanır. Ses, kırmızı ve ceza yoktur. |
| **Üçüncü dokunuş** | İki taş açıkken başka taşa dokununca beklenmez: ikisi kapanır, yenisi açılır. |
| **Dar kap** | Taş sütununu doldurur. `md` 128, `lg` 192 px yüksektir. |
| **Uzun kelime** | Kelime alt satıra iner. |
| **Sunucuda çizim** | Sıra her açılışta karışır. Sayfayı sunucuda çiziyorsanız karışık sırayı veriyle birlikte gönderin. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca ve kapanınca** | Taş kendi çevresinde döner. Azaltılmış harekette dönmez, yüzü değişir. | `motion.flip-small` `motion.fade` |
| **Eş bulununca** | Önce biri, hemen ardından öbürü basar: iki pati gibi. İkisi yeşile döner. | `motion.place` `delay.pair` `motion.check` |

## Metin

- Taşta tek kelime yazar.
- Yer sırayla söylenir: "Card 3 of 8".
- Açılan çift sayısı ekranda puan olarak gösterilmez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *You found all the pairs.* | *Finished in 9 tries* |
| Çocuk | *Not a pair yet.* | *Wrong pair!* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Card 3 of 8, closed, button
>
> key, Card 3 of 8, button
>
> key, pair found, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Sıradaki taşa geçer. |
| <kbd>Enter ya da Boşluk</kbd> | Taşı açar. Odak taşın üstünde kalır. |

- Kapalı taşın kelimesi hiçbir yerde söylenmez.
- Açılan taşın kelimesi ve bulunan çift ayrıca duyurulur.
- Bulunan çift renkten başka işaretle de belli olur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="MemoryTileExample.tsx" %}
```tsx
import { useState } from 'react';
import { dealMemoryCards, Grid, Heading, MemoryTile, Stack, Text, useMemoryGame, type WordName } from '@tofygo/react';

const words: readonly WordName[] = ['key', 'bread', 'camera', 'boots'];

export default function Example() {
  // Kartlar bir kez karıştırılır; her çizimde yeniden dağıtılmaz.
  const [cards] = useState(() => dealMemoryCards(words));
  const game = useMemoryGame({ cards });

  return (
    <Stack gap="md">
      <Heading level={2}>Memory Game</Heading>
      <Grid itemWidth="xs" maxColumns={4} gap="sm">
        {cards.map((card, index) => (
          <MemoryTile
            key={card.id}
            text={card.pairId}
            word={card.id.endsWith('-a') ? (card.pairId as WordName) : undefined}
            position={`Card ${index + 1} of ${cards.length}`}
            status={game.status(card)}
            onPress={() => game.flip(card.id)}
          />
        ))}
      </Grid>
      {game.done && <Text size="label">You found all the pairs.</Text>}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="MemoryTileExample.tsx" %}
```tsx
import { useState } from 'react';
import { dealMemoryCards, Grid, Heading, MemoryTile, Stack, Text, useMemoryGame, type WordName } from '@tofygo/react-native';

const words: readonly WordName[] = ['key', 'bread', 'camera', 'boots'];

export default function Example() {
  // Kartlar bir kez karıştırılır; her çizimde yeniden dağıtılmaz.
  const [cards] = useState(() => dealMemoryCards(words));
  const game = useMemoryGame({ cards });

  return (
    <Stack gap="md">
      <Heading level={2}>Memory Game</Heading>
      <Grid itemWidth="xs" maxColumns={4} gap="sm">
        {cards.map((card, index) => (
          <MemoryTile
            key={card.id}
            text={card.pairId}
            word={card.id.endsWith('-a') ? (card.pairId as WordName) : undefined}
            position={`Card ${index + 1} of ${cards.length}`}
            status={game.status(card)}
            onPress={() => game.flip(card.id)}
          />
        ))}
      </Grid>
      {game.done && <Text size="label">You found all the pairs.</Text>}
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
| `text` (zorunlu) | `string` |  | Taşın kelimesi. Kapalıyken söylenmez. |
| `position` (zorunlu) | `string` |  | Taşın yeri: "Card 3 of 8". |
| `status` (zorunlu) | `'hidden' \| 'flipped' \| 'matched'` |  | Kapalı, açık ya da eşi bulunmuş. |
| `onPress` (zorunlu) | `() => void` |  | Basılınca çalışır. |
| `word` | `'apple' \| 'backpack' \| 'ball' \| 'bench' \| 'bicycle' \| 'boots' \| 'bottle' \| 'bread' \| 'bus' \| 'camera' \| 'cheese' \| 'clock' \| 'flower' \| 'hat' \| 'ice-cream' \| 'key' \| 'lamp' \| 'letter' \| 'map' \| 'orange' \| 'suitcase' \| 'tea' \| 'ticket' \| 'umbrella'` |  | Verilirse yüzünde kelime yerine çizim durur. |
| `source` | `ImageSource` |  | Yüzünde duran kendi görseliniz. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

<summary>MemoryTile okur: 15 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `memory-tile.back.fill` | açık `#b596e9`, koyu `#4a3175` | `tone.dusk.surface` |
| `memory-tile.back.paw` | açık `#a98ae0`, koyu `#5b4386` | `tone.dusk.paw` |
| `memory-tile.back.pressed` | açık `#a98ae0`, koyu `#5b4386` | `tone.dusk.paw` |
| `memory-tile.height.lg` | 192 px |  |
| `memory-tile.height.md` | 128 px |  |
| `memory-tile.max-width.lg` | 240 px |  |
| `memory-tile.max-width.md` | 160 px |  |
| `memory-tile.padding.lg` | 16 px | `space.sm` |
| `memory-tile.padding.md` | 12 px |  |
| `memory-tile.radius.lg` | 24 px | `radius.card` |
| `memory-tile.radius.md` | 16 px | `radius.inner` |
| `word-face.border.correct` | açık `#2f6b3b`, koyu `#57b269` | `border.correct` |
| `word-face.border.default` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `word-face.fill.correct` | açık `#c8f0d0`, koyu `#3a2462` | `fill.correct.subtle` |
| `word-face.fill.default` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.pair` `line-width.control` `line-width.selected` `motion.flip-small` `motion.place` `motion.press-in` `motion.trace` `opacity.hover` `opacity.pressed`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>MatchPair</strong></td><td>Eşleme oyunu: çocuk soldaki çizime, sonra sağdaki kelimeye dokunur.</td><td><a href="match-pair.md">match-pair.md</a></td><td></td></tr><tr><td><strong>FlashCard</strong></td><td>Dokununca dönen büyük kelime kartı: önünde çizim ve kelime, arkasında anlamı ya da örnek cümlesi.</td><td><a href="flash-card.md">flash-card.md</a></td><td></td></tr><tr><td><strong>WordCard</strong></td><td>Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında.</td><td><a href="word-card.md">word-card.md</a></td><td></td></tr><tr><td><strong>GameCard</strong></td><td>Oyun seçme kartı: tek renkli büyük yüzey, köşeden taşan pati izi ve oyunun adı.</td><td><a href="game-card.md">game-card.md</a></td><td></td></tr></tbody></table>
