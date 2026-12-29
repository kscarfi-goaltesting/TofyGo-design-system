---
description: "Hafıza oyununun taşı: kapalı durur, dokununca döner, eşini bulunca yeşil kalır."
icon: gamepad
tone: success
keywords:
  - "MemoryTile"
  - "hafıza oyunu eş kart"
  - "memory game pairs flip concentration"
  - "Oyun"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# MemoryTile

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Oyun](grup-oyun.md) | React ve React Native | Çocuk | [Storybook'ta 8 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/memory-tile--belge) |

## Ne zaman kullanılır

- Çocuk kelime ile çizimi hafızadan eşleştirecekse.
- İki aynı kart aranacaksa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=memory-tile--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=memory-tile--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Bütün parçalar baştan görünüyorsa: [MatchPair](match-pair.md)
- Tek kart dönüp anlamını gösterecekse: [FlashCard](flash-card.md)
- Kelime yalnızca tanıtılıyorsa: [WordCard](word-card.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/word-and-art-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/word-and-art-yap.png" alt="Doğru: Bir taşta çizim, eşinde kelime var."></picture></figure>

{% hint style="success" %}
**Doğru.** Bir taşta çizim, eşinde kelime var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/word-and-art-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/word-and-art-yapma.png" alt="Yanlış: İki taşta da aynı çizim var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İki taşta da aynı çizim var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çizimle çizim eşleşince çocuk kelimeyi hiç okumaz. Oyun İngilizce değil, resim hatırlatır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/stay-open-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/stay-open-yap.png" alt="Doğru: Bulunan çift yeşil olarak yerinde kalıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Bulunan çift yeşil olarak yerinde kalıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/stay-open-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/stay-open-yapma.png" alt="Yanlış: Bulunan çift yeniden kapalı gibi duruyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Bulunan çift yeniden kapalı gibi duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk neyi bulduğunu görmek ister. Kaybolan çift kazanılan şeyi geri almak gibidir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/few-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/few-yap.png" alt="Doğru: Dört taş var, hepsi parmakla rahat basılıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Dört taş var, hepsi parmakla rahat basılıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/few-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/few-yapma.png" alt="Yanlış: Dar yere küçük küçük taşlar sıkışmış."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Dar yere küçük küçük taşlar sıkışmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Taş küçülünce çizim okunmaz ve parmak yanındakine değer. Az çift, çok tur daha iyi öğretir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/memory-tile/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/memory-tile/parcalar.png" alt="MemoryTile bileşeninin numaralı parçaları: 1 Taş, 2 Çizim, 3 Kelime, 4 İşaret"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Taş.** Kapalı yüzünde damga biçimi vardır. Bütün kapalı taşlar aynıdır.
2. **Çizim.** Yalnızca taş açıkken görünür. Eşi çizim yerine kelime taşır.
3. **Kelime.** Çift bulununca çizimin altında belirir.
4. **İşaret.** Bulunan çiftin sağ üst köşesindeki onay.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | En geniş | Köşe | İç boşluk | İkonun yeri | Varsayılan |
| --- | --- | --- | --- | --- | --- | --- |
| **md** | 128 px | 200 px | 16 px | 12 px | 64 px | Çocuk |
| **lg** | 192 px | 240 px | 24 px | 16 px | 96 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Oyunun kuralı** | Taş kendi başına karar vermez. Hangi taşın açık olduğunu `useMemoryGame` söyler. |
| **Eşleşmezse** | İki taş kısa süre açık kalır, sonra sessizce kapanır. Ses, kırmızı ve ceza yoktur. |
| **Üçüncü dokunuş** | İki taş açıkken başka taşa dokununca beklenmez: ikisi kapanır, yenisi açılır. |
| **Oyunun sonu** | `useMemoryGame` bitişi son taş dönünce haber verir. Sonuç taşın önüne geçmez. |
| **Dar kap** | Taş sütununu doldurur. `md` 128, `lg` 192 px yüksektir. |
| **Uzun kelime** | Kelime alt satıra iner. |
| **Sunucuda çizim** | Karışık sıra veriyle gelir: `dealMemoryCards` sunucuda ya da oyun başlarken bir kez çağrılır. Çizerken karıştırılmaz. |
| **Boş hâl** | Çizim verilmezse taşın üstünde yalnızca kelime durur. |
| **Hata hâli** | Eşleşmeyen iki taş sessizce kapanır. Kırmızı, ses ve hamle sayısı yoktur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca ve kapanınca** | Taş kendi çevresinde döner. Azaltılmış harekette dönmez, yüzü değişir. | `motion.flip-small` `motion.fade` |
| **Eş bulununca** | Önce biri, hemen ardından öbürü basar: iki pati gibi. İkisi yeşile döner. | `motion.place` `delay.pair` `motion.check` |

{% tabs %}

{% tab title="React" %}

{% code title="memory-tile.css" %}
```css
/* Eş bulununca */
.memory-tile__item {
  animation: tg-settle var(--tg-motion-place) backwards;
  animation-delay: var(--tg-delay-pair);
}

.memory-tile__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
  animation-delay: var(--tg-delay-pair);
}
```
{% endcode %}

{% code title="Kartın dönmesi" %}
```css
.flip {
  inline-size: 12rem; /* token-dışı: örneğin ölçüsü */
  padding: 0;
  border: 0;
  background: none;
  perspective: 60rem; /* token-dışı: dönüşün derinliği */
}

.flip__card {
  display: grid;
  transition: transform var(--tg-motion-flip);
  transform-style: preserve-3d;
}

.flip[aria-pressed='true'] .flip__card {
  transform: rotateY(180deg);
}

.flip__side {
  display: grid;
  grid-area: 1 / 1;
  place-items: center;
  min-block-size: 8rem; /* token-dışı: örneğin ölçüsü */
  border-radius: var(--tg-radius-card);
  background-color: var(--tg-surface-selected);
  color: var(--tg-text-default);
  font: var(--tg-type-card-narrow);
  backface-visibility: hidden;
}

.flip__side:last-child {
  background-color: var(--tg-fill-correct-subtle);
  color: var(--tg-text-on-correct-subtle);
  transform: rotateY(180deg);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, settleFrom, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Eş bulununca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place, { delay: t.delay.pair }])} />

<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check, { delay: t.delay.pair }])} />
```
{% endcode %}

{% code title="Kartın dönmesi" %}
```tsx
import { useState } from 'react';
import { Pressable, Text } from 'react-native';
import Animated from 'react-native-reanimated';
import { transition, useTokens } from '@tofygo/react-native';

export default function Flip() {
  const t = useTokens();
  const [flipped, setFlipped] = useState(false);
  const side = (angle: number, color: string) => ({
    position: 'absolute' as const,
    inset: 0,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderRadius: t.radius.card,
    backgroundColor: color,
    backfaceVisibility: 'hidden' as const,
    // `perspective` her zaman ilk sırada durur.
    transform: [{ perspective: 960 }, { rotateY: `${angle}deg` }],
  });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Umbrella card"
      onPress={() => setFlipped(!flipped)}
      // token-dışı: örnek kartın ölçüsü
      style={{ width: 192, height: 128 }}
    >
      <Animated.View style={[side(flipped ? 180 : 0, t.surface.selected), transition(t.motion.flip, 'transform')]}>
        <Text style={[t.type.card.narrow, { color: t.text.default }]}>umbrella</Text>
      </Animated.View>
      <Animated.View style={[side(flipped ? 360 : 180, t.fill.correct.subtle), transition(t.motion.flip, 'transform')]}>
        <Text style={[t.type.card.narrow, { color: t.text.onCorrectSubtle }]}>şemsiye</Text>
      </Animated.View>
    </Pressable>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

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
- Kelime İngilizce, taşın yeri arayüzün dilinde okunur. Native’de ad tek dil taşır.
- Açılan taşın kelimesi ve bulunan çift ayrıca duyurulur.
- Bulunan çift renkten başka işaretle de belli olur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="MemoryTileExample.tsx" %}
```tsx
import { Grid, Heading, MemoryTile, Stack, Text, useMemoryGame, type WordName } from '@tofygo/react';

/** Kartların sırası oyunun verisiyle gelir. Çizerken karıştırılsa sunucu ile tarayıcı ayrı taşlar dizerdi. */
const cards = ['boots-a', 'key-b', 'bread-a', 'camera-b', 'key-a', 'boots-b', 'camera-a', 'bread-b'].map((id) => ({ id, pairId: id.slice(0, -2) }));

export default function Example() {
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
            position={{ value: index + 1, total: cards.length }}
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
import { Grid, Heading, MemoryTile, Stack, Text, useMemoryGame, type WordName } from '@tofygo/react-native';

/** Kartların sırası oyunun verisiyle gelir. Çizerken karıştırılsa sunucu ile tarayıcı ayrı taşlar dizerdi. */
const cards = ['boots-a', 'key-b', 'bread-a', 'camera-b', 'key-a', 'boots-b', 'camera-a', 'bread-b'].map((id) => ({ id, pairId: id.slice(0, -2) }));

export default function Example() {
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
            position={{ value: index + 1, total: cards.length }}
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
| `position` (zorunlu) | `Place \| string` |  | Taşın yeri: `{ value: 3, total: 8 }`. Ekran okuyucu "Card 3 of 8" der. Kendi cümlenizi de verebilirsiniz. |
| `status` (zorunlu) | `'hidden' \| 'flipped' \| 'matched'` |  | Kapalı, açık ya da eşi bulunmuş. |
| `onPress` (zorunlu) | `() => void` |  | Kapalı taş çevrilince çalışır. Açık taş yeniden basılmaz. |
| `word` | `'letter' \| 'apple' \| 'backpack' \| 'ball' \| 'bench' \| 'bicycle' \| 'boots' \| 'bottle' \| 'bread' \| 'bus' \| 'camera' \| 'cheese' \| 'clock' \| 'flower' \| 'hat' \| 'ice-cream' \| 'key' \| 'lamp' \| 'map' \| 'orange' \| 'suitcase' \| 'tea' \| 'ticket' \| 'umbrella'` |  | Verilirse yüzünde kelime yerine çizim durur. |
| `source` | `ImageSource` |  | Yüzünde duran kendi görseliniz. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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
| `ref` | `Ref<HTMLButtonElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>MemoryTile okur: 17 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `memory-tile.back.fill` | açık `#b596e9`, koyu `#4a3175` | `tone.welcome.surface` |
| `memory-tile.back.place` | açık `#a98ae0`, koyu `#5b4386` | `tone.welcome.emblem` |
| `memory-tile.back.pressed` | açık `#a98ae0`, koyu `#5b4386` | `tone.welcome.emblem` |
| `memory-tile.height.md` | 128 px | `ref.size.128` |
| `memory-tile.height.lg` | 192 px | `ref.size.192` |
| `memory-tile.max-width.md` | 200 px | `ref.size.200` |
| `memory-tile.max-width.lg` | 240 px | `ref.size.240` |
| `memory-tile.padding.md` | 12 px | `inner.md` |
| `memory-tile.padding.lg` | 16 px | `space.sm` |
| `memory-tile.place.md` | 64 px | `ref.size.64` |
| `memory-tile.place.lg` | 96 px | `ref.size.96` |
| `memory-tile.radius.md` | 16 px | `radius.inner` |
| `memory-tile.radius.lg` | 24 px | `radius.card` |
| `word-face.border.correct` | açık `#2f6b3b`, koyu `#57b269` | `border.correct` |
| `word-face.border.default` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `word-face.fill.correct` | `#c8f0d0` | `fill.correct.subtle` |
| `word-face.fill.default` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.pair` `line-width.control` `line-width.selected` `motion.flip-small` `motion.place` `motion.press-in` `motion.trace` `opacity.hover` `opacity.pressed` `tilt.mark`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>MatchPair</strong></td><td>Eşleme oyunu: çocuk soldaki çizime, sonra sağdaki kelimeye dokunur.</td><td><a href="match-pair.md">match-pair.md</a></td><td></td></tr><tr><td><strong>FlashCard</strong></td><td>Dokununca dönen büyük kelime kartı: önünde çizim ve kelime, arkasında anlamı ya da örnek cümlesi.</td><td><a href="flash-card.md">flash-card.md</a></td><td></td></tr><tr><td><strong>WordCard</strong></td><td>Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında.</td><td><a href="word-card.md">word-card.md</a></td><td></td></tr><tr><td><strong>GameCard</strong></td><td>Oyun seçme kartı: tek renkli büyük yüzey, damga biçiminde ikon ve oyunun adı.</td><td><a href="game-card.md">game-card.md</a></td><td></td></tr></tbody></table>
