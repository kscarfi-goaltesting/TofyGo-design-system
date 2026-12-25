---
description: "İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır."
icon: pen-to-square
tone: calm
keywords:
  - "SegmentedControl"
  - "parçalı seçim görünüm değiştirme"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SegmentedControl

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=segmented-control--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=segmented-control--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 10 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/segmented-control--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Seçenek az ve kısaysa: "Easy, Medium, Hard".
- Aynı içeriğin görünüşü değişecekse: gün, hafta, ay.
- Seçim hemen uygulanıyorsa, ayrıca bir "Kaydet" beklemiyorsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Beşten çok seçenek varsa: [Select](select.md)
- Birden çok seçim yapılacaksa: [Chip](chip.md)
- Her seçeneğin açıklaması varsa: [RadioGroup](radio-group.md)
- Ekranın bölümleri arasında geçilecekse: [Tabs](tabs.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/segmented-control/few-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/segmented-control/few-yap.png" alt="Yap: Üç seçenek yan yana duruyor."></picture></figure>

{% hint style="success" %}
**Yap.** Üç seçenek yan yana duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/segmented-control/few-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/segmented-control/few-yapma.png" alt="Yapma: Yedi seçenek üst üste sıkışmış."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yedi seçenek üst üste sıkışmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yan yana duruşun değeri hepsini birden görmektir. Alt satıra inen seçenek ayrı bir soru gibi durur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/segmented-control/same-kind-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/segmented-control/same-kind-yap.png" alt="Yap: Seçeneklerin hepsi düzey."></picture></figure>

{% hint style="success" %}
**Yap.** Seçeneklerin hepsi düzey.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/segmented-control/same-kind-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/segmented-control/same-kind-yapma.png" alt="Yapma: Düzey ile ayar aynı satırda."></picture></figure>

{% hint style="danger" %}
**Yapma.** Düzey ile ayar aynı satırda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Biri seçilince öteki bırakılır. Farklı türden iki şey birbirini kapatmamalı.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/segmented-control/short-words-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/segmented-control/short-words-yap.png" alt="Yap: Her parça tek kelime."></picture></figure>

{% hint style="success" %}
**Yap.** Her parça tek kelime.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/segmented-control/short-words-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/segmented-control/short-words-yapma.png" alt="Yapma: Parçalar cümle gibi."></picture></figure>

{% hint style="danger" %}
**Yapma.** Parçalar cümle gibi.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Uzun yazı parçayı büyütür, satırı böler. Kısa kelime tek bakışta okunur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/segmented-control/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/segmented-control/parcalar.png" alt="SegmentedControl bileşeninin numaralı parçaları: 1 Etiket, 2 Oyuk, 3 Kayan zemin, 4 Parça"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Ne seçildiğini söyler. Ekrandan belliyse gizlenebilir, okunmayı sürdürür.
2. **Oyuk.** Parçaların durduğu açık mor yatak.
3. **Kayan zemin.** Seçilenin altına kayar. Kenarı seçimi renkten başka biçimle de gösterir.
4. **Parça.** Bir ya da iki kelime, istenirse ikonla.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **xs** | 32 px | 12 px | 12 px | 15 px kalın |  |
| **sm** | 40 px | 14 px | 16 px | 16 px kalın |  |
| **md** | 48 px | 16 px | 16 px | 18 px kalın | Her ekranda |
| **lg** | 56 px | 20 px | 20 px | 20 px kalın |  |
| **xl** | 64 px | 24 px | 24 px | 20 px kalın |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Sığmayınca önce ikonlar gider. Sonra parçalar kabın enini bölüşür, yan boşluk en çok 12 px’e iner. Yine sığmayan parça alt satıra geçer. |
| **Bütün genişlik** | `fullWidth` ile parçalar eşitlenir. Yazısı sığmayan parça kendi yazısı kadar yer alır. |
| **Başlangıç** | Seçim hiç boş kalmaz. Değer verilmezse açık olan ilk seçenek seçilidir. |
| **Boylar** | Beş boyun hepsi Button ile aynı yüksekliktedir. `xs` yalnızca yetişkin ekranındadır. |
| **Uzun metin** | Yazı parçanın içinde alt satıra iner. Yan yana sığmayan parça bir alt satıra geçer. |
| **Boş hâl** | Yoktur: her zaman bir parça seçilidir. En az iki seçenek verilir. |
| **Hata hâli** | Yoktur: görünen her parça geçerli bir seçimdir. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Seçim değişince** | Zemin eski yerinden yenisine kayar, yazı koyulaşır. | `motion.slide` |
| **Basınca** | Parça bir ton koyulaşır. | `motion.press-in` `motion.trace` |
| **Azaltılmış harekette** | Zemin kaymaz, yeni yerinde belirir. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="segmented-control.css" %}
```css
/* Seçim değişince */
.segmented-control__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

/* Basınca */
.segmented-control__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.segmented-control:active .segmented-control__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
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

// Seçim değişince
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>

// Basınca
<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Parçalar aynı türden kelimelerdir.
- Bir ya da iki kelime, sonunda nokta yok.
- Etiket bir addır: "Level".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Easy* | *I want an easy one* |
| Yetişkin | *Week* | *Show the last 7 days* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Level, radio group
>
> Easy, radio button, selected, 1 of 3

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Seçili parçaya gelir. Bütün satır tek duraktır. |
| <kbd>Ok tuşları</kbd> | Komşu parçayı seçer, kapalı olanı atlar. |

- Web’de gerçek radyo düğmeleridir, formla birlikte gönderilir.
- Native’de ok tuşu yoktur: okuyucu parçaları sırayla gezer, çift dokununca seçer.
- Kapalı parça ince yazıyla da ayrılır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SegmentedControlExample.tsx" %}
```tsx
import { useState } from 'react';
import { SegmentedControl, Stack, Text } from '@tofygo/react';

const levels = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

export default function Example() {
  const [level, setLevel] = useState('easy');

  return (
    <Stack gap="sm">
      <SegmentedControl label="Level" options={levels} value={level} onChange={setLevel} fullWidth />
      <Text tone="soft">{level === 'hard' ? 'Long words. Take your time.' : 'Short words first.'}</Text>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SegmentedControlExample.tsx" %}
```tsx
import { useState } from 'react';
import { SegmentedControl, Stack, Text } from '@tofygo/react-native';

const levels = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

export default function Example() {
  const [level, setLevel] = useState('easy');

  return (
    <Stack gap="sm">
      <SegmentedControl label="Level" options={levels} value={level} onChange={setLevel} fullWidth />
      <Text tone="soft">{level === 'hard' ? 'Long words. Take your time.' : 'Short words first.'}</Text>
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
| `label` (zorunlu) | `string` |  | Neyin seçildiği: "Level". Gizlense de ekran okuyucu okur. |
| `options` (zorunlu) | `readonly Pick<ChoiceOption, 'value' \| 'label' \| 'icon' \| 'lang' \| 'disabled'>[]` |  | Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür. |
| `hideLabel` | `boolean` |  | Etiketi görünmez yapar. |
| `value` | `string` |  | Şimdiki değer. Verilirse siz yönetirsiniz. |
| `defaultValue` | `string` |  | İlk değer. Sonrasını bileşen kendisi yönetir. |
| `onChange` | `(value: string) => void` |  | Değer değişince yeni değerle çalışır. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `fullWidth` | `boolean` |  | Kabın bütün genişliğini kaplar, parçalar eşit olur. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |
| `shape` | `'rounded' \| 'pill'` | `markanın seçtiği biçim` | Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir. |
| `name` | `string` |  | Form gönderilince değerin adı. Form sıfırlanınca alan ilk değerine döner. Yalnızca React. |
| `form` | `string` |  | Bağlı olduğu formun kimliği, form dışındaysa. Yalnızca React. |
| `required` | `boolean` |  | Tarayıcının zorunlu alan denetimi. Yalnızca React. |

### ChoiceOption

Seçenekli alanlarda bir seçenek.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `value` (zorunlu) | `string` |  | Seçilince `onChange` ile gelen değer. |
| `label` (zorunlu) | `string` |  | Ekranda görünen ad. |
| `description` | `string` |  | Adın altındaki kısa açıklama. |
| `icon` | `IconData` |  | Adın yanındaki ikon. |
| `lang` | `string` |  | Etiket ekranın dilinden başka dildeyse o dil: "tr", "de". Ekran okuyucu onu o dilde söyler. |
| `disabled` | `boolean` |  | Şimdilik seçilemez. |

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

<summary>SegmentedControl okur: 31 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `segmented-control.gap` | 8 px | `space.xs` |
| `segmented-control.ground` | açık `#ffffff`, koyu `#4a3175` | `surface.lifted` |
| `segmented-control.ground-border` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `segmented-control.ground-border-disabled` | açık `#d7cbf7`, koyu `#5b4386` | `border.disabled` |
| `segmented-control.height.xs` | 32 px | `size.control.xs` |
| `segmented-control.height.sm` | 40 px | `size.control.sm` |
| `segmented-control.height.md` | 48 px | `size.control.md` |
| `segmented-control.height.lg` | 56 px | `size.control.lg` |
| `segmented-control.height.xl` | 64 px | `size.control.xl` |
| `segmented-control.inset` | 4 px | `inner.xs` |
| `segmented-control.padding.xs` | 12 px | `inner.md` |
| `segmented-control.padding.sm` | 16 px | `inner.lg` |
| `segmented-control.padding.md` | 16 px | `inner.lg` |
| `segmented-control.padding.lg` | 20 px | `inner.xl` |
| `segmented-control.padding.xl` | 24 px | `space.md` |
| `segmented-control.padding-snug` | 12 px | `inner.md` |
| `segmented-control.pressed` | açık `#e3ddfc`, koyu `#5b4386` | `fill.neutral.pressed` |
| `segmented-control.radius.xs` | 12 px | `radius.control.xs` |
| `segmented-control.radius.sm` | 14 px | `radius.control.sm` |
| `segmented-control.radius.md` | 16 px | `radius.control.md` |
| `segmented-control.radius.lg` | 20 px | `radius.control.lg` |
| `segmented-control.radius.xl` | 24 px | `radius.control.xl` |
| `segmented-control.text` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `segmented-control.text-disabled` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `segmented-control.text-selected` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `segmented-control.track` | açık `#efe8fb`, koyu `#3a2462` | `fill.primary.subtlest` |
| `segmented-control.type.xs` | Atkinson Hyperlegible Next 700, 15/1.2 | `type.control.xs` |
| `segmented-control.type.sm` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `segmented-control.type.md` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `segmented-control.type.lg` | Atkinson Hyperlegible Next 700, 20/1.2 | `type.control.lg` |
| `segmented-control.type.xl` | Atkinson Hyperlegible Next 700, 20/1.2 | `type.control.xl` |

</details>

Doğrudan okuduğu anlamsal değerler: `border.focus` `line-width.control` `line-width.focus` `line-width.selected` `offset.focus` `size.touch` `space.xs`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>RadioGroup</strong></td><td>Birkaç seçenekten yalnızca birini seçtirir.</td><td><a href="radio-group.md">radio-group.md</a></td><td></td></tr><tr><td><strong>Select</strong></td><td>Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar.</td><td><a href="select.md">select.md</a></td><td></td></tr><tr><td><strong>Tabs</strong></td><td>Aynı ekranın bölümleri arasında, ekrandan ayrılmadan geçiş.</td><td><a href="tabs.md">tabs.md</a></td><td></td></tr><tr><td><strong>Chip</strong></td><td>Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket.</td><td><a href="chip.md">chip.md</a></td><td></td></tr></tbody></table>
