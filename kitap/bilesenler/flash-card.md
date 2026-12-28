---
description: "Dokununca dönen büyük kelime kartı: önünde çizim ve kelime, arkasında anlamı ya da örnek cümlesi."
icon: gamepad
tone: success
keywords:
  - "FlashCard"
  - "dönen kart ezber kartı"
  - "flashcard flip vocabulary study"
  - "Oyun"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# FlashCard

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Oyun](grup-oyun.md) | React ve React Native | Çocuk | [Storybook'ta 8 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/flash-card--belge) |

## Ne zaman kullanılır

- Çocuk yeni kelimeleri tek tek çalışırken.
- Kelimenin anlamı önce düşünülüp sonra görülecekse.
- Ders sonunda kelimeler tekrar edilirken.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=flash-card--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=flash-card--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Kart dönmeyecekse: [WordCard](word-card.md)
- Kapalı kartlar arasından eş aranacaksa: [MemoryTile](memory-tile.md)
- Uzun bir açıklama okunacaksa: [Card](card.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/flash-card/short-back-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/flash-card/short-back-yap.png" alt="Yap: Arkada tek kısa cümle var."></picture></figure>

{% hint style="success" %}
**Yap.** Arkada tek kısa cümle var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/flash-card/short-back-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/flash-card/short-back-yapma.png" alt="Yapma: Arkada üç cümlelik bir tanım var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Arkada üç cümlelik bir tanım var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk kartı cevabı görmek için çevirir. Uzun tanım yeni bir okuma görevine döner.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/flash-card/one-big-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/flash-card/one-big-yap.png" alt="Yap: Ekranda tek kart var."></picture></figure>

{% hint style="success" %}
**Yap.** Ekranda tek kart var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/flash-card/one-big-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/flash-card/one-big-yapma.png" alt="Yapma: İki kart yan yana sıkışmış."></picture></figure>

{% hint style="danger" %}
**Yapma.** İki kart yan yana sıkışmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kartın işi tek kelimeye bakmaktır. İkinci kart dikkati böler, yazı da daralır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/flash-card/answer-behind-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/flash-card/answer-behind-yap.png" alt="Yap: Anlam yalnızca arka yüzde."></picture></figure>

{% hint style="success" %}
**Yap.** Anlam yalnızca arka yüzde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/flash-card/answer-behind-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/flash-card/answer-behind-yapma.png" alt="Yapma: Türkçesi ön yüzde kelimeyle birlikte yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Türkçesi ön yüzde kelimeyle birlikte yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk önce hatırlamaya çalışır, sonra bakar. Cevap önde durunca hatırlama adımı kaybolur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/flash-card/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/flash-card/parcalar.png" alt="FlashCard bileşeninin numaralı parçaları: 1 Kart, 2 Çizim, 3 Kelime, 4 Dönme işareti, 5 Dinle butonu"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Kart.** Tek renkli büyük yüzey. Sağ alt köşesinden pati izi taşar.
2. **Çizim.** Kelimenin çizimi. Çalarken kalkar.
3. **Kelime.** Öğretilen kelime, Atkinson ile.
4. **Dönme işareti.** Kartın arkası olduğunu gösterir.
5. **Dinle butonu.** İki yüzde de aynı yerdedir. Kartı çevirmez.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dokunma** | Kartın her yeri çevirir. Yeniden dokununca ön yüze döner. |
| **Boy** | En az 400 px yüksektir. Alçak ekranda ekranın yarısına iner ve çizimi küçülür, alttaki butona yer kalır. |
| **Pati izi** | Yazının altında kalan boşluktadır, yazıya ve butona değmez. Yazı uzayınca küçülür, yer kalmayınca çizilmez. |
| **Dar kap** | Kart kabını doldurur ve onunla daralır. Geniş yerde 400 px’te durur. |
| **Dil** | Arka yüz Türkçeyse `backLang="tr"` verilir; ekran okuyucu onu Türkçe okur. |
| **Deste** | "Again" ve "I know it" butonları kartın dışındadır; sırayı uygulama yönetir. |
| **Uzun metin** | Yazı alt satıra iner ve kart uzar. Uzun cümlede iki yüz birlikte büyür. |
| **Boş hâl** | Çizim verilmezse kelime ön yüzün ortasında durur. Ses verilmezse buton çizilmez. |
| **Hata hâli** | Ses gelmezse butonun altında ne olduğu yazar. Kart yine döner. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Dokununca** | Kart kendi çevresinde döner. Azaltılmış harekette dönmez, yüzü değişir. | `motion.flip` `motion.fade` |
| **Dönerken** | Dinle butonu çekilir, kart yerine oturunca geri gelir. Yeni dokunuş dönüşü beklemez. | `motion.fade` |
| **Kelime çalarken** | Çizim kalkar, ses bitince yerine basar. | `motion.lift` `motion.press-in` |

{% tabs %}

{% tab title="React" %}

{% code title="flash-card.css" %}
```css
/* Dönerken */
.flash-card {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Kelime çalarken */
.flash-card__picture {
  transition: transform var(--tg-motion-press-in);
}

.flash-card[data-lifted] .flash-card__picture {
  transform: scale(var(--tg-scale-lifted));
  transition: transform var(--tg-motion-lift);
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
import { animate, fade, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Dönerken
<Animated.View style={animate([fade, t.motion.fade])} />

// Kelime çalarken
<Animated.View
  style={[
    { transform: [{ scale: lifted ? t.scale.lifted : 1 }] },
    transition(lifted ? t.motion.lift : t.motion.pressIn, 'transform'),
  ]}
/>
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

- Önde tek kelime ya da kısa bir öbek yazar.
- Arka yüz en çok 8 kelimelik bir cümledir.
- Arka yüzde kelimenin kendisi tekrar edilmez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *It keeps you dry in the rain.* | *An umbrella is a folding canopy supported by ribs.* |
| Çocuk | *You open a door with it.* | *A key is a key.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Front side. umbrella, button, Turn the card
>
> Back side. It keeps you dry in the rain, button
>
> Listen: umbrella, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Karta, sonra dinle butonuna gelir. |
| <kbd>Enter ya da Boşluk</kbd> | Kartı çevirir. Odak kartta kalır. |

- Görünmeyen yüz ekran okuyucuya söylenmez.
- Kart dönünce yeni yüzdeki yazı duyurulur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="FlashCardExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, FlashCard, Heading, Stack, type WordName } from '@tofygo/react';

const cards: readonly { word: WordName; back: string }[] = [
  { word: 'umbrella', back: 'It keeps you dry in the rain.' },
  { word: 'key', back: 'You open a door with it.' },
  { word: 'hat', back: 'You wear it on your head.' },
];

export default function Example() {
  const [deck, setDeck] = useState(cards);
  const [card, ...rest] = deck;

  if (!card) return <Button onPress={() => setDeck(cards)}>Start again</Button>;
  return (
    <Stack gap="md">
      <Heading level={2}>Flashcards</Heading>
      {/* `key`: yeni kart ön yüzüyle gelir. */}
      <FlashCard key={card.word} text={card.word} word={card.word} back={card.back} />
      <Stack direction="horizontal" gap="sm" wrap>
        <Button variant="secondary" onPress={() => setDeck([...rest, card])}>
          Again
        </Button>
        <Button onPress={() => setDeck(rest)}>I know it</Button>
      </Stack>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="FlashCardExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, FlashCard, Heading, Stack, type WordName } from '@tofygo/react-native';

const cards: readonly { word: WordName; back: string }[] = [
  { word: 'umbrella', back: 'It keeps you dry in the rain.' },
  { word: 'key', back: 'You open a door with it.' },
  { word: 'hat', back: 'You wear it on your head.' },
];

export default function Example() {
  const [deck, setDeck] = useState(cards);
  const [card, ...rest] = deck;

  if (!card) return <Button onPress={() => setDeck(cards)}>Start again</Button>;
  return (
    <Stack gap="md">
      <Heading level={2}>Flashcards</Heading>
      {/* `key`: yeni kart ön yüzüyle gelir. */}
      <FlashCard key={card.word} text={card.word} word={card.word} back={card.back} />
      <Stack direction="horizontal" gap="sm" wrap>
        <Button variant="secondary" onPress={() => setDeck([...rest, card])}>
          Again
        </Button>
        <Button onPress={() => setDeck(rest)}>I know it</Button>
      </Stack>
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
| `text` (zorunlu) | `string` |  | Ön yüzdeki kelime. |
| `back` (zorunlu) | `string` |  | Arka yüz: anlam ya da örnek cümle. |
| `word` | `'letter' \| 'apple' \| 'backpack' \| 'ball' \| 'bench' \| 'bicycle' \| 'boots' \| 'bottle' \| 'bread' \| 'bus' \| 'camera' \| 'cheese' \| 'clock' \| 'flower' \| 'hat' \| 'ice-cream' \| 'key' \| 'lamp' \| 'map' \| 'orange' \| 'suitcase' \| 'tea' \| 'ticket' \| 'umbrella'` |  | Markanın hazır çizimi: `apple`. `source` verilirse o görünür. |
| `source` | `ImageSource` |  | Kendi görseliniz. |
| `backLang` | `'en' \| 'tr'` | `'en'` | Arka yüz Türkçeyse `tr`. |
| `audio` | `AudioSource` |  | Kelimenin sesi. Verilirse kartta dinle butonu çıkar. |
| `flipped` | `boolean` |  | Arka yüz mü görünüyor? Verilirse siz yönetirsiniz. |
| `defaultFlipped` | `boolean` | `false` | İlk görünen arka yüz olsun mu? |
| `onFlip` | `(flipped: boolean) => void` |  | Kart dönünce çalışır: arka yüzde `true`, ön yüzde `false`. |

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

<summary>FlashCard okur: 15 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `audio-button.size.md` | 56 px | `size.control.lg` |
| `flash-card.back.emblem` | açık `#d7cbf7`, koyu `#241640` | `tone.calm.emblem` |
| `flash-card.back.fill` | açık `#e3ddfc`, koyu `#2f1d52` | `tone.calm.surface` |
| `flash-card.back-type` | Atkinson Hyperlegible Next 700, 28/1.2 | `type.number` |
| `flash-card.front.emblem` | açık `#ffe292`, koyu `#241640` | `tone.notice.emblem` |
| `flash-card.front.fill` | açık `#ffecb3`, koyu `#2f1d52` | `tone.notice.surface` |
| `flash-card.gap` | 16 px | `space.sm` |
| `flash-card.height` | 400 px | `ref.size.400` |
| `flash-card.max-width` | 400 px | `ref.size.400` |
| `flash-card.padding` | 32 px | `space.lg` |
| `flash-card.radius` | 24 px | `radius.card` |
| `flash-card.tallest.card` | 0.5 |  |
| `flash-card.tallest.picture` | 0.25 |  |
| `word-face.art.lg` | 200 px | `ref.size.200` |
| `word-face.message` | 56 px | `ref.size.56` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.fade` `motion.flip` `space.xs` `space.sm` `text.default`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>WordCard</strong></td><td>Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında.</td><td><a href="word-card.md">word-card.md</a></td><td></td></tr><tr><td><strong>MemoryTile</strong></td><td>Hafıza oyununun taşı: kapalı durur, dokununca döner, eşini bulunca yeşil kalır.</td><td><a href="memory-tile.md">memory-tile.md</a></td><td></td></tr><tr><td><strong>GameCard</strong></td><td>Oyun seçme kartı: tek renkli büyük yüzey, köşeden taşan pati izi ve oyunun adı.</td><td><a href="game-card.md">game-card.md</a></td><td></td></tr></tbody></table>
