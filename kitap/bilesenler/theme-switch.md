---
description: "Açık, koyu ya da cihazın ayarı; yetişkinin ayarlar ekranında durur."
icon: pen-to-square
tone: lilac
keywords:
  - "ThemeSwitch"
  - "tema seçimi koyu mod karanlık mod"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ThemeSwitch

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=theme-switch--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=theme-switch--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 2 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/theme-switch--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Ayarlar ekranında, bir kez.
- Yetişkin ekranında üst menünün içinde.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Çocuk ekranında: [ParentGate](parent-gate.md)
- Dil değişecekse: [LanguageSwitch](language-switch.md)
- Açık ya da kapalı tek bir ayar varsa: [Switch](switch.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/theme-switch/keep-auto-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/theme-switch/keep-auto-yap.webp" alt="Yap: Cihazın ayarı da seçilebiliyor."></picture></figure>

{% hint style="success" %}
**Yap.** Cihazın ayarı da seçilebiliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/theme-switch/keep-auto-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/theme-switch/keep-auto-yapma.webp" alt="Yapma: Yalnızca açık ve koyu var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yalnızca açık ve koyu var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çoğu kişinin cihazı akşam kendiliğinden kararır. Seçenek yoksa uygulama gece parlak kalır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/theme-switch/not-a-switch-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/theme-switch/not-a-switch-yap.webp" alt="Yap: Üç adın üçü de görünüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Üç adın üçü de görünüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/theme-switch/not-a-switch-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/theme-switch/not-a-switch-yapma.webp" alt="Yapma: Tema bir anahtarla açılıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Tema bir anahtarla açılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Açık anahtarın koyu mu açık mı demek olduğu anlaşılmaz. Ad yazınca soru kalmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/theme-switch/in-settings-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/theme-switch/in-settings-yap.webp" alt="Yap: Tema ayarların içinde."></picture></figure>

{% hint style="success" %}
**Yap.** Tema ayarların içinde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/theme-switch/in-settings-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/theme-switch/in-settings-yapma.webp" alt="Yapma: Tema sorunun yanında."></picture></figure>

{% hint style="danger" %}
**Yapma.** Tema sorunun yanında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Tema bir kez seçilir. Oyunun yanında durursa çocuk oynarken ekranı karartır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/theme-switch/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/theme-switch/parcalar.webp" alt="ThemeSwitch bileşeninin numaralı parçaları: 1 Etiket, 2 Seçenek, 3 Seçili zemin"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Verilmezse "Theme" yazar.
2. **Seçenek.** Ad, yer varsa ikonuyla: güneş, ay, cihaz.
3. **Seçili zemin.** Şu an kullanılan ayar.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **sm** | 40 px | 14 px | 16 px | 16 px kalın |  |
| **md** | 48 px | 16 px | 16 px | 18 px kalın | Yetişkin |
| **lg** | 56 px | 20 px | 20 px | 20 px kalın |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Değer** | Temayı kendi değiştirmez ve saklamaz. Seçimi TofyProvider’a `theme` olarak sen verirsin. |
| **Başlangıç** | İlk açılışta `auto` ver. Kişi seçene kadar cihazın ayarı geçerlidir. |
| **Dar kap** | Tek satıra sığmazsa ikonlar gider, yazının iki yanındaki boşluk aynı kalır. Boşluk ancak 320 px telefonda 12 px’e iner. |
| **Uzun metin** | Yoktur: üç kısa sözü bileşenin kendisindedir. |
| **Boş hâl** | Yoktur: üç seçenekten biri her zaman seçilidir. |
| **Hata hâli** | Yoktur: görünen her seçenek geçerlidir. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Tema seçilince** | Zemin seçilenin altına kayar, ikonu bir kez kıpırdar. | `motion.slide` |

{% tabs %}

{% tab title="React" %}

{% code title="theme-switch.css" %}
```css
/* Tema seçilince */
.theme-switch__marker {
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

// Tema seçilince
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

- Adlar hazırdır, değiştirme.
- Etiketi değiştireceksen tek kelime yaz: "Theme".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Theme* | *Choose your display mode* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Theme, Automatic, radio button, 3 of 3, selected

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Seçili temaya gelir. Üçü tek Tab durağıdır. |
| <kbd>Ok tuşları</kbd> | Yandaki temayı seçer. |

- İkonlar okunmaz, adı söylenir.
- Yüksek kontrast ayrı bir ayardır; cihazdan gelir, burada seçilmez.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ThemeSwitchExample.tsx" %}
```tsx
import { useState } from 'react';
import { ThemeSwitch, type ThemeChoice } from '@tofygo/react';

export default function Example() {
  // Seçimi TofyProvider'a `theme` olarak ver ve sakla: bir sonraki açılışta aynı tema gelsin.
  const [theme, setTheme] = useState<ThemeChoice>('auto');
  return <ThemeSwitch value={theme} onChange={setTheme} />;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ThemeSwitchExample.tsx" %}
```tsx
import { useState } from 'react';
import { ThemeSwitch, type ThemeChoice } from '@tofygo/react-native';

export default function Example() {
  // Seçimi TofyProvider'a `theme` olarak ver ve sakla: bir sonraki açılışta aynı tema gelsin.
  const [theme, setTheme] = useState<ThemeChoice>('auto');
  return <ThemeSwitch value={theme} onChange={setTheme} />;
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `value` (zorunlu) | `'light' \| 'dark' \| 'auto'` |  | Seçili tema. `auto` cihazı izler. |
| `onChange` (zorunlu) | `(value: ThemeChoice) => void` |  | Tema seçilince adıyla çalışır. |
| `label` | `string` |  | Verilmezse "Theme" yazar. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `name` | `string` |  | Form gönderilince değerin adı. Form sıfırlanınca alan ilk değerine döner. Yalnızca React. |
| `form` | `string` |  | Bağlı olduğu formun kimliği, form dışındaysa. Yalnızca React. |
| `required` | `boolean` |  | Tarayıcının zorunlu alan denetimi. Yalnızca React. |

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

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>LanguageSwitch</strong></td><td>Arayüzün dilini değiştirir; üç dile kadar hepsi görünür, fazlası listededir.</td><td><a href="language-switch.md">language-switch.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr><tr><td><strong>Switch</strong></td><td>Bir özelliği açar ya da kapatır ve hemen uygular.</td><td><a href="switch.md">switch.md</a></td><td></td></tr><tr><td><strong>ParentGate</strong></td><td>Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere.</td><td><a href="parent-gate.md">parent-gate.md</a></td><td></td></tr></tbody></table>
