---
description: "Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında."
icon: gamepad
tone: success
keywords:
  - "WordCard"
  - "kelime kartı"
  - "vocabulary word picture card"
  - "Oyun"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# WordCard

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Oyun](grup-oyun.md) | React ve React Native | Çocuk | [Storybook'ta 14 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/word-card--belge) |

## Ne zaman kullanılır

- Yeni bir kelime tanıtılırken.
- Çocuk çizimler arasından bir kelime seçecekse.
- Ders sonunda öğrenilen kelimeler gösterilirken.
- Söylenemeyen kelime hecelerine ayrılacaksa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=word-card--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=word-card--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Kart dönüp arkasında anlamını gösterecekse: [FlashCard](flash-card.md)
- Bir sorunun şıklarıysa: [AnswerGroup](answer-group.md)
- Oyunda kapalı duracaksa: [MemoryTile](memory-tile.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/word-card/same-art-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/word-card/same-art-yap.png" alt="Doğru: Kelime her yerde aynı çizimle duruyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Kelime her yerde aynı çizimle duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/word-card/same-art-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/word-card/same-art-yapma.png" alt="Yanlış: Aynı kelimenin iki ayrı görseli var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Aynı kelimenin iki ayrı görseli var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk kelimeyi çizimiyle hatırlar. Çizim değişince tanıdığı kelimeyi yeni bir kelime sanır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/word-card/one-word-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/word-card/one-word-yap.png" alt="Doğru: Kartta tek kelime var."></picture></figure>

{% hint style="success" %}
**Doğru.** Kartta tek kelime var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/word-card/one-word-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/word-card/one-word-yapma.png" alt="Yanlış: Kartta kelimeyle birlikte açıklaması da yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kartta kelimeyle birlikte açıklaması da yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Göz önce çizime, sonra kelimeye gider. Araya cümle girince hangisinin öğretildiği karışır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/word-card/word-below-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/word-card/word-below-yap.png" alt="Doğru: Kelime çizimin altında yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Kelime çizimin altında yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/word-card/word-below-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/word-card/word-below-yapma.png" alt="Yanlış: Yazı kutusuz duruyor, çizim ayrı bir yerde."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yazı kutusuz duruyor, çizim ayrı bir yerde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çizim ve kelime tek kart olunca birlikte okunur ve birlikte dokunulur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/word-card/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/word-card/parcalar.png" alt="WordCard bileşeninin numaralı parçaları: 1 Kart, 2 Çizim, 3 Kelime, 4 Dinle butonu"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Kart.** Sade beyaz zemin. Çizim lila bir lekenin üstünde durur, krem parçaları beyazda silinmez. Kenar yalnızca dokunulan kartta vardır.
2. **Çizim.** TofyGo’nun kelime çizimi ya da uygulamanın görseli.
3. **Kelime.** Atkinson ile yazılır. Çizimin üstüne binmez.
4. **Dinle butonu.** `audio` verilince çıkar. Kartı seçmez, yalnızca kelimeyi çalar.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | En geniş | Köşe | İç boşluk | Varsayılan |
| --- | --- | --- | --- | --- |
| **md** | 240 px | 24 px | 20 px | Çocuk |
| **lg** | 400 px | 24 px | 32 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Kart kabını doldurur, çizim onunla küçülür. Geniş kapta `md` 240, `lg` 400 px’te durur. |
| **Uzun kelime** | Kelime alt satıra iner, kesilmez. Aynı sıradaki kartların çizimleri hizalı kalır. |
| **Parçalarına ayrılınca** | `parts` verilince kelime yerinde ayrılır, kaldırılınca birleşir. Kartın boyu ve çizimin yeri değişmez; parçalar sığmazsa harf küçülür. |
| **Duyulan parça** | `spokenPart` hangi parçanın duyulduğunu söyler, o parça sarıdır. Sesin yerinden `useSpokenPart` hesaplar: süre verilmezse kayıt harf sayısına bölünür. |
| **Boş hâl** | Çizim yoksa kelime kartın ortasında durur. |
| **Sonuç** | Seçili, doğru ve "henüz değil" işareti sağ üst köşeye basılır. Kartın boyu değişmez. Kart darsa ya da yazı büyükse yalnızca ikonu kalır. |
| **Hata hâli** | Ses gelmezse butonun altında “No sound right now. Try again.” yazar. Çocuk yeniden dokunur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | Kart 2 px iner ve bir ton koyulaşır, bırakınca döner. | `motion.press-in` `motion.press-out` |
| **Kelime çalarken** | Çizim hafifçe kalkar, ses bitince yerine basar. | `motion.lift` `motion.press-in` |
| **Kelime parçalanınca** | Harfler bütün kelimenin yerinden ayrılır, zeminleri belirir. Birleşince aynı yere döner. | `motion.place` `motion.fade` |
| **Parça duyulunca** | Vurgu rengi o parçaya geçer. Hiçbir şey yerinden oynamaz. | `motion.state` |
| **Durum değişince** | Zemin rengi gelir, işaret eğik basılıp düz oturur. | `motion.state` `motion.check` |

{% tabs %}

{% tab title="React" %}

{% code title="word-card.css" %}
```css
/* Basınca */
.word-card {
  transition: transform var(--tg-motion-press-out);
}

.word-card:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.word-card:active .word-card__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

/* Kelime çalarken */
.word-card__picture {
  transition: transform var(--tg-motion-press-in);
}

.word-card[data-lifted] .word-card__picture {
  transform: scale(var(--tg-scale-lifted));
  transition: transform var(--tg-motion-lift);
}

/* Kelime parçalanınca */
.word-card__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Parça duyulunca */
.word-card__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.word-card[data-selected] .word-card__fill {
  opacity: 1;
}

/* Durum değişince */
.word-card__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.word-card[data-selected] .word-card__fill {
  opacity: 1;
}

.word-card__mark {
  transition: transform var(--tg-motion-check);

  @starting-style {
    transform: rotate(calc(var(--tg-tilt-mark) * -1)) scale(var(--tg-scale-mark));
  }
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, settleFrom, transition, useTokens, type Keyframes } from '@tofygo/react-native';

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

// Kelime çalarken
<Animated.View
  style={[
    { transform: [{ scale: lifted ? t.scale.lifted : 1 }] },
    transition(lifted ? t.motion.lift : t.motion.pressIn, 'transform'),
  ]}
/>

// Kelime parçalanınca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

// Parça duyulunca
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

// Durum değişince
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

// İşaret eğik ve küçük gelir, düz oturur.
const press: Keyframes = {
  from: { transform: [{ rotate: `${-t.tilt.mark}deg` }, { scale: t.scale.mark }] },
  to: { transform: [{ rotate: '0deg' }, { scale: 1 }] },
};

<Animated.View style={animate([press, t.motion.check])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Kelime küçük harfle yazılır; özel adlar büyük harfle başlar.
- Başına "a" ya da "the" konmaz.
- Sonunda nokta yoktur.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *umbrella* | *An umbrella.* |
| Çocuk | *ice cream* | *ICE CREAM* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> umbrella, button
>
> umbrella Picked, button
>
> Listen: umbrella, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Dokunulan karta, sonra dinle butonuna gelir. |
| <kbd>Enter ya da Boşluk</kbd> | Kartı seçer ya da kelimeyi çalar. |

- Çizim ayrıca okunmaz: kelime zaten altında yazar.
- Parçalarına ayrılan kelimeyi okuyucu hep bütün okur.
- Basılan kartta kelimeyi yalnızca buton söyler, kartın içi ikinci kez okunmaz.
- Durum renkten başka işaret ve kelimeyle de söylenir.
- Native’de çalıcıyı uygulama verir: `AppProvider` içindeki `createAudio`.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="WordCardExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Grid, Heading, Stack, WordCard, type WordName } from '@tofygo/react';

const words: readonly WordName[] = ['key', 'bread', 'camera', 'boots'];

export default function Example() {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <Stack gap="md">
      <Heading level={2}>Pack for the trip</Heading>
      <Grid itemWidth="xs" maxColumns={4} gap="sm">
        {words.map((word) => (
          <WordCard key={word} text={word} word={word} status={picked === word ? 'selected' : 'idle'} onPress={() => setPicked(word)} />
        ))}
      </Grid>
      <Button disabled={picked === null}>Continue</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="WordCardExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Grid, Heading, Stack, WordCard, type WordName } from '@tofygo/react-native';

const words: readonly WordName[] = ['key', 'bread', 'camera', 'boots'];

export default function Example() {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <Stack gap="md">
      <Heading level={2}>Pack for the trip</Heading>
      <Grid itemWidth="xs" maxColumns={4} gap="sm">
        {words.map((word) => (
          <WordCard key={word} text={word} word={word} status={picked === word ? 'selected' : 'idle'} onPress={() => setPicked(word)} />
        ))}
      </Grid>
      <Button disabled={picked === null}>Continue</Button>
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
| `text` (zorunlu) | `string` |  | İngilizce kelime. |
| `word` | `'letter' \| 'apple' \| 'backpack' \| 'ball' \| 'bench' \| 'bicycle' \| 'boots' \| 'bottle' \| 'bread' \| 'bus' \| 'camera' \| 'cheese' \| 'clock' \| 'flower' \| 'hat' \| 'ice-cream' \| 'key' \| 'lamp' \| 'map' \| 'orange' \| 'suitcase' \| 'tea' \| 'ticket' \| 'umbrella'` |  | Markanın hazır çizimi: `apple`. `source` verilirse o görünür. |
| `source` | `ImageSource` |  | Uygulamanın görseli. |
| `onPress` | `() => void` |  | Verilirse kartın tamamı dokunulur. |
| `status` | `'idle' \| 'selected' \| 'correct' \| 'not-yet'` | `'idle'` | Kartın durumu: seçili, doğru ya da henüz değil. |
| `audio` | `AudioSource` |  | Kelimenin sesi. Verilirse kartta dinle butonu çıkar. |
| `parts` | `readonly string[]` |  | Kelimenin parçaları: `['um', 'brel', 'la']`. Verilince kelime yerinde parçalarına ayrılır, kaldırılınca birleşir; kartın boyu değişmez. Ekran okuyucu kelimeyi hep bütün okur. |
| `spokenPart` | `number \| null` |  | Şu an duyulan parçanın sırası, sıfırdan sayılır. O parça vurgu renginde durur. Sesin yerinden `useSpokenPart` hesaplar. |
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

<summary>WordCard okur: 15 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `word-card.gap` | 16 px | `space.sm` |
| `word-card.max-width.md` | 240 px | `ref.size.240` |
| `word-card.max-width.lg` | 400 px | `ref.size.400` |
| `word-card.padding.md` | 20 px | `inner.xl` |
| `word-card.padding.lg` | 32 px | `space.lg` |
| `word-card.radius` | 24 px | `radius.card` |
| `word-face.border.correct` | açık `#2f6b3b`, koyu `#57b269` | `border.correct` |
| `word-face.border.default` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `word-face.border.not-yet` | açık `#765e04`, koyu `#ffd966` | `border.not-yet` |
| `word-face.border.selected` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `word-face.fill.correct` | `#c8f0d0` | `fill.correct.subtle` |
| `word-face.fill.default` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `word-face.fill.not-yet` | `#ffecb3` | `fill.not-yet.subtle` |
| `word-face.fill.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `word-face.fill.selected` | açık `#efe8fb`, koyu `#4a3175` | `surface.selected` |

</details>

Doğrudan okuduğu anlamsal değerler: `border.focus` `line-width.control` `line-width.selected`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Telefonda sesi bağlamak</strong></td><td>React Native’de çalıcıyı uygulama verir. Hazır kodu burada.</td><td><a href="../baslangic/ses-ve-video.md">../baslangic/ses-ve-video.md</a></td><td></td></tr><tr><td><strong>FlashCard</strong></td><td>Dokununca dönen büyük kelime kartı: önünde çizim ve kelime, arkasında anlamı ya da örnek cümlesi.</td><td><a href="flash-card.md">flash-card.md</a></td><td></td></tr><tr><td><strong>MemoryTile</strong></td><td>Hafıza oyununun taşı: kapalı durur, dokununca döner, eşini bulunca yeşil kalır.</td><td><a href="memory-tile.md">memory-tile.md</a></td><td></td></tr><tr><td><strong>MatchPair</strong></td><td>Eşleme oyunu: çocuk soldaki çizime, sonra sağdaki kelimeye dokunur.</td><td><a href="match-pair.md">match-pair.md</a></td><td></td></tr><tr><td><strong>SpeakButton</strong></td><td>Çocuğun konuşmasını dinleyen büyük mikrofon butonu.</td><td><a href="speak-button.md">speak-button.md</a></td><td></td></tr><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="answer-group.md">answer-group.md</a></td><td></td></tr></tbody></table>
