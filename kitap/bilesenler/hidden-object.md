---
description: "Gizli nesne oyunu: çocuk adını okuduğu nesneyi şehrin sahnesinde bulur."
icon: gamepad
tone: success
keywords:
  - "HiddenObject"
  - "gizli nesne bulma"
  - "find object scene search game"
  - "Oyun"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# HiddenObject

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Oyun](grup-oyun.md) | React ve React Native | Çocuk | [Storybook'ta 4 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/hidden-object--belge) |

## Ne zaman kullanılır

- Çocuk kelimeyi bir sahnenin içinde ararken.
- Yeni bir şehre girince ilk kelimeler tanıtılırken.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=hidden-object--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=hidden-object--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Tek bir görsel hakkında soru sorulacaksa: [AnswerGroup](answer-group.md)
- Kelime çizimiyle eşleştirilecekse: [MatchPair](match-pair.md)
- Sahne yalnızca gösterilecekse: [Image](image.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hidden-object/clear-things-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hidden-object/clear-things-yap.png" alt="Doğru: Nesneler sahnede kolayca seçiliyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Nesneler sahnede kolayca seçiliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hidden-object/clear-things-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hidden-object/clear-things-yapma.png" alt="Yanlış: Pencere gibi sahnede defalarca geçen bir şey aranıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Pencere gibi sahnede defalarca geçen bir şey aranıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sahnede on pencere varken yalnızca birini saymak, doğru bakan çocuğa yanlış der.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hidden-object/few-objects-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hidden-object/few-objects-yap.png" alt="Doğru: Bir sahnede üç dört nesne var."></picture></figure>

{% hint style="success" %}
**Doğru.** Bir sahnede üç dört nesne var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hidden-object/few-objects-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hidden-object/few-objects-yapma.png" alt="Yanlış: Bir sahnede dokuz nesne var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Bir sahnede dokuz nesne var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Dar ekranda çok nesnenin dokunma alanları üst üste biner, liste de sahneyi ekrandan iter.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hidden-object/one-word-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hidden-object/one-word-yap.png" alt="Doğru: Listede tek kelime yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Listede tek kelime yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hidden-object/one-word-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hidden-object/one-word-yapma.png" alt="Yanlış: Listede nesnenin yeri de yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Listede nesnenin yeri de yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yerini söyleyen satır okumayı değil yön bulmayı ölçer. Yer, ipucuyla sahnede gösterilir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hidden-object/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hidden-object/parcalar.png" alt="HiddenObject bileşeninin numaralı parçaları: 1 Sahne, 2 Cümle, 3 Kalan, 4 Nesne listesi"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Sahne.** Her yerine dokunulur. İmleç nesnenin yerini ele vermez.
2. **Cümle.** Aranan nesneyi, ipucunu ya da bulunanı söyler.
3. **Kalan.** Bulunacak nesne sayısı.
4. **Nesne listesi.** Kelimeler. Klavye ve ekran okuyucu oyunu buradan oynar.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Sıra** | Beklenmez. Çocuk önce hangisini bulursa o sayılır. |
| **Hata hâli** | Boş yere dokununca parmağın değdiği yerde bir pati izi belirip silinir. Dördüncü dokunuşta nesnenin yeri gösterilir. |
| **Liste** | İlk dokunuş nesneyi seçer, ikincisi yerini gösterir, üçüncüsü bulundu sayar. |
| **Dokunma alanı** | Küçük nesne 48 px’e tamamlanır. Üst üste binenlerden küçüğü öndedir. |
| **Kendi görselin** | `source` ile verilir. Oranı 16:9 olmalıdır, yoksa nesnelerin yeri kayar. |
| **Yer ölçüsü** | `x`, `y`, `width` ve `height` sahnenin sol üstünden 0 ile 1 arası verilir. |
| **Dar kap** | Sahne kabını doldurur ve oranını korur, nesneler onunla küçülür. Cümle ve liste sahnenin altındadır, yatay telefonda yanına geçer. |
| **Uzun metin** | Nesnenin adı listede alt satıra iner. Sahnenin üstüne yazı konmaz. |
| **Boş hâl** | Hepsi bulununca liste kalkmaz, “You found them all.” yazar. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Bulununca** | Halka nesnenin üstüne basar, işaret köşesine oturur. Tofy resmin alt kenarında şaşırır ve gider. Aranan nesnenin önünde durmaz: iki köşe de doluysa gelmez. | `motion.place` `motion.check` `delay.answer` |
| **Boş yere dokununca** | Pati izi basılır ve silinir. Titreme ve ses yoktur. | `motion.icon` |
| **İpucunda** | Halka nesnenin çevresinde bir kez basar ve orada kalır. | `motion.place` |

{% tabs %}

{% tab title="React" %}

{% code title="hidden-object.css" %}
```css
/* Bulununca */
.hidden-object__item {
  animation: tg-settle var(--tg-motion-place) backwards;
  animation-delay: var(--tg-delay-answer);
}

.hidden-object__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
  animation-delay: var(--tg-delay-answer);
}

/* Boş yere dokununca */
.hidden-object__drop {
  animation: tg-settle var(--tg-motion-icon) backwards;
}

/* İpucunda */
.hidden-object__mark {
  animation: tg-settle var(--tg-motion-place) backwards;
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

// Bulununca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place, { delay: t.delay.answer }])} />

<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check, { delay: t.delay.answer }])} />

// Boş yere dokununca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.icon])} />

// İpucunda
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Nesnenin adı küçük harfle ve tekil yazılır.
- Alt metin sahneyi anlatır, aranan nesneleri saymaz.
- Boş dokunuş sayısı çocuğa yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Look here for the teapot.* | *Wrong place! 3 tries left.* |
| Çocuk | *You found the boat.* | *Amazing!!! You are a genius!* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> A ferry by the sea. A tea stand, image
>
> Find the teapot.
>
> teapot, button, current
>
> Look here for the teapot, button
>
> You found the teapot.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Listede sıradaki nesneye geçer. Sahneye girmez. |
| <kbd>Enter ya da Boşluk</kbd> | Nesneyi seçer, yerini gösterir ve bulur. |

- Sahne fare ve parmak içindir; aynı işin tamamı listeden yapılır.
- Nesnenin adı İngilizce, çevresindeki cümle arayüzün dilinde okunur. Native’de ad tek dil taşır.
- Halka koyu ve renkli iki çizgidir, her zeminde görünür.
- Tofy süstür, ekran okuyucu onu atlar.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="HiddenObjectExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, HiddenObject, Stack } from '@tofygo/react';

// Yer ve boy sahnenin sol üst köşesinden, 0 ile 1 arası.
const objects = [
  { id: 'teapot', text: 'teapot', x: 0.045, y: 0.68, width: 0.065, height: 0.14 },
  { id: 'sun', text: 'sun', x: 0.585, y: 0.075, width: 0.112, height: 0.185 },
  { id: 'boat', text: 'boat', x: 0.31, y: 0.32, width: 0.47, height: 0.38 },
];

export default function Example() {
  const [done, setDone] = useState(false);

  return (
    <Stack gap="md">
      <Heading level={2}>Hidden Objects</Heading>
      <HiddenObject label="Find the objects" scene="istanbul" alt="A ferry by the sea." objects={objects} onDone={() => setDone(true)} />
      {done && <Button onPress={() => {}}>Continue</Button>}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="HiddenObjectExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, HiddenObject, Stack } from '@tofygo/react-native';

// Yer ve boy sahnenin sol üst köşesinden, 0 ile 1 arası.
const objects = [
  { id: 'teapot', text: 'teapot', x: 0.045, y: 0.68, width: 0.065, height: 0.14 },
  { id: 'sun', text: 'sun', x: 0.585, y: 0.075, width: 0.112, height: 0.185 },
  { id: 'boat', text: 'boat', x: 0.31, y: 0.32, width: 0.47, height: 0.38 },
];

export default function Example() {
  const [done, setDone] = useState(false);

  return (
    <Stack gap="md">
      <Heading level={2}>Hidden Objects</Heading>
      <HiddenObject label="Find the objects" scene="istanbul" alt="A ferry by the sea." objects={objects} onDone={() => setDone(true)} />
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
| `label` (zorunlu) | `string` |  | Oyunun adı: "Find the objects". |
| `alt` (zorunlu) | `string` |  | Sahneyi anlatan cümle. |
| `objects` (zorunlu) | `readonly HiddenObjectTarget[]` |  | Aranan nesneler ve yerleri. |
| `scene` | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo' \| 'night-train' \| 'world-map'` |  | Nesnelerin saklandığı hazır çizim: `istanbul`, `night-train`. |
| `source` | `ImageSource` |  | Sahne yerine kendi görseliniz. |
| `onFound` | `(id: string) => void` |  | Bir nesne bulununca kimliğiyle çalışır. |
| `onDone` | `() => void` |  | Hepsi bulununca çalışır. |

### HiddenObjectTarget

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `text` (zorunlu) | `string` |  | İngilizce adı: "umbrella". |
| `x` (zorunlu) | `number` |  | Nesnenin sahnedeki yeri ve boyu, 0 ile 1 arası. |
| `y` (zorunlu) | `number` |  | Üstten uzaklık, 0 ile 1 arası. |
| `width` (zorunlu) | `number` |  | Genişliği, sahneye oranla. |
| `height` (zorunlu) | `number` |  | Yüksekliği, sahneye oranla. |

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

<summary>HiddenObject okur: 37 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `hidden-object.aside` | 240 px | `ref.size.240` |
| `hidden-object.gap` | 16 px | `space.sm` |
| `hidden-object.item.border.default` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `hidden-object.item.border.found` | açık `#2f6b3b`, koyu `#57b269` | `border.correct` |
| `hidden-object.item.border.hint` | açık `#765e04`, koyu `#ffd966` | `border.not-yet` |
| `hidden-object.item.border.target` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `hidden-object.item.fill.default` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `hidden-object.item.fill.found` | `#c8f0d0` | `fill.correct.subtle` |
| `hidden-object.item.fill.hint` | `#ffecb3` | `fill.not-yet.subtle` |
| `hidden-object.item.fill.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `hidden-object.item.fill.target` | açık `#efe8fb`, koyu `#4a3175` | `surface.selected` |
| `hidden-object.item.gap` | 8 px | `space.xs` |
| `hidden-object.item.height` | 48 px | `size.control.md` |
| `hidden-object.item.icon-gap` | 4 px | `inner.xs` |
| `hidden-object.item.padding-x` | 16 px | `inner.lg` |
| `hidden-object.item.radius` | 16 px | `radius.control.md` |
| `hidden-object.item.type` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `hidden-object.mark.fill` | `#57b269` | `fill.correct.default` |
| `hidden-object.mark.icon` | `#3a2462` | `text.on-correct` |
| `hidden-object.mark.offset` | 8 px | `ref.size.8` |
| `hidden-object.mark.size` | 28 px | `ref.size.28` |
| `hidden-object.max-width` | 680 px | `size.content.default` |
| `hidden-object.prompt` | çocuk Atkinson Hyperlegible Next 700, 20/1.3, yetişkin Atkinson Hyperlegible Next 700, 18/1.3 | `type.question` |
| `hidden-object.radius` | 24 px | `radius.card` |
| `hidden-object.remaining` | Atkinson Hyperlegible Next 700, 15/1.4 | `type.helper-strong` |
| `hidden-object.ring.found` | `#57b269` | `fill.correct.default` |
| `hidden-object.ring.gap` | 4 px | `ref.size.4` |
| `hidden-object.ring.hint` | `#ffd966` | `fill.accent.default` |
| `hidden-object.ring.line` | 4 px | `ref.size.4` |
| `hidden-object.ring.outline` | `#241640` | `surface.media` |
| `hidden-object.ring.radius` | 16 px | `radius.control.md` |
| `hidden-object.tallest` | 0.6 |  |
| `hidden-object.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `hidden-object.trace.emblem` | 24 px | `ref.size.24` |
| `hidden-object.trace.fill` | `#241640` | `surface.media` |
| `hidden-object.trace.ink` | `#ffffff` | `text.on-media` |
| `hidden-object.trace.size` | 40 px | `ref.size.40` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.answer` `line-width.control` `line-width.selected` `motion.check` `motion.fade` `motion.icon` `motion.place` `radius.full` `scale.lifted` `scale.mark` `size.touch`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td></td></tr><tr><td><strong>MatchPair</strong></td><td>Eşleme oyunu: çocuk soldaki çizime, sonra sağdaki kelimeye dokunur.</td><td><a href="match-pair.md">match-pair.md</a></td><td></td></tr><tr><td><strong>GameCard</strong></td><td>Oyun seçme kartı: tek renkli büyük yüzey, damga biçiminde ikon ve oyunun adı.</td><td><a href="game-card.md">game-card.md</a></td><td></td></tr><tr><td><strong>Image</strong></td><td>Yerini baştan ayıran, gelmezse yerine ne olduğunu yazan görsel.</td><td><a href="image.md">image.md</a></td><td></td></tr></tbody></table>
