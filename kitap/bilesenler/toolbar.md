---
description: "Aynı içerik üstünde çalışan ikonlu işler, yalnızca yetişkin ekranında."
icon: hand-pointer
tone: accent
keywords:
  - "Toolbar"
  - "araç çubuğu"
  - "Eylem"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Toolbar

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Eylem](grup-eylem.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=toolbar--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=toolbar--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 3 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/toolbar--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Üç ya da daha çok küçük iş aynı şeye yapılıyorsa: bir ders, bir rapor.
- İşler sık kullanılıyor ve ikonları tanınıyorsa.
- Klavyeyle çalışan kişi hepsini tek durakta gezsin istiyorsan.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Ekranda tek ana iş varsa: [ActionBar](action-bar.md)
- İşler seyrek kullanılıyorsa: [DropdownMenu](dropdown-menu.md)
- Seçeneklerden biri seçilecekse: [SegmentedControl](segmented-control.md)
- Bölümler arasında geçilecekse: [Tabs](tabs.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toolbar/group-by-use-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toolbar/group-by-use-yap.png" alt="Yap: Birlikte kullanılan işler yan yana."></picture></figure>

{% hint style="success" %}
**Yap.** Birlikte kullanılan işler yan yana.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toolbar/group-by-use-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toolbar/group-by-use-yapma.png" alt="Yapma: Her işin arasında çizgi var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her işin arasında çizgi var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çizgi bir öbeğin bittiğini söyler. Her yerde olursa hiçbir öbek görünmez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toolbar/delete-last-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toolbar/delete-last-yap.png" alt="Yap: Silme sonda, çizginin ardında."></picture></figure>

{% hint style="success" %}
**Yap.** Silme sonda, çizginin ardında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toolbar/delete-last-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toolbar/delete-last-yapma.png" alt="Yapma: Silme en başta."></picture></figure>

{% hint style="danger" %}
**Yapma.** Silme en başta.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** En çok baştaki butona basılır. Silme oradaysa yanlışlıkla basılır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toolbar/main-outside-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toolbar/main-outside-yap.png" alt="Yap: Ana iş yazılı bir buton."></picture></figure>

{% hint style="success" %}
**Yap.** Ana iş yazılı bir buton.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toolbar/main-outside-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toolbar/main-outside-yapma.png" alt="Yapma: Ana iş küçük ikonların arasında."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ana iş küçük ikonların arasında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi yapacağı ana işi ikonlardan tahmin etmemeli. Yazılı buton hemen bulunur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toolbar/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toolbar/parcalar.png" alt="Toolbar bileşeninin numaralı parçaları: 1 Buton, 2 Seçili buton, 3 Ayraç, 4 More"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Buton.** İkon görünür, adı okunur. Fareyle üstünde durunca adı balonda çıkar.
2. **Seçili buton.** Açılıp kapanan iş açıkken.
3. **Ayraç.** Birlikte kullanılan işleri ayırır.
4. **More.** Sığmayan işler burada, adlarıyla durur.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Ara | Varsayılan |
| --- | --- | --- | --- | --- |
| **xs** | 32 px | 12 px | 24 px |  |
| **sm** | 40 px | 14 px | 16 px |  |
| **md** | 48 px | 16 px | 8 px | Yetişkin |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Sığmayan işler sondan başlayarak “More” menüsüne geçer. Kap genişleyince geri gelir. |
| **Sıra** | En çok kullanılanı başa koy: dar ekranda yalnızca baştakiler görünür kalır. |
| **Aradaki boşluk** | Her boyda dokunma alanları arasında 8 piksel kalır. Küçük butonların görünen arası bu yüzden daha açıktır. |
| **Ayraç** | Sıranın ucuna denk gelen ayraç çizilmez. |
| **Genişlik** | Bulunduğu kabın bütün genişliğini alır. Yanındaki başlıkla aynı satırda kalan yeri kullanır. |
| **Kapalı iş** | Yerinde kalır ve odak alır, basınca bir şey yapmaz. |
| **Uzun metin** | Adlar satırda görünmez, ikonun ipucunda yazar. “More” menüsünde uzun ad alt satıra iner. |
| **Boş hâl** | Yoktur: iş yoksa araç çubuğu da konmaz. Kullanılamayan iş yerinde kapalı durur. |
| **Hata hâli** | Çubuk hatayı göstermez. Yarıda kalan işi `Toast` söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Butona basınca** | Buton iner, ikonun kendi hareketi varsa bir kez oynar. | `motion.press-in` `motion.press-out` |
| **Sığan buton sayısı değişince** | Hareket yoktur; pencere boyu değişirken göz yorulmaz. |  |

{% tabs %}

{% tab title="React" %}

{% code title="toolbar.css" %}
```css
/* Butona basınca */
.toolbar {
  transition: transform var(--tg-motion-press-out);
}

.toolbar:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.toolbar:active .toolbar__tone {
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

// Butona basınca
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
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Ad bir iştir ve kısadır: "Make a copy".
- Aynı ad menüde de görünür; tek başına anlaşılmalı.
- `label` neyin işleri olduğunu söyler: "Lesson actions".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Make a copy* | *Duplicate item* |
| Yetişkin | *Lesson actions* | *Toolbar* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Lesson actions, toolbar
>
> Pin, toggle button, pressed
>
> More actions, pop-up button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Sıraya girer, bir daha basınca çıkar. Son kullanılan butona döner. |
| <kbd>Sol ve sağ ok</kbd> | Butonlarda gezer, sondan başa döner. |
| <kbd>Home ve End</kbd> | İlk ve son butona gider. |
| <kbd>Enter ya da Boşluk</kbd> | İşi yapar. |
| <kbd>Aşağı ok</kbd> | "More" üzerindeyken menüyü açar. |

- Odaktaki buton menüye geçerse odak "More" butonuna gider.
- Native’de ok tuşu yoktur; okuyucu butonları sırayla gezer, uzun basınca adı görünür.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ToolbarExample.tsx" %}
```tsx
import { useState } from 'react';
import { CopyIcon, PinIcon, ShareIcon, TrashIcon } from '@tofygo/icons';
import { Toolbar } from '@tofygo/react';

export default function Example() {
  const [pinned, setPinned] = useState(false);
  return (
    <Toolbar
      label="Lesson actions"
      items={[
        { id: 'pin', label: 'Pin', icon: PinIcon, selected: pinned, onPress: () => setPinned(!pinned) },
        { id: 'copy', label: 'Make a copy', icon: CopyIcon, onPress: () => {} },
        { id: 'share', label: 'Share', icon: ShareIcon, onPress: () => {} },
        { type: 'separator', id: 'line' },
        { id: 'delete', label: 'Delete', icon: TrashIcon, onPress: () => {} },
      ]}
    />
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ToolbarExample.tsx" %}
```tsx
import { useState } from 'react';
import { CopyIcon, PinIcon, ShareIcon, TrashIcon } from '@tofygo/icons';
import { Toolbar } from '@tofygo/react-native';

export default function Example() {
  const [pinned, setPinned] = useState(false);
  return (
    <Toolbar
      label="Lesson actions"
      items={[
        { id: 'pin', label: 'Pin', icon: PinIcon, selected: pinned, onPress: () => setPinned(!pinned) },
        { id: 'copy', label: 'Make a copy', icon: CopyIcon, onPress: () => {} },
        { id: 'share', label: 'Share', icon: ShareIcon, onPress: () => {} },
        { type: 'separator', id: 'line' },
        { id: 'delete', label: 'Delete', icon: TrashIcon, onPress: () => {} },
      ]}
    />
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Araç çubuğunun adı: "Lesson actions". |
| `items` (zorunlu) | `readonly ToolbarItem[]` |  | Araçlar ve ayraçlar, soldan sağa. |
| `size` | `'xs' \| 'sm' \| 'md'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

<summary>Toolbar okur: 7 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `toolbar.gap.xs` | 24 px | `space.md` |
| `toolbar.gap.sm` | 16 px | `inner.lg` |
| `toolbar.gap.md` | 8 px | `offset.touch` |
| `toolbar.selected` | açık `#efe8fb`, koyu `#4a3175` | `surface.selected` |
| `toolbar.separator` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `toolbar.separator-height` | 24 px | `ref.size.24` |
| `toolbar.separator-room` | 8 px | `ref.size.8` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.divider`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>IconButton</strong></td><td>Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.</td><td><a href="icon-button.md">icon-button.md</a></td><td></td></tr><tr><td><strong>DropdownMenu</strong></td><td>Bir butondan açılan işler listesi.</td><td><a href="dropdown-menu.md">dropdown-menu.md</a></td><td></td></tr><tr><td><strong>ActionBar</strong></td><td>Ekranın altındaki tek ana iş; içerik kayarken yerinde kalır.</td><td><a href="action-bar.md">action-bar.md</a></td><td></td></tr><tr><td><strong>Tooltip</strong></td><td>Bir butona bağlı, bir cümlelik açıklama.</td><td><a href="tooltip.md">tooltip.md</a></td><td></td></tr></tbody></table>
