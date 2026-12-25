---
description: "Harf dizme oyunu: çocuk kelimeyi dinler ve tepsideki harflerden kurar."
icon: gamepad
tone: success
keywords:
  - "SpellRow"
  - "heceleme kelimeyi harf harf yazma"
  - "Oyun"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SpellRow

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Oyun](grup-oyun.md) | React ve React Native | Çocuk |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=spell-row--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=spell-row--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 6 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/spell-row--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Çocuk bildiği bir kelimenin yazılışını çalışırken.
- Dinlenen kelime yazıya dökülecekse.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Kelime çizimiyle eşleştirilecekse: [MatchPair](match-pair.md)
- Bütün bir cümle yazılacaksa: [Textarea](textarea.md)
- Yalnızca kelimenin anlamı sorulacaksa: [AnswerGroup](answer-group.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spell-row/few-extra-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spell-row/few-extra-yap.png" alt="Yap: Tepside yalnızca gereken harfler ve bir fazla harf var."></picture></figure>

{% hint style="success" %}
**Yap.** Tepside yalnızca gereken harfler ve bir fazla harf var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spell-row/few-extra-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spell-row/few-extra-yapma.png" alt="Yapma: Tepside kelimenin iki katı harf var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Tepside kelimenin iki katı harf var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çok harf arasında arama yapmak yazılışı değil sabrı ölçer.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spell-row/known-word-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spell-row/known-word-yap.png" alt="Yap: Kısa ve bilinen bir kelime."></picture></figure>

{% hint style="success" %}
**Yap.** Kısa ve bilinen bir kelime.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spell-row/known-word-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spell-row/known-word-yapma.png" alt="Yapma: Uzun bir kelime tek başına soruluyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Uzun bir kelime tek başına soruluyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Dar ekranda uzun kelime iki satıra bölünür. Çocuk kelimeyi bütün görünce daha kolay öğrenir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spell-row/let-listen-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spell-row/let-listen-yap.png" alt="Yap: Kelime yeniden dinlenebiliyor."></picture></figure>

{% hint style="success" %}
**Yap.** Kelime yeniden dinlenebiliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spell-row/let-listen-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spell-row/let-listen-yapma.png" alt="Yapma: Ses yok, yalnızca karışık harfler var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ses yok, yalnızca karışık harfler var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sesi duymayan çocuk harfleri tahmin eder. Dinleyen çocuk sesle harfi eşleştirir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spell-row/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spell-row/parcalar.png" alt="SpellRow bileşeninin numaralı parçaları: 1 Süre, 2 Dinle butonu, 3 Kelime, 4 Tepsi, 5 Cümle"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Süre.** İsteğe bağlı. İleri sayar.
2. **Dinle butonu.** Adı kelimeyi söylemez.
3. **Kelime.** Her harf için bir yer. Sıradaki yerin çerçevesi vardır.
4. **Tepsi.** Karışık harfler. Giden harfin yuvası kalır.
5. **Cümle.** Sonucu söyler. Yeri baştan ayrılmıştır.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dokunma** | Tepsideki harf ilk boş yere oturur. Yerdeki harfe dokununca tepsiye döner. |
| **Denetim** | Son harf konunca kelime kendiliğinden denetlenir. Denetle butonu yoktur. |
| **Hata hâli** | Kelime tutmazsa doğru harfler yerinde kalır. Öbürleri kısa süre sonra tepsiye döner; çocuk beklemeden de devam eder. |
| **Uzun kelime** | Sığmazsa ortasından bölünür, taşlar küçülmez. Yazı büyütülünce taşlar da büyür ve satırlar yeniden bölünür. |
| **Sunucuda çizim** | Sıra her açılışta karışır. Sayfayı sunucuda çiziyorsanız karışık sırayı veriyle birlikte gönderin. |
| **Boşluk ve tire** | Baştan yerindedir, çocuk doldurmaz. |
| **Süre** | `showTime` ile ileri sayar. Kelime bitince durur, hiçbir şeyi kısıtlamaz. |
| **Dar kap** | Yerler ve tepsi alt satıra iner. Taşlar küçülmez, dokunma alanı korunur. |
| **Boş hâl** | Başlarken bütün yerler boş çizilir. Kaç harf olduğu baştan görünür. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Harfe dokununca** | Taş yuvasından kalkıp yerine uçar. Azaltılmış harekette yerinde belirir. | `motion.place` `motion.fade` |
| **Kelime tamamlanınca** | Harfler soldan sağa sırayla basar ve yeşile döner. | `delay.letter` `motion.place` `motion.state` |
| **Henüz değilse** | Yerinde olmayan harfler tepsiye geri uçar. Titreme yoktur. | `delay.memory` `motion.place` |

{% tabs %}

{% tab title="React" %}

{% code title="spell-row.css" %}
```css
/* Harfe dokununca */
.spell-row__item {
  transform: translateY(var(--y));
  transition: transform var(--tg-motion-place);
}

.spell-row__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Kelime tamamlanınca */
.spell-row__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.spell-row[data-selected] .spell-row__fill {
  opacity: 1;
}

/* Henüz değilse */
.spell-row__item {
  transform: translateY(var(--y));
  transition: transform var(--tg-motion-place);
}
```
{% endcode %}

{% code title="Sırayla gelme" %}
```css
.segments {
  display: flex;
  gap: var(--tg-space-xs);
}

.segment {
  inline-size: var(--tg-size-icon-md);
  aspect-ratio: 3 / 4;
  border-radius: 50%;
  background-color: var(--tg-fill-progress-full);
  animation: segment-land var(--tg-motion-place) both;

  /* Her parmak bir öncekinden biraz sonra basar. */
  animation-delay: calc(var(--segment) * var(--tg-delay-segment));
}

@keyframes segment-land {
  from {
    opacity: 0;
    transform: translateY(calc(var(--tg-offset-enter) * -1)) scale(var(--tg-scale-lifted));
  }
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

// Harfe dokununca
<Animated.View
  style={[
    { transform: [{ translateY: y }] },
    transition(t.motion.place, 'transform'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />

// Kelime tamamlanınca
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

// Henüz değilse
<Animated.View
  style={[
    { transform: [{ translateY: y }] },
    transition(t.motion.place, 'transform'),
  ]}
/>
```
{% endcode %}

{% code title="Sırayla gelme" %}
```tsx
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { animate, fade, useTokens, type Keyframes } from '@tofygo/react-native';

export default function Toes() {
  const t = useTokens();
  const land: Keyframes = {
    from: { transform: [{ translateY: -t.offset.enter }, { scale: t.scale.lifted }] },
    to: { transform: [{ translateY: 0 }, { scale: 1 }] },
  };

  return (
    <View style={{ flexDirection: 'row', gap: t.space.xs }}>
      {[0, 1, 2, 3].map((segment) => {
        // Her parmak bir öncekinden biraz sonra basar.
        const delay = segment * t.delay.segment;
        return (
          <Animated.View
            key={segment}
            style={[
              { width: t.size.icon.md, aspectRatio: 3 / 4, borderRadius: t.radius.full, backgroundColor: t.fill.progress.full },
              animate([land, t.motion.place, { delay }], [fade, t.motion.fade, { delay }]),
            ]}
          />
        );
      })}
    </View>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Kelime küçük harfle verilir.
- Sonuç cümlesi en çok 8 kelimedir.
- Kaçıncı deneme olduğu çocuğa yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Not yet. The right letters stay.* | *Wrong! Try again.* |
| Çocuk | *Yes! That’s the word.* | *Perfect! You are a genius!* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Your word, group
>
> Letter 1 of 5, empty
>
> Take back b, Letter 1 of 5, button
>
> b, Letter 1 of 5
>
> Not yet. The right letters stay.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Harf tuşları</kbd> | Odak oyunun içindeyken harfi ilk boş yere koyar. |
| <kbd>Geri silme</kbd> | Son konan harfi tepsiye döndürür. |
| <kbd>Tab</kbd> | Dinle butonu, konan harfler ve tepsi arasında gezer. |
| <kbd>Enter ya da Boşluk</kbd> | Harfi koyar ya da geri alır. Odak yerinde kalır. |

- Sürükleme yoktur, her şey dokunarak yapılır.
- Dinle butonu kelimeyi adında söylemez: cevap oradan öğrenilmez.
- Süre okunur ama kendiliğinden duyurulmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SpellRowExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, dealLetters, Heading, SpellRow, Stack } from '@tofygo/react';

const words = ['key', 'bread', 'camera'];

export default function Example() {
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(false);
  const word = words[round % words.length]!;
  // Harfler her kelimede bir kez karıştırılır.
  const [letters, setLetters] = useState(() => dealLetters(word));

  const next = () => {
    setLetters(dealLetters(words[(round + 1) % words.length]!));
    setRound(round + 1);
    setDone(false);
  };

  return (
    <Stack gap="lg">
      <Heading level={2}>Spell Sprint</Heading>
      <SpellRow key={round} word={word} letters={letters} showTime onCorrect={() => setDone(true)} />
      {done && <Button onPress={next}>Next word</Button>}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SpellRowExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, dealLetters, Heading, SpellRow, Stack } from '@tofygo/react-native';

const words = ['key', 'bread', 'camera'];

export default function Example() {
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(false);
  const word = words[round % words.length]!;
  // Harfler her kelimede bir kez karıştırılır.
  const [letters, setLetters] = useState(() => dealLetters(word));

  const next = () => {
    setLetters(dealLetters(words[(round + 1) % words.length]!));
    setRound(round + 1);
    setDone(false);
  };

  return (
    <Stack gap="lg">
      <Heading level={2}>Spell Sprint</Heading>
      <SpellRow key={round} word={word} letters={letters} showTime onCorrect={() => setDone(true)} />
      {done && <Button onPress={next}>Next word</Button>}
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
| `word` (zorunlu) | `string` |  | Kurulacak kelime. |
| `letters` (zorunlu) | `readonly SpellLetter[]` |  | Tepsideki harfler: `dealLetters('cat')`. |
| `audio` | `AudioSource` |  | Kelimenin sesi. |
| `onCorrect` | `(attempts: number) => void` |  | Kelime doğru yazılınca deneme sayısıyla çalışır. |
| `onNotYet` | `(attempts: number) => void` |  | Harfler yerleşip kelime henüz tutmayınca deneme sayısıyla çalışır. |
| `showTime` | `boolean` |  | İleri sayan süre. Geri sayım yoktur. |

### SpellLetter

Tepsideki bir harf.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `letter` (zorunlu) | `string` |  |  |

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

<summary>SpellRow okur: 9 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `spell-row.gap` | 24 px | `space.md` |
| `spell-row.letter-gap` | 8 px | `space.xs` |
| `spell-row.line-gap` | 16 px | `space.sm` |
| `spell-row.max-width` | 480 px | `size.content.narrow` |
| `spell-row.message` | Atkinson Hyperlegible Next 700, 18/1.5 | `type.body-strong` |
| `spell-row.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `spell-row.time` | Atkinson Hyperlegible Next 700, 15/1.4 | `type.helper-strong` |
| `spell-row.time-gap` | 4 px | `inner.xs` |
| `spell-row.word-gap` | 24 px | `space.md` |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.fade` `motion.open`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>LetterTile</strong></td><td>Tek harflik taş: dokununca kelimedeki yerine gider, geride yuvası kalır.</td><td><a href="letter-tile.md">letter-tile.md</a></td><td></td></tr><tr><td><strong>AudioButton</strong></td><td>Bir kelimeyi ya da cümleyi çalan büyük buton.</td><td><a href="audio-button.md">audio-button.md</a></td><td></td></tr><tr><td><strong>GameCard</strong></td><td>Oyun seçme kartı: tek renkli büyük yüzey, köşeden taşan pati izi ve oyunun adı.</td><td><a href="game-card.md">game-card.md</a></td><td></td></tr><tr><td><strong>MatchPair</strong></td><td>Eşleme oyunu: çocuk soldaki çizime, sonra sağdaki kelimeye dokunur.</td><td><a href="match-pair.md">match-pair.md</a></td><td></td></tr></tbody></table>
