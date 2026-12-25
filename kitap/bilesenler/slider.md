---
description: "Bir aralıktan yaklaşık bir değeri kaydırarak seçtiren şerit."
icon: pen-to-square
tone: calm
keywords:
  - "Slider"
  - "kaydırıcı sürgü"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Slider

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=slider--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=slider--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 6 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/slider--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Kesin sayı önemli değildir, etkisi hemen duyulur ya da görülür: ses düzeyi.
- Değer az sayıda sıralı adımdan biridir: 5, 10, 15 dakika.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Kesin bir sayı gerekiyorsa: [NumberInput](number-input.md)
- İki ile beş ayrı seçenek varsa: [SegmentedControl](segmented-control.md)
- Bir aralığın iki ucu seçilecekse: [RangeSlider](range-slider.md)
- Yalnızca ilerleme gösterilecekse: [ProgressBar](progress-bar.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/slider/show-the-unit-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/slider/show-the-unit-yap.png" alt="Yap: Değer birimiyle yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Değer birimiyle yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/slider/show-the-unit-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/slider/show-the-unit-yapma.png" alt="Yapma: Yalnızca bir sayı yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yalnızca bir sayı yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** "10" dakika mı, kelime mi, belli olmaz. Birim ekran okuyucuya da söylenir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/slider/not-exact-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/slider/not-exact-yap.png" alt="Yap: Sınıf mevcudu için sayı alanı kullanılıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Sınıf mevcudu için sayı alanı kullanılıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/slider/not-exact-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/slider/not-exact-yapma.png" alt="Yapma: Doğum yılı şeritle seçiliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Doğum yılı şeritle seçiliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yüz adımlık bir şeritte tek yılı tutturmak parmakla çok zordur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/slider/direction-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/slider/direction-yap.png" alt="Yap: Sağa gidince değer artıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Sağa gidince değer artıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/slider/direction-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/slider/direction-yapma.png" alt="Yapma: Sağa gidince değer azalıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sağa gidince değer azalıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sağ her zaman daha çoktur. Ters dönen şerit her kullanışta yanıltır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/slider/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/slider/parcalar.png" alt="Slider bileşeninin numaralı parçaları: 1 Etiket, 2 Değer, 3 Topuz, 4 Adım"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Neyin ayarlandığı.
2. **Değer.** Birimiyle birlikte yazar. Parmak şeridi örtse de görünür.
3. **Topuz.** Parmağı izler, bırakınca en yakın adıma oturur.
4. **Adım.** On ya da daha az adımda her birinin yeri görünür.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Şerit | Topuz | Varsayılan |
| --- | --- | --- | --- | --- |
| **sm** | 40 px | 8 px | 24 px |  |
| **md** | 48 px | 12 px | 28 px | Her ekranda |
| **lg** | 56 px | 16 px | 32 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Basınca** | Şeridin neresine basılırsa topuz oraya gelir. Topuzdan tutunca sıçramaz. |
| **Sayfayı kaydırmak** | Parmak yukarı ya da aşağı giderse sayfa kayar, değer değişmez. |
| **Bildirim** | `onChange` her adımda, `onChangeEnd` parmak ya da tuş kalkınca bir kez çağrılır. Kayıt ikincide yapılır. |
| **Adım** | `max`, adımın tam katı olmalı. Değilse son tam adımda durulur ve geliştirme sırasında konsol söyler. |
| **Boylar** | Şeridin yüksekliği aynı boydaki butonla birdir. Dokunma alanı her boyda en az 48 px. |
| **Kapalıyken** | Seçilen kısım soluk da olsa şeritten ayrılır, değer okunur. Topuz iki temada da parlamaz. |
| **Dar kap** | Şerit kabını doldurur ve onunla kısalır. Topuz ve dokunma alanı küçülmez. |
| **Uzun metin** | Uzun ad alt satıra iner. Değer sağ altta tek satırda kalır. |
| **Boş hâl** | Yoktur: şeritte her zaman bir değer vardır. Verilmezse en küçük değerden başlar. |
| **Hata hâli** | Yoktur: şerit sınırın dışına çıkamaz, yanlış değer seçilemez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Tutunca** | Topuz büyür ve bir ton koyulaşır. | `motion.press-in` `scale.lifted` |
| **Bırakınca** | Topuz en yakın adıma oturur. | `motion.place` `motion.press-out` |
| **Şeride ya da tuşa basınca** | Topuz yeni yerine kayar. | `motion.slide` |
| **Azaltılmış harekette** | Topuz parmağı izler, bırakınca doğrudan yerine geçer. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="slider.css" %}
```css
/* Tutunca */
.slider__thumb:active {
  transform: scale(var(--tg-scale-lifted));
  transition: transform var(--tg-motion-press-in);
}

/* Bırakınca */
.slider__item {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-place);
}

/* Şeride ya da tuşa basınca */
.slider__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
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

// Şeride ya da tuşa basınca
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Etiket bir addır: "Volume".
- Değer birimiyle yazılır: "10 minutes".
- Az adımda sayı yerine kelime de olur: "Slow".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *How fast?* | *Playback rate* |
| Yetişkin | *Günlük süre: 10 dakika* | *Süre: 10* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Volume, slider, 60%
>
> Daily goal, adjustable, 10 minutes

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Ok tuşları</kbd> | Bir adım artırır ya da azaltır. |
| <kbd>Page Up ve Page Down</kbd> | Daha büyük adımla ilerler. |
| <kbd>Home ve End</kbd> | En küçük ve en büyük değere gider. |

- Web’de gerçek bir `input type="range"` alanıdır, formla birlikte gönderilir.
- Native’de ok tuşu yoktur: ekran okuyucu yukarı ve aşağı kaydırarak değiştirir. Çok adımlı şeritte her kaydırış yolun yirmide biridir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SliderExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, Slider, Stack, Text } from '@tofygo/react';

export default function Example() {
  const [minutes, setMinutes] = useState(10);

  return (
    <Card>
      <Stack>
        <Slider label="Daily goal" min={5} max={30} step={5} value={minutes} onChange={setMinutes} formatValue={(value) => `${value} minutes`} />
        <Text tone="soft">{minutes > 20 ? 'Take a break in the middle.' : 'Short days count too.'}</Text>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SliderExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, Slider, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const [minutes, setMinutes] = useState(10);

  return (
    <Card>
      <Stack>
        <Slider label="Daily goal" min={5} max={30} step={5} value={minutes} onChange={setMinutes} formatValue={(value) => `${value} minutes`} />
        <Text tone="soft">{minutes > 20 ? 'Take a break in the middle.' : 'Short days count too.'}</Text>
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
| `label` (zorunlu) | `string` |  | Neyin ayarlandığı: "Daily goal". Çizginin üstünde yazar. |
| `value` | `number` |  | Şimdiki değer. Verilirse siz yönetirsiniz. |
| `defaultValue` | `number` |  | İlk değer. Sonrasını bileşen kendisi yönetir. |
| `onChange` | `(value: number) => void` |  | Topuz kayarken. |
| `onChangeEnd` | `(value: number) => void` |  | Topuz bırakılınca bir kez. Kayıt burada yapılır. |
| `min` | `number` | `0` | Kabul edilen en küçük değer. |
| `max` | `number` | `100` | Kabul edilen en büyük değer. Adıma denk gelmezse son tam adımda durulur. |
| `step` | `number` | `1` | Bir adımda değişen miktar. |
| `formatValue` | `(value: number) => string` |  | Görünen ve okunan değer: `(v) => v + ' minutes'`. |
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

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>RangeSlider</strong></td><td>Bir aralığın iki ucunu aynı şeritte seçtiren yetişkin alanı.</td><td><a href="range-slider.md">range-slider.md</a></td><td></td></tr><tr><td><strong>NumberInput</strong></td><td>Bir sayıyı yazarak ya da iki butonla değiştirten alan.</td><td><a href="number-input.md">number-input.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr><tr><td><strong>ProgressBar</strong></td><td>Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.</td><td><a href="progress-bar.md">progress-bar.md</a></td><td></td></tr></tbody></table>
