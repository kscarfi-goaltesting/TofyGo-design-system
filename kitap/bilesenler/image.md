---
description: "Yerini baştan ayıran, gelmezse yerine ne olduğunu yazan görsel."
icon: align-left
tone: record
keywords:
  - "Image"
  - "görsel resim fotoğraf"
  - "photo picture img thumbnail"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Image

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/image--belge) |

## Ne zaman kullanılır

- Kartta, listede ya da pasaportta bir çizim ya da fotoğraf göstermek için.
- Görselin gelişi sayfayı kaydırmasın istendiğinde.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=image--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=image--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Görsel sorunun kendisiyse: [LearningImage](learning-image.md)
- Yan yana dört adım anlatılacaksa: [ProcessFrames](process-frames.md)
- Tofy gösterilecekse: [CharacterStage](character-stage.md)
- Küçük bir işaretse: [Icon](icon.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/image/alt-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/image/alt-yap.png" alt="Doğru: Alt metin görünen şeyi söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Alt metin görünen şeyi söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/image/alt-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/image/alt-yapma.png" alt="Yanlış: Alt metin dosyanın adı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Alt metin dosyanın adı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Görsel gelmezse ekranda bu yazı durur. Görmeyen çocuk da yalnızca bunu duyar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/image/whole-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/image/whole-yap.png" alt="Doğru: Saydam çizim bütün olarak sığıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Saydam çizim bütün olarak sığıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/image/whole-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/image/whole-yapma.png" alt="Yanlış: Şemsiyenin tepesi kesilmiş."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Şemsiyenin tepesi kesilmiş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kelime çiziminde kesilen parça nesneyi tanınmaz yapar. `fit="contain"` hepsini gösterir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/image/no-text-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/image/no-text-yap.png" alt="Doğru: Yazı görselin altında."></picture></figure>

{% hint style="success" %}
**Doğru.** Yazı görselin altında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/image/no-text-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/image/no-text-yapma.png" alt="Yanlış: Yazı görselin üstünde."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yazı görselin üstünde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Görselin üstündeki yazı her resimde okunmaz. Büyütülmez ve ekran okuyucuya ulaşmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/image/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/image/parcalar.png" alt="Image bileşeninin numaralı parçaları: 1 Çerçeve"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Çerçeve.** Oranı baştan bellidir. Beklerken düz bir yüzey, görsel gelince yalnızca görsel.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boş hâl** | Görsel beklenirken yeri ayrılmıştır, durduğu zeminin tonundadır. Gelince hiçbir şey kaymaz. |
| **Hata hâli** | Görsel gelmezse çerçevede alt metin görünür. Uzunsa çerçeve uzar, yazı kesilmez. |
| **Süs görseli** | `alt=""` verilir. Okunmaz, gelmezse yerine bir şey yazılmaz. |
| **Yükleme** | Ekrana yaklaşınca yüklenir. İlk ekranda görünen görsele `priority` verilir. |
| **Dar kap** | Kabını doldurur ve oranını korur. Daralınca yüksekliği de birlikte küçülür. |
| **Yazının yanında** | `width` verilen görsel satırda 128, 160, 240 ya da 320 px durur, kalan yer yazınındır. Yer darsa küçülür. |
| **Uzun metin** | Yalnızca alt metin yazıdır. Ekran okuyucu tamamını söyler, görsel gelmezse çerçeve ona göre uzar. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Yüklenince** | Zemin silinir, görsel belirir. Yeri değişmez. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="image.css" %}
```css
/* Yüklenince */
.image {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Yüklenince
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Alt metin görünen şeyi söyler, "A picture of" diye başlamaz.
- Bir sorunun cevabını ele vermez.
- Süs görselinde boş bırakılır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *A cat on a bench* | *Image of a cat, cat.png* |
| Yetişkin | *Istanbul by the sea* | *Photo* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Two children in a greenhouse, image

- Alt metin zorunludur. Boş bırakmak bir karardır: "bu görsel süs" demektir.
- Görsel gelmese de adı aynı kalır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ImageExample.tsx" %}
```tsx
import { Card, Heading, Image, Stack, Text } from '@tofygo/react';

/** Görselin adresi uygulamanızdan gelir. */
const picture = 'https://cdn.example.com/greenhouse.webp';

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Image source={picture} alt="Two children in a greenhouse" />
        <Heading level={3}>In the greenhouse</Heading>
        <Text>Read a short story about plants.</Text>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ImageExample.tsx" %}
```tsx
import { Card, Heading, Image, Stack, Text } from '@tofygo/react-native';

/** Görselin adresi uygulamanızdan gelir. */
const picture = 'https://cdn.example.com/greenhouse.webp';

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Image source={picture} alt="Two children in a greenhouse" />
        <Heading level={3}>In the greenhouse</Heading>
        <Text>Read a short story about plants.</Text>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `source` (zorunlu) | `ImageSource` |  | Görselin yeri: web’de adres, native’de adres ya da `require`. |
| `alt` (zorunlu) | `string` |  | Görselde ne olduğu, bir cümle. Süs görselinde boş dizgi verilir. |
| `ratio` | `'1:1' \| '5:4' \| '4:3' \| '3:2' \| '16:10' \| '16:9' \| '2:1' \| '21:9' \| '4:5' \| '3:4' \| '2:3' \| '9:16'` | `'4:3'` | Genişlik ve yükseklik oranı. Yükleme sürerken de bu yer ayrılır. |
| `width` | `'xs' \| 'sm' \| 'md' \| 'lg'` |  | Yazının yanında duran görselin eni: 128, 160, 240 ya da 320 px. Yer darsa küçülür. Verilmezse kabını doldurur. |
| `fit` | `'cover' \| 'contain'` | `'cover'` | `cover` kırpar, `contain` tamamını gösterir. |
| `corner` | `'none' \| 'inner' \| 'card'` | `'inner'` | Kartın içinde `inner`, kart gibi tek başına `card`, ekranın kenarına dayanınca `none`. |
| `fallback` | `ReactNode` |  | Yüklenemezse görünen parça. Verilmezse açık lila zeminde alt metin yazar. |
| `priority` | `boolean` |  | Ekranın ilk görünen görseliyse `true`: tarayıcı onu beklemeden ister. |
| `onLoad` | `() => void` |  | Görsel gelince çalışır. |
| `onError` | `() => void` |  | Görsel gelmezse çalışır. |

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

<summary>Image okur: 11 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `image.fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `image.gap` | 8 px | `space.xs` |
| `image.icon-from` | 120 px | `ref.size.120` |
| `image.padding` | 16 px | `space.sm` |
| `image.radius.card` | 24 px | `radius.card` |
| `image.radius.inner` | 16 px | `radius.inner` |
| `image.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-neutral` |
| `image.width.xs` | 128 px | `ref.size.128` |
| `image.width.sm` | 160 px | `ref.size.160` |
| `image.width.md` | 240 px | `ref.size.240` |
| `image.width.lg` | 320 px | `ref.size.320` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.fade` `size.icon.sm`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>LearningImage</strong></td><td>Sorunun ya da metnin büyük görseli ve altındaki tek cümle.</td><td><a href="learning-image.md">learning-image.md</a></td><td></td></tr><tr><td><strong>AspectRatio</strong></td><td>İçindekini belli bir en boy oranında tutan boş çerçeve.</td><td><a href="aspect-ratio.md">aspect-ratio.md</a></td><td></td></tr><tr><td><strong>Icon</strong></td><td>Bir işi, bir nesneyi ya da bir durumu tek bakışta anlatan küçük çizim.</td><td><a href="icon.md">icon.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr></tbody></table>
