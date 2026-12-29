---
description: "Bir işin adımlarını kare kare gösterir, istenirse çocuk kareleri sıraya koyar."
icon: circle-question
tone: brand
keywords:
  - "ProcessFrames"
  - "sıralı kareler resimli adımlar"
  - "sequence order steps story sort"
  - "Soru"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ProcessFrames

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Soru](grup-soru.md) | React ve React Native | Çocuk | [Storybook'ta 7 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/process-frames--belge) |

## Ne zaman kullanılır

- Bir şeyin nasıl olduğu okunurken: göl nasıl oluştu, bitki nasıl büyüdü.
- Çocuktan olayları sıraya koyması istenirken.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=process-frames--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=process-frames--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Tek görsel yetiyorsa: [LearningImage](learning-image.md)
- Çocuğun kendi ilerlemesi gösterilecekse: [Stepper](stepper.md)
- İki şey eşleştirilecekse: [MatchPair](match-pair.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/process-frames/no-number-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/process-frames/no-number-yap.png" alt="Doğru: Karıştırılmış karelerde numara yok."></picture></figure>

{% hint style="success" %}
**Doğru.** Karıştırılmış karelerde numara yok.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/process-frames/no-number-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/process-frames/no-number-yapma.png" alt="Yanlış: Karelerin üstünde adım numarası var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Karelerin üstünde adım numarası var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Numara cevaptır. Sıralama sorusunda bileşen onu kendisi gizler, cümleye de yazılmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/process-frames/buttons-stay-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/process-frames/buttons-stay-yap.png" alt="Doğru: Her karede taşıma butonu var."></picture></figure>

{% hint style="success" %}
**Doğru.** Her karede taşıma butonu var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/process-frames/buttons-stay-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/process-frames/buttons-stay-yapma.png" alt="Yanlış: Yalnızca sürükleme anlatılıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yalnızca sürükleme anlatılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Klavye, ekran okuyucu ya da küçük eller sürükleyemeyebilir. Buton herkese çalışır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/process-frames/same-shape-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/process-frames/same-shape-yap.png" alt="Doğru: Cümleler benzer uzunlukta."></picture></figure>

{% hint style="success" %}
**Doğru.** Cümleler benzer uzunlukta.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/process-frames/same-shape-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/process-frames/same-shape-yapma.png" alt="Yanlış: Bir kare uzun, öbürü tek kelime."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Bir kare uzun, öbürü tek kelime.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Uzun cümle o kareyi önemli gösterir. Kareler eşit durunca göz yalnızca sırayı izler.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/process-frames/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/process-frames/parcalar.png" alt="ProcessFrames bileşeninin numaralı parçaları: 1 Kare, 2 Görsel ve cümle, 3 Taşıma butonları"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Kare.** Bir adım. Beyaz kart, 24 px köşe.
2. **Görsel ve cümle.** Kartın tutulan yeri. Sürükleme buradan başlar.
3. **Taşıma butonları.** Kareyi bir yer öne ya da sona alır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Genişlik | Köşe | İç boşluk | Çizim | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **md** | 680 px | 24 px | 8 px | 96 px | Çocuk |
| **lg** | 960 px | 24 px | 8 px | 120 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **İki kullanım** | `answer` verilmezse süreç okunur ve numaralar görünür. Verilirse kareler taşınır, numara görünmez. |
| **Denetleme** | `checked` her `true` olduğunda sıra bir kez denetlenir. Kare taşınınca uygulama onu `false` yapar. |
| **Yerini bulan kare** | Yeşil olur, sağ üst köşesine işaret basılır ve kilitlenir. Öbür kareler onun üstünden atlayarak yer değiştirir. |
| **Dar kap** | Okunan süreç ikişer durur, `lg` boyda alt alta iner. Sıralama hep alt altadır, butonlar yukarı ve aşağı bakar. |
| **Büyük yazı** | Sütunlar yazıyla birlikte genişler, kareler alt alta iner. Kelime bölünmez. |
| **Geniş kap** | 600 px üstünde kareler soldan sağa dizilir. Dörtten çok kare iki sıraya bölünür. |
| **Sürükleme** | Web'de görselden tutulur. Native'de kart kısa bir an basılı tutulunca kalkar, ekran kaydırması bozulmaz. |
| **Uzun metin** | Karenin altındaki yazı alt satıra iner. Aynı sıradaki kareler birlikte uzar. |
| **Boş hâl** | Yoktur: en az iki kare verilir. Çizimi olmayan karede yalnızca yazı durur. |
| **Hata hâli** | Yanlış sıra kırmızı olmaz, yumuşak bir ses duyulur. Yerini bulan kareler kalır, öbürleri yeniden taşınır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Kare butonla taşınınca** | Hafifçe büyür, ötekilerin üstünden kayar, varınca basıp oturur. Yer verenler altından geçer. | `motion.lift` `motion.slide` `motion.land` |
| **Kare tutulunca** | Kart aynı boyda kalkar ve parmağı izler. Boşalan yer kesik çizgiyle bekler. | `motion.lift` |
| **Sıra tamamlanınca** | Kareler soldan sağa birer kez basar, süreç oynamış gibi olur. | `motion.place` `delay.segment` |

{% tabs %}

{% tab title="React" %}

{% code title="process-frames.css" %}
```css
/* Kare tutulunca */
.process-frames__picture {
  transition: transform var(--tg-motion-press-in);
}

.process-frames[data-lifted] .process-frames__picture {
  transform: scale(var(--tg-scale-lifted));
  transition: transform var(--tg-motion-lift);
}
```
{% endcode %}

{% code title="Uzun yol" %}
```css
.way {
  display: flex;
  gap: var(--tg-space-xs);
  padding-inline-end: var(--step);
  --step: calc(var(--tg-size-touch) + var(--tg-space-xs));
}

.way__tile {
  display: grid;
  place-items: center;
  inline-size: var(--tg-size-touch);
  block-size: var(--tg-size-control-lg);
  border: var(--tg-line-width-control) solid var(--tg-border-control);
  border-radius: var(--tg-radius-control-md);
  background-color: var(--tg-surface-raised);
  color: var(--tg-text-default);
  font: var(--tg-type-label);
}

/* 64 px'ten uzağa giden parça ötekilerin üstünden geçer: kalkar, kayar, varınca oturur. */
.way__tile[data-far] {
  position: relative;
  z-index: var(--tg-layer-raised);
  animation:
    way-slide var(--tg-motion-slide) backwards,
    way-lift var(--tg-motion-slide),
    way-land var(--tg-motion-land) var(--tg-delay-land);
}

@keyframes way-slide {
  from {
    transform: translateX(calc(var(--step) * 4));
  }
}

/* Büyüme, sayfanın basılınca küçülme payının tersidir. */
@keyframes way-lift {
  50%,
  100% {
    scale: calc(1 / var(--tg-scale-page));
  }
}

@keyframes way-land {
  from {
    scale: calc(1 / var(--tg-scale-page));
  }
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
import { transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Kare tutulunca
<Animated.View
  style={[
    { transform: [{ scale: lifted ? t.scale.lifted : 1 }] },
    transition(lifted ? t.motion.lift : t.motion.pressIn, 'transform'),
  ]}
/>
```
{% endcode %}

{% code title="Uzun yol" %}
```tsx
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Text, animate, travel, useTokens, type Keyframes } from '@tofygo/react-native';

export default function LongWay() {
  const t = useTokens();
  const { slide, land } = t.motion;
  const step = t.size.touch + t.space.xs;
  const all = slide.duration + land.duration;
  const at = (time: number) => `${(100 * time) / (all || 1)}%`;

  // 64 px'ten uzağa giden parça ötekilerin üstünden geçer: kalkar, kayar, varınca oturur.
  const way = travel({ away: [{ translateX: 4 * step }], home: [{ translateX: 0 }] });
  const down = { transform: [{ scale: 1 }] };
  const up = { transform: [{ scale: 1 / t.scale.page }] };
  const lift = { '0%': down, [at(slide.duration / 2)]: up, [at(slide.duration)]: up, '100%': down } as Keyframes;
  const tile = { width: t.size.touch, height: t.size.control.lg, alignItems: 'center', justifyContent: 'center' } as const;
  const face = { borderWidth: t.lineWidth.control, borderColor: t.border.control, borderRadius: t.radius.control.md, backgroundColor: t.surface.raised };

  return (
    <View style={{ flexDirection: 'row', gap: t.space.xs, paddingEnd: step }}>
      {['b', 'o', 'a', 't'].map((letter, index) => {
        const isFar = index === 0;
        return (
          // Yol ile ölçek ayrı görünümde oynar: ikisi de `transform`dur.
          <Animated.View key={letter} style={isFar && [{ zIndex: t.layer.raised }, animate([way, slide])]}>
            <Animated.View style={[tile, face, isFar && animate([lift, { ...slide, duration: all }])]}>
              <Text>{letter}</Text>
            </Animated.View>
          </Animated.View>
        );
      })}
    </View>
  );
}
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

- Kare başına bir cümle, en fazla sekiz kelime.
- Sıralama sorusunda "first" ve "then" gibi kelimeler sırayı ele verebilir, bilerek kullanılır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *The rock stopped the water.* | *Step 3: Lava dam formation* |
| Çocuk | *Put the pictures in order.* | *Drag and drop the items below* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Step 1. A river runs past a tall mountain, image
>
> Move earlier: The rock stopped the water, button
>
> Place 2 of 4: The rock stopped the water.
>
> 2 of 4 in place. Not yet.
>
> Yes! All in place.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Taşıma butonları arasında gezer. |
| <kbd>Enter ya da Boşluk</kbd> | Kareyi bir yer taşır. Odak aynı butonda kalır. |
| <kbd>Esc</kbd> | Süren sürüklemeden vazgeçer, kare eski yerine döner. |

- Karenin yeri ekranda yazmaz, yalnızca okuyucuya söylenir.
- Taşınan karenin yeni yeri duyurulur.
- Denetimin sonucu tek cümleyle duyurulur: kaç kare yerinde, sıra tamam mı.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ProcessFramesExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, ProcessFrames, QuestionHeader, Stack } from '@tofygo/react';

const frames = [
  { id: 'bus', word: 'bus', alt: 'A big car for many people', caption: 'We get on the bus.' },
  { id: 'ticket', word: 'ticket', alt: 'A small paper', caption: 'First we buy a ticket.' },
  { id: 'bench', word: 'bench', alt: 'A long seat outside', caption: 'We sit and wait.' },
] as const;

export default function Example() {
  const [checked, setChecked] = useState(false);
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader>What happens first?</QuestionHeader>
      {/* Çocuk bir kareyi taşıyınca denetim kapanır; "Check" yeniden denetler. */}
      <ProcessFrames label="Going by bus" frames={frames} answer={['ticket', 'bench', 'bus']} checked={checked} onOrder={() => setChecked(false)} />
      <Button onPress={() => setChecked(true)}>Check</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ProcessFramesExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, ProcessFrames, QuestionHeader, Stack } from '@tofygo/react-native';

const frames = [
  { id: 'bus', word: 'bus', alt: 'A big car for many people', caption: 'We get on the bus.' },
  { id: 'ticket', word: 'ticket', alt: 'A small paper', caption: 'First we buy a ticket.' },
  { id: 'bench', word: 'bench', alt: 'A long seat outside', caption: 'We sit and wait.' },
] as const;

export default function Example() {
  const [checked, setChecked] = useState(false);
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader>What happens first?</QuestionHeader>
      {/* Çocuk bir kareyi taşıyınca denetim kapanır; "Check" yeniden denetler. */}
      <ProcessFrames label="Going by bus" frames={frames} answer={['ticket', 'bench', 'bus']} checked={checked} onOrder={() => setChecked(false)} />
      <Button onPress={() => setChecked(true)}>Check</Button>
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
| `label` (zorunlu) | `string` |  | Neyin adımları: "How a plant grows". |
| `frames` (zorunlu) | `readonly ProcessFrame[]` |  | Kareler. Sıralama sorusunda karışık verilir. |
| `answer` | `readonly string[]` |  | Doğru sıra. Verilirse kareler taşınır ve numara gösterilmez. Taşımanın butonu da vardır. |
| `onOrder` | `(order: readonly string[]) => void` |  | Kare taşınınca yeni sırayla çalışır. |
| `checked` | `boolean` |  | `true` olunca sıra denetlenir. Yerinde olanlar yeşil olur, öbürleri taşınabilir kalır. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

### ProcessFrame

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `source` | `ImageSource` |  | Kendi görseliniz. |
| `word` | `'letter' \| 'apple' \| 'backpack' \| 'ball' \| 'bench' \| 'bicycle' \| 'boots' \| 'bottle' \| 'bread' \| 'bus' \| 'camera' \| 'cheese' \| 'clock' \| 'flower' \| 'hat' \| 'ice-cream' \| 'key' \| 'lamp' \| 'map' \| 'orange' \| 'suitcase' \| 'tea' \| 'ticket' \| 'umbrella'` |  | Markanın hazır çizimi: `apple`. `source` verilirse o görünür. |
| `scene` | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo' \| 'night-train' \| 'world-map'` |  | Markanın şehir sahnesi. |
| `alt` (zorunlu) | `string` |  | Kareyi anlatan cümle. |
| `caption` | `string` |  | Karenin altındaki cümle. |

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

<summary>ProcessFrames okur: 21 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `process-frames.badge-room` | 16 px | `ref.size.16` |
| `process-frames.caption` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |
| `process-frames.fill` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `process-frames.gap` | 16 px | `space.sm` |
| `process-frames.inner-gap` | 12 px | `inner.md` |
| `process-frames.least` | 128 px | `ref.size.128` |
| `process-frames.number` | Atkinson Hyperlegible Next 700, 28/1.2 | `type.number` |
| `process-frames.number-color` | açık `#8350da`, koyu `#b596e9` | `icon.primary` |
| `process-frames.padding` | 8 px | `inner.sm` |
| `process-frames.picture.md` | 96 px | `ref.size.96` |
| `process-frames.picture.lg` | 120 px | `ref.size.120` |
| `process-frames.radius` | 24 px | `radius.card` |
| `process-frames.slot` | açık `#8066b4`, koyu `#9c86cc` | `border.placeholder` |
| `process-frames.width.md` | 680 px | `size.content.default` |
| `process-frames.width.lg` | 960 px | `ref.size.960` |
| `word-face.border.correct` | açık `#2f6b3b`, koyu `#57b269` | `border.correct` |
| `word-face.border.not-yet` | açık `#765e04`, koyu `#ffd966` | `border.not-yet` |
| `word-face.border.selected` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `word-face.fill.correct` | `#c8f0d0` | `fill.correct.subtle` |
| `word-face.fill.not-yet` | `#ffecb3` | `fill.not-yet.subtle` |
| `word-face.fill.selected` | açık `#efe8fb`, koyu `#4a3175` | `surface.selected` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.segment` `layer.raised` `line-width.control` `line-width.selected` `motion.land` `motion.lift` `motion.place` `motion.slide` `scale.page` `size.content.narrow` `size.control.md` `space.xs` `text.default`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>LearningImage</strong></td><td>Sorunun ya da metnin büyük görseli ve altındaki tek cümle.</td><td><a href="learning-image.md">learning-image.md</a></td><td></td></tr><tr><td><strong>QuestionHeader</strong></td><td>Soru cümlesi ve onu okuyan dinle butonu.</td><td><a href="question-header.md">question-header.md</a></td><td></td></tr><tr><td><strong>MatchPair</strong></td><td>Eşleme oyunu: çocuk soldaki çizime, sonra sağdaki kelimeye dokunur.</td><td><a href="match-pair.md">match-pair.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="feedback-bar.md">feedback-bar.md</a></td><td></td></tr></tbody></table>
