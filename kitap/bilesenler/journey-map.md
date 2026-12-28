---
description: "Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak."
icon: passport
tone: finale
keywords:
  - "JourneyMap"
  - "yolculuk haritası"
  - "map path levels home cities"
  - "Yolculuk"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# JourneyMap

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yolculuk](grup-yolculuk.md) | React ve React Native | Çocuk | [Storybook'ta 5 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/journey-map--belge) |

## Ne zaman kullanılır

- Uygulamanın ana ekranında.
- Bir şehir bitip sıradakine geçilirken.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=journey-map--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=journey-map--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Toplanan damgalar gösterilecekse: [PassportPage](passport-page.md)
- Bir şehrin içindeki beceriler gösterilecekse: [SkillProgress](skill-progress.md)
- Dersin adımları gösterilecekse: [LessonProgress](lesson-progress.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/journey-map/three-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/journey-map/three-yap.png" alt="Yap: Gezilen, bulunulan ve sıradaki şehir bir arada."></picture></figure>

{% hint style="success" %}
**Yap.** Gezilen, bulunulan ve sıradaki şehir bir arada.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/journey-map/three-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/journey-map/three-yapma.png" alt="Yapma: Yalnızca bulunulan şehir görünüyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yalnızca bulunulan şehir görünüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk üç şeyi sorar: neredeydim, neredeyim, sırada ne var. Biri eksikse yol yol olmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/journey-map/no-lock-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/journey-map/no-lock-yap.png" alt="Yap: Sıradaki şehir adıyla bekler."></picture></figure>

{% hint style="success" %}
**Yap.** Sıradaki şehir adıyla bekler.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/journey-map/no-lock-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/journey-map/no-lock-yapma.png" alt="Yapma: Altında &quot;Locked&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Altında "Locked" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kilit çocuğa hayır der. Kesik çizgi oraya gideceğini söyler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/journey-map/city-only-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/journey-map/city-only-yap.png" alt="Yap: Durakta şehrin adı yazar."></picture></figure>

{% hint style="success" %}
**Yap.** Durakta şehrin adı yazar.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/journey-map/city-only-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/journey-map/city-only-yapma.png" alt="Yapma: Ülkenin adı da yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ülkenin adı da yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ülke adı, sınır ve bayrak yolculuğu siyasi bir haritaya çevirir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/journey-map/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/journey-map/parcalar.png" alt="JourneyMap bileşeninin numaralı parçaları: 1 Gezilen şehir, 2 Bulunulan şehir, 3 Sıradaki şehir, 4 Yol"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Gezilen şehir.** Damgası basılı. Damga silinmez.
2. **Bulunulan şehir.** Tofy burada durur. Ekranda tek Tofy vardır.
3. **Sıradaki şehir.** Kesik çizgiyle bekler. Adı yazar.
4. **Yol.** Yürünen izler beyaz, sıradakiler soluktur.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Dar kapta yol aşağı iner, duraklar bir sola bir sağa dizilir. |
| **Geniş kap** | 600 px ve üstünde yol sıra sıra kıvrılır. Bir sırada en çok dört şehir durur, sıra bitince yol geri döner. Yana kaymaz. |
| **Büyük yazı** | Harita adlarla birlikte uzar, son ad kesilmez. Uzun kelime bölünmez, sığana kadar küçülür. Yazı iki katıysa sıralı biçim 1200 px ister. |
| **Uzun yol** | Harita aşağı uzar. `scrollToCurrent` verilirse ekran açılınca bulunulan şehir ortaya gelir. Şehir zaten görünüyorsa sayfa oynamaz. |
| **Eski şehre dönüş** | `reached` verilirse sonraki şehirler gezilmiş kalır. Tofy damganın yanında, yolun açıklığında durur. |
| **Dokunma** | `onPressStop` verilirse gezilen ve bulunulan şehir buton olur. İleridekiler olmaz. |
| **Boş hâl** | `city` verilmeyen durak düz bir damga yeri olarak görünür. Yol en az bir durak ister. |
| **Hata hâli** | Yoktur: yarım kalan görev çocuğu geri götürmez. Yol gelemezse yerine `OfflineState` konur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **`current` değişince** | Tofy yeni şehre yürür. Her 170 ms'de bir iz beyaza döner. | `motion.trace` |
| **Varınca** | Tofy durağa geçer, sıradaki şehrin yeri bir kez belirir. | `motion.place` |
| **Geri dönerken** | Tofy yürür, izler değişmez. | `motion.trace` |
| **Ekrana dokununca** | Yürüyüş biter, Tofy varmış olur. |  |

{% tabs %}

{% tab title="React" %}

{% code title="journey-map.css" %}
```css
/* current değişince */
.journey-map__step {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.journey-map[data-passed] .journey-map__step {
  opacity: 1;
}

/* Varınca */
.journey-map__mark {
  animation: tg-settle var(--tg-motion-place) backwards;
}

/* Geri dönerken */
.journey-map__step {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.journey-map[data-passed] .journey-map__step {
  opacity: 1;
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

// current değişince
<Animated.View
  style={[
    { opacity: passed ? 1 : 0 },
    transition(t.motion.trace, 'opacity'),
  ]}
/>

// Varınca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place])} />

// Geri dönerken
<Animated.View
  style={[
    { opacity: passed ? 1 : 0 },
    transition(t.motion.trace, 'opacity'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Durağın adı yalnızca şehirdir.
- "Locked", "closed" ve "finish this first" yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Tokyo* | *Tokyo (locked)* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Your journey, list, 4 items
>
> Istanbul, visited
>
> London, you are here
>
> Tokyo, next stop
>
> You are in Tokyo.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Dokunulabilen bir sonraki durağa geçer. Sıra yolun sırasıdır. |
| <kbd>Enter ya da Boşluk</kbd> | Durağı açar. |

- İzler ve Tofy okunmaz, sıra listeden anlaşılır.
- Hareketi azaltan çocukta Tofy yürümez, yeni durakta belirir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="JourneyMapExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, JourneyMap, Stack } from '@tofygo/react';

const stops = [
  { id: 'istanbul', name: 'Istanbul', city: 'istanbul' },
  { id: 'london', name: 'London', city: 'london' },
  { id: 'tokyo', name: 'Tokyo', city: 'tokyo' },
] as const;

export default function Example() {
  const [current, setCurrent] = useState('istanbul');
  return (
    <Stack gap="lg" align="stretch">
      <Heading level={1}>My journey</Heading>
      <JourneyMap label="My journey" stops={stops} current={current} />
      <Button onPress={() => setCurrent('london')}>Go to London</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="JourneyMapExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, JourneyMap, Stack } from '@tofygo/react-native';

const stops = [
  { id: 'istanbul', name: 'Istanbul', city: 'istanbul' },
  { id: 'london', name: 'London', city: 'london' },
  { id: 'tokyo', name: 'Tokyo', city: 'tokyo' },
] as const;

export default function Example() {
  const [current, setCurrent] = useState('istanbul');
  return (
    <Stack gap="lg" align="stretch">
      <Heading level={1}>My journey</Heading>
      <JourneyMap label="My journey" stops={stops} current={current} />
      <Button onPress={() => setCurrent('london')}>Go to London</Button>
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
| `label` (zorunlu) | `string` |  | Haritanın adı: "Your journey". |
| `stops` (zorunlu) | `readonly JourneyMapStop[]` |  | Duraklar, gezilme sırasıyla. |
| `current` (zorunlu) | `string` |  | Çocuğun bulunduğu durak. Değişince karakter oraya yürür. |
| `reached` | `string` |  | Gidilen en uzak durak. Çocuk eski bir şehre dönmüşken verilir; sonraki şehirler gezilmiş kalır. |
| `onPressStop` | `(id: string) => void` |  | Gidilmiş ya da bulunulan durağa dokununca. Kilit simgesi yoktur. |
| `scrollToCurrent` | `boolean` | `false` | Harita ekrana sığmıyorsa açılınca bulunulan durağa kayar: çocuk nerede olduğunu aramaz. Harita ekranın kendisiyse verilir. Native'de kayan `SafeAreaScreen` içinde çalışır. |
| `onArrive` | `(id: string) => void` |  | Karakter durağa varınca kimliğiyle çalışır. |

### JourneyMapStop

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `name` (zorunlu) | `string` |  | Şehrin adı. Ülke adı, sınır ve bayrak yazılmaz. |
| `city` | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  | Damgası çizilen şehir. Verilmezse durak düz amblem izidir. |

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

<summary>JourneyMap okur: 12 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `character-stage.size.sm` | 96 px | `ref.size.96` |
| `journey-map.column` | 280 px | `ref.size.280` |
| `journey-map.here` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `journey-map.max-width` | 360 px | `ref.size.360` |
| `journey-map.place` | açık `#7345c4`, koyu `#633da4` | `tone.brand.emblem` |
| `journey-map.text-gap` | 8 px | `space.xs` |
| `journey-map.walked` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `stamp.border` | açık `#8066b4`, koyu `#9c86cc` | `border.placeholder` |
| `stamp.dash` | 8 px | `ref.size.8` |
| `stamp.dash-gap` | 8 px | `ref.size.8` |
| `stamp.line.md` | 2 px | `line-width.control` |
| `stamp.size.md` | 96 px | `ref.size.96` |

</details>

Doğrudan okuduğu anlamsal değerler: `border.placeholder` `fill.progress.empty` `motion.fade` `motion.place` `motion.trace` `opacity.rest` `opacity.waiting` `radius.card` `text.default` `tone.brand.emblem` `type.body-strong`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>PassportPage</strong></td><td>Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri.</td><td><a href="passport-page.md">passport-page.md</a></td><td></td></tr><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="stamp.md">stamp.md</a></td><td></td></tr><tr><td><strong>CityWindow</strong></td><td>Dev patinin dört parmağından dört şehrin göründüğü, dokununca içine girilen pencere.</td><td><a href="city-window.md">city-window.md</a></td><td></td></tr><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="skill-progress.md">skill-progress.md</a></td><td></td></tr></tbody></table>
