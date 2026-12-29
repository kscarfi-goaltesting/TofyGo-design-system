---
description: "Oyun seçme kartı: tek renkli büyük yüzey, damga biçiminde ikon ve oyunun adı."
icon: gamepad
tone: success
keywords:
  - "GameCard"
  - "oyun kartı oyun seçimi"
  - "game menu choose play tile"
  - "Oyun"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# GameCard

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Oyun](grup-oyun.md) | React ve React Native | Çocuk | [Storybook'ta 7 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/game-card--belge) |

## Ne zaman kullanılır

- Çocuk bugün oynayacağı oyunu seçerken.
- Günün görevinde oyunlar sıralanırken.
- Yakında açılacak oyun önceden gösterilecekse.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=game-card--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=game-card--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Tek bir ana iş varsa: [Button](button.md)
- Uzun bir ders listesi gösterilecekse: [ListItem](list-item.md)
- Kart bir kelimeyi gösterecekse: [WordCard](word-card.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/game-card/when-not-locked-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/game-card/when-not-locked-yap.png" alt="Doğru: Sırası gelmemiş oyunda ne zaman açılacağı yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Sırası gelmemiş oyunda ne zaman açılacağı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/game-card/when-not-locked-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/game-card/when-not-locked-yapma.png" alt="Yanlış: Kartta yalnızca kapalı olduğu yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kartta yalnızca kapalı olduğu yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk "kapalı" sözünü bir ceza gibi okur. Gün yazınca beklemenin sonu görünür.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/game-card/color-is-decor-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/game-card/color-is-decor-yap.png" alt="Doğru: Yan yana kartların rengi sırayla değişiyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Yan yana kartların rengi sırayla değişiyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/game-card/color-is-decor-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/game-card/color-is-decor-yapma.png" alt="Yanlış: Biten oyunlar yeşil, kalanlar sarı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Biten oyunlar yeşil, kalanlar sarı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Rengi durum sanan çocuk sarı kartta yanlış bir şey arar. Durumu işaret ve kelime söyler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/game-card/short-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/game-card/short-yap.png" alt="Doğru: Açıklama ne yapılacağını kısaca söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Açıklama ne yapılacağını kısaca söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/game-card/short-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/game-card/short-yapma.png" alt="Yanlış: Açıklama oyunun bütün kurallarını anlatıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Açıklama oyunun bütün kurallarını anlatıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kart seçmek içindir. Kural oyunun içinde, gerektiği anda gösterilir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/game-card/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/game-card/parcalar.png" alt="GameCard bileşeninin numaralı parçaları: 1 Yüzey, 2 İkon ya da çizim, 3 Ad, 4 Açıklama, 5 İşaret"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Yüzey.** Dört renk sırayla döner. Renk yalnızca süstür.
2. **İkon ya da çizim.** Oyunun ikonu damga biçiminde bir yerde durur. Kelime çizimi verilirse yalnız çizim görünür.
3. **Ad.** Baloo ile yazılan oyun adı.
4. **Açıklama.** En çok sekiz kelime.
5. **İşaret.** Bugün oynandıysa sağ üst köşede "Done" yazar.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | En geniş | Köşe | İç boşluk | Yazı | İkonun yeri | Çizim | Varsayılan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **md** | 192 px | 320 px | 24 px | 20 px | 22 px kalın Baloo | 56 px | 80 px | Çocuk |
| **lg** | 200 px | 680 px | 24 px | 24 px | 28 px kalın Baloo | 96 px | 96 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boylar** | `md` ikon üstte, yazı altta durur; ızgara içindir. `lg` satırı kaplar, yazı solda, çizim sağdadır. |
| **İkonun yeri** | Markanın damga biçimindedir, kartın renginin bir ton yanındadır. Kart basılınca bu tona gelir. |
| **Dokunulmayan kart** | `onPress` ve `href` verilmezse kart sakin zeminde durur, basılmaz ama okunur. |
| **Koyu tema** | Açık oyunun kartı ışıklı kalır, sırası gelmemiş oyunun kartı geceye karışır. Hangi oyunun oynandığı ilk bakışta görünür. |
| **Biten oyun** | İşaret alır ve yeniden oynanabilir. Kart darsa ya da yazı büyükse işaretin yalnızca ikonu kalır. |
| **Uzun ad** | Ad alt satıra iner, kart uzar. |
| **Bağlantı** | Web’de `href` verilince kart bağlantı olur. Çocuk ekranında uygulama dışına çıkan adres açılmaz. |
| **Dar kap** | Kabını doldurur, yazısı alt satıra iner. Geniş kartta çizimin yanına sığmayan ad altına geçer. |
| **Boş hâl** | Açıklama ve çizim istenirse gelir. Verilmezse yalnızca oyunun adı durur. |
| **Hata hâli** | Yoktur: açılamayan oyunun nedenini oyunun kendi ekranı söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | Kart 2 px iner ve bir ton değişir. Üstündeki çizim bir an geride kalıp yerine oturur. | `motion.press-in` `motion.press-out` `motion.place` |

{% tabs %}

{% tab title="React" %}

{% code title="game-card.css" %}
```css
/* Basınca */
.game-card {
  transition: transform var(--tg-motion-press-out);
}

.game-card:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.game-card:active .game-card__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

.game-card__item {
  transform: translateY(var(--y));
  transition: transform var(--tg-motion-place);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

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

<Animated.View
  style={[
    { transform: [{ translateY: y }] },
    transition(t.motion.place, 'transform'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Ad oyunun özel adıdır, her kelimesi büyük harfle başlar.
- Açıklama fiille başlar.
- Zaman açıkça yazılır: "Opens on Friday."

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Opens on Friday.* | *Locked* |
| Çocuk | *Turn a card. Say the word.* | *The best vocabulary game ever!* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Flashcards Turn a card, button
>
> Flashcards (Done), button
>
> Spell Sprint Opens on Friday.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Dokunulan karta gelir. Sırası gelmemiş kart atlanır. |
| <kbd>Enter ya da Boşluk</kbd> | Oyunu açar. Bağlantıda yalnızca Enter. |

- Kartın tamamı tek hedeftir.
- Dört rengin üstünde de yazı okunur kalır; kontrast her modda ölçülür.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="GameCardExample.tsx" %}
```tsx
import { useState } from 'react';
import { FlashcardsIcon, HiddenObjectsIcon, MemoryGameIcon, SpellSprintIcon } from '@tofygo/icons';
import { GameCard, Grid, Heading, Stack } from '@tofygo/react';

const games = [
  { id: 'flashcards', title: 'Flashcards', description: 'Turn a card.', icon: FlashcardsIcon },
  { id: 'memory', title: 'Memory Game', description: 'Find two cards.', icon: MemoryGameIcon },
  { id: 'hidden', title: 'Hidden Objects', description: 'Look for hidden things.', icon: HiddenObjectsIcon },
  { id: 'spell', title: 'Spell Sprint', description: 'Opens on Friday.', icon: SpellSprintIcon, later: true },
];

export default function Example() {
  const [played, setPlayed] = useState<readonly string[]>([]);

  return (
    <Stack gap="md">
      <Heading level={2}>Games</Heading>
      <Grid itemWidth="xs" maxColumns={4} gap="sm">
        {games.map(({ id, title, description, icon, later }, index) => (
          <GameCard
            key={id}
            title={title}
            description={description}
            icon={icon}
            color={((index % 4) + 1) as 1 | 2 | 3 | 4}
            done={played.includes(id)}
            onPress={later ? undefined : () => setPlayed([...played, id])}
          />
        ))}
      </Grid>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="GameCardExample.tsx" %}
```tsx
import { useState } from 'react';
import { FlashcardsIcon, HiddenObjectsIcon, MemoryGameIcon, SpellSprintIcon } from '@tofygo/icons';
import { GameCard, Grid, Heading, Stack } from '@tofygo/react-native';

const games = [
  { id: 'flashcards', title: 'Flashcards', description: 'Turn a card.', icon: FlashcardsIcon },
  { id: 'memory', title: 'Memory Game', description: 'Find two cards.', icon: MemoryGameIcon },
  { id: 'hidden', title: 'Hidden Objects', description: 'Look for hidden things.', icon: HiddenObjectsIcon },
  { id: 'spell', title: 'Spell Sprint', description: 'Opens on Friday.', icon: SpellSprintIcon, later: true },
];

export default function Example() {
  const [played, setPlayed] = useState<readonly string[]>([]);

  return (
    <Stack gap="md">
      <Heading level={2}>Games</Heading>
      <Grid itemWidth="xs" maxColumns={4} gap="sm">
        {games.map(({ id, title, description, icon, later }, index) => (
          <GameCard
            key={id}
            title={title}
            description={description}
            icon={icon}
            color={((index % 4) + 1) as 1 | 2 | 3 | 4}
            done={played.includes(id)}
            onPress={later ? undefined : () => setPlayed([...played, id])}
          />
        ))}
      </Grid>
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
| `title` (zorunlu) | `string` |  | Oyunun adı: "Flashcards". |
| `description` | `string` |  | Kısa açıklama, en fazla sekiz kelime. |
| `icon` | `IconData` |  | Oyunun ikonu: `MemoryGameIcon`. |
| `word` | `'letter' \| 'apple' \| 'backpack' \| 'ball' \| 'bench' \| 'bicycle' \| 'boots' \| 'bottle' \| 'bread' \| 'bus' \| 'camera' \| 'cheese' \| 'clock' \| 'flower' \| 'hat' \| 'ice-cream' \| 'key' \| 'lamp' \| 'map' \| 'orange' \| 'suitcase' \| 'tea' \| 'ticket' \| 'umbrella'` |  | İkonun yerine duran kelime çizimi. |
| `color` | `1 \| 2 \| 3 \| 4` | `1` | Sırayla dönen dört süs rengi. |
| `done` | `boolean` |  | Bugün oynandı. Yanında onay işareti ve "Done" yazar. |
| `onPress` | `() => void` |  | Karta basılınca çalışır. |
| `href` | `string` |  | Yalnızca web: kart bağlantı olur. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

<summary>GameCard okur: 28 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `game-card.art.md` | 80 px | `ref.size.80` |
| `game-card.art.lg` | 96 px | `ref.size.96` |
| `game-card.description.md` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `game-card.description.lg` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |
| `game-card.emblem.1` | açık `#ffe292`, koyu `#241640` | `tone.notice.emblem` |
| `game-card.emblem.2` | açık `#b0e4bb`, koyu `#241640` | `tone.success.emblem` |
| `game-card.emblem.3` | açık `#ffc2b7`, koyu `#241640` | `tone.play.emblem` |
| `game-card.emblem.4` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `game-card.emblem.waiting` | açık `#efe8fb`, koyu `#3a2462` | `fill.primary.subtlest` |
| `game-card.fill.1` | açık `#ffecb3`, koyu `#3a2462` | `game.1` |
| `game-card.fill.2` | açık `#c8f0d0`, koyu `#3a2462` | `game.2` |
| `game-card.fill.3` | açık `#ffd4cc`, koyu `#3a2462` | `game.3` |
| `game-card.fill.4` | açık `#e3ddfc`, koyu `#3a2462` | `game.4` |
| `game-card.fill.waiting` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `game-card.gap` | 16 px | `space.sm` |
| `game-card.height.md` | 192 px | `ref.size.192` |
| `game-card.height.lg` | 200 px | `ref.size.200` |
| `game-card.max-width.md` | 320 px | `ref.size.320` |
| `game-card.max-width.lg` | 680 px | `size.content.default` |
| `game-card.padding.md` | 20 px | `inner.xl` |
| `game-card.padding.lg` | 24 px | `space.md` |
| `game-card.radius` | 24 px | `radius.card` |
| `game-card.text-gap` | 4 px | `inner.xs` |
| `game-card.tile.md` | 56 px | `ref.size.56` |
| `game-card.tile.lg` | 96 px | `ref.size.96` |
| `game-card.title.md` | Baloo 2 700, 22/1.2 | `type.card.narrow` |
| `game-card.title.lg` | Baloo 2 700, 28/1.1 | `type.title.narrow` |
| `word-face.lift` | 8 px | `ref.size.8` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.place` `opacity.waiting` `text.default`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>WordCard</strong></td><td>Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında.</td><td><a href="word-card.md">word-card.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr><tr><td><strong>MemoryTile</strong></td><td>Hafıza oyununun taşı: kapalı durur, dokununca döner, eşini bulunca yeşil kalır.</td><td><a href="memory-tile.md">memory-tile.md</a></td><td></td></tr></tbody></table>
