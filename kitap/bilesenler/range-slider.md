---
description: "Bir aralığın iki ucunu aynı şeritte seçtiren yetişkin alanı."
icon: pen-to-square
tone: calm
keywords:
  - "RangeSlider"
  - "aralık kaydırıcı en az en çok"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# RangeSlider

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=range-slider--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=range-slider--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/range-slider--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bir liste iki sınır arasında süzülecekse: 9 ile 12 yaş.
- İki uç birlikte anlamlıysa ve sınırlar belliyse.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Tek bir değer seçilecekse: [Slider](slider.md)
- Kesin sayılar yazılacaksa: [NumberInput](number-input.md)
- İki tarih arası seçilecekse: [DatePicker](date-picker.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/range-slider/both-ends-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/range-slider/both-ends-yap.png" alt="Yap: İki uç da seçiliyor."></picture></figure>

{% hint style="success" %}
**Yap.** İki uç da seçiliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/range-slider/both-ends-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/range-slider/both-ends-yapma.png" alt="Yapma: Baştaki topuz hep en solda duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Baştaki topuz hep en solda duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Baştaki uç hiç değişmiyorsa tek topuz yeter. Fazla topuz fazla karar demektir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/range-slider/result-nearby-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/range-slider/result-nearby-yap.png" alt="Yap: Süzülen liste şeridin altında."></picture></figure>

{% hint style="success" %}
**Yap.** Süzülen liste şeridin altında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/range-slider/result-nearby-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/range-slider/result-nearby-yapma.png" alt="Yapma: Şerit tek başına, sonuç başka ekranda."></picture></figure>

{% hint style="danger" %}
**Yapma.** Şerit tek başına, sonuç başka ekranda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Aralığın doğru olduğu sonuca bakınca anlaşılır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/range-slider/short-values-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/range-slider/short-values-yap.png" alt="Yap: Değerler kısa: &quot;10 min&quot;."></picture></figure>

{% hint style="success" %}
**Yap.** Değerler kısa: "10 min".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/range-slider/short-values-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/range-slider/short-values-yapma.png" alt="Yapma: Değerler uzun: &quot;10 minutes in the app&quot;."></picture></figure>

{% hint style="danger" %}
**Yapma.** Değerler uzun: "10 minutes in the app".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İki değer yan yana yazar. Uzun birim satırı böler.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/range-slider/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/range-slider/parcalar.png" alt="RangeSlider bileşeninin numaralı parçaları: 1 Etiket, 2 Aralık, 3 Baştaki topuz, 4 Seçilen kısım"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Neyin aralığı olduğu.
2. **Aralık.** İki uç bir arada yazar: "9 to 12".
3. **Baştaki topuz.** Okunan adı "From".
4. **Seçilen kısım.** İki topuzun arası dolu renktedir.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Şerit | Topuz | Varsayılan |
| --- | --- | --- | --- | --- |
| **sm** | 40 px | 8 px | 24 px |  |
| **md** | 48 px | 12 px | 28 px | Yetişkin |
| **lg** | 56 px | 16 px | 32 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Topuzlar** | Birbirini geçmez, üst üste gelebilir. Uçta üst üste kalınca çekilen yöndeki gider. |
| **Basınca** | Basılan yere yakın olan topuz gelir. |
| **Sayfayı kaydırmak** | Parmak yukarı ya da aşağı giderse sayfa kayar, aralık değişmez. |
| **Bildirim** | `onChange` her adımda, `onChangeEnd` bırakınca bir kez çağrılır. Liste ikincide süzülür. |
| **Adım** | `max`, adımın tam katı olmalı. Değilse son tam adımda durulur ve geliştirme sırasında konsol söyler. |
| **Kapalıyken** | Seçilen aralık soluk da olsa şeritten ayrılır, değer okunur. Topuz iki temada da parlamaz. |
| **Dar kap** | Şerit kabını doldurur ve onunla kısalır. İki topuzun dokunma alanı küçülmez. |
| **Uzun metin** | Uzun ad alt satıra iner. Aralık tek satırda kalır. |
| **Boş hâl** | Yoktur: aralığın iki ucu her zaman vardır. Verilmezse şeridin tamamı seçilidir. |
| **Hata hâli** | Yoktur: uçlar birbirini geçemez, sınırın dışına çıkamaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Tutunca** | Tutulan topuz büyür ve öne geçer. | `motion.press-in` `scale.lifted` |
| **Bırakınca** | Topuz en yakın adıma oturur. | `motion.place` |
| **Azaltılmış harekette** | Topuz doğrudan yerine geçer. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="range-slider.css" %}
```css
/* Tutunca */
.range-slider__thumb:active {
  transform: scale(var(--tg-scale-lifted));
  transition: transform var(--tg-motion-press-in);
}

/* Bırakınca */
.range-slider__item {
  transform: translateX(var(--x));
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

// Tutunca
<Animated.View
  style={[
    { transform: [{ scale: pressed ? t.scale.lifted : 1 }] },
    transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
  ]}
/>

// Bırakınca
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.place, 'transform'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Etiket bir addır: "Yaşlar".
- Birim kısadır: "dk", "min".
- Topuzların adı işi söyler: "İlk hafta", "Son hafta".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Yaşlar: 9 ile 12 arası* | *Yaş filtresi değerleri* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Ages, group
>
> From, slider, 9
>
> To, slider, 12

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Önce baştaki, sonra sondaki topuza gelir. |
| <kbd>Ok tuşları</kbd> | Odaktaki topuzu bir adım taşır, öbürünü geçirmez. |
| <kbd>Home ve End</kbd> | Topuzu gidebileceği en uç değere taşır. |

- Native’de topuzun adı etiketle birlikte okunur: "Ages, From".
- Web’de `name` verilirse form iki değeri sırayla gönderir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="RangeSliderExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, ListItem, RangeSlider, Stack } from '@tofygo/react';

const classes = [
  { id: '3a', name: 'Class 3A', age: 8 },
  { id: '4b', name: 'Class 4B', age: 9 },
  { id: '6c', name: 'Class 6C', age: 11 },
];

export default function Example() {
  const [ages, setAges] = useState<[number, number]>([8, 10]);
  const [from, to] = ages;

  return (
    <Card>
      <Stack>
        <RangeSlider label="Ages" min={8} max={15} value={ages} onChange={setAges} />
        <Stack gap="none">
          {classes
            .filter(({ age }) => age >= from && age <= to)
            .map(({ id, name, age }) => (
              <ListItem key={id} title={name} description={`Age ${age}`} />
            ))}
        </Stack>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="RangeSliderExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, ListItem, RangeSlider, Stack } from '@tofygo/react-native';

const classes = [
  { id: '3a', name: 'Class 3A', age: 8 },
  { id: '4b', name: 'Class 4B', age: 9 },
  { id: '6c', name: 'Class 6C', age: 11 },
];

export default function Example() {
  const [ages, setAges] = useState<[number, number]>([8, 10]);
  const [from, to] = ages;

  return (
    <Card>
      <Stack>
        <RangeSlider label="Ages" min={8} max={15} value={ages} onChange={setAges} />
        <Stack gap="none">
          {classes
            .filter(({ age }) => age >= from && age <= to)
            .map(({ id, name, age }) => (
              <ListItem key={id} title={name} description={`Age ${age}`} />
            ))}
        </Stack>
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
| `label` (zorunlu) | `string` |  | Neyin aralığı: "Ages". Çizginin üstünde yazar. |
| `startLabel` | `string` |  | Baştaki topuzun adı: "From". |
| `endLabel` | `string` |  | Sondaki topuzun adı: "To". |
| `value` | `readonly [number, number]` |  | İki ucun değeri: `[10, 20]`. |
| `defaultValue` | `readonly [number, number]` |  | İki ucun ilk değeri. |
| `onChange` | `(value: [number, number]) => void` |  | Sürüklerken iki ucun değeriyle çalışır. |
| `onChangeEnd` | `(value: [number, number]) => void` |  | Parmak kalkınca bir kez çalışır. |
| `min` | `number` | `0` | Kabul edilen en küçük değer. |
| `max` | `number` | `100` | Kabul edilen en büyük değer. Adıma denk gelmezse son tam adımda durulur. |
| `step` | `number` | `1` | Bir adımda değişen miktar. |
| `formatValue` | `(value: number) => string` |  | Değeri okunur yazar: `20 min`. Ekran okuyucu da bunu söyler. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |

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

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Slider</strong></td><td>Bir aralıktan yaklaşık bir değeri kaydırarak seçtiren şerit.</td><td><a href="slider.md">slider.md</a></td><td></td></tr><tr><td><strong>NumberInput</strong></td><td>Bir sayıyı yazarak ya da iki butonla değiştirten alan.</td><td><a href="number-input.md">number-input.md</a></td><td></td></tr><tr><td><strong>DatePicker</strong></td><td>Formda bir gün: elle yazılır ya da takvimden seçilir.</td><td><a href="date-picker.md">date-picker.md</a></td><td></td></tr></tbody></table>
