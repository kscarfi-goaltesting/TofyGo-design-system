---
description: "Aynı şey üstünde çalışan butonları bir arada tutar: bitişik ya da aralıklı."
icon: hand-pointer
tone: accent
keywords:
  - "ButtonGroup"
  - "buton grubu bitişik butonlar"
  - "Eylem"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ButtonGroup

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Eylem](grup-eylem.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=button-group--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=button-group--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 11 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/button-group--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- İki ya da üç buton aynı şeyi değiştiriyorsa: yazıyı büyütmek ve küçültmek.
- Bir işin benzerleri hemen yanındaki menüde duracaksa: "Print" ve yanındaki ok.
- Butonların arası, boyu ve dar ekrandaki düzeni tek yerden verilecekse.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Seçeneklerden biri seçiliyorsa: [SegmentedControl](segmented-control.md)
- İkonlu işler çoksa ve sığmayanlar bir menüye girecekse: [Toolbar](toolbar.md)
- Ekranın altındaki ana iş ve yanındakiyse: [ActionBar](action-bar.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button-group/same-thing-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button-group/same-thing-yap.png" alt="Yap: İki buton da yazının boyunu değiştiriyor."></picture></figure>

{% hint style="success" %}
**Yap.** İki buton da yazının boyunu değiştiriyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button-group/same-thing-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button-group/same-thing-yapma.png" alt="Yapma: Yapışık iki buton ayrı işler yapıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yapışık iki buton ayrı işler yapıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Bitişik butonlar tek kontrol gibi okunur. Çocuk "Listen" ile "Settings" butonlarını aynı işin parçası sanır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button-group/one-main-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button-group/one-main-yap.png" alt="Yap: Bir ana buton, yanında ikincil buton."></picture></figure>

{% hint style="success" %}
**Yap.** Bir ana buton, yanında ikincil buton.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button-group/one-main-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button-group/one-main-yapma.png" alt="Yapma: Yan yana iki ana buton."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yan yana iki ana buton.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İkisi aynı güçte durunca hangisine basılacağı belli olmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button-group/not-a-choice-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button-group/not-a-choice-yap.png" alt="Yap: Hız SegmentedControl ile seçiliyor."></picture></figure>

{% hint style="success" %}
**Yap.** Hız SegmentedControl ile seçiliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button-group/not-a-choice-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button-group/not-a-choice-yapma.png" alt="Yapma: Hız iki yapışık butonla seçiliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Hız iki yapışık butonla seçiliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Butonlar hangi hızın seçili olduğunu göstermez. SegmentedControl gösterir ve ekran okuyucuya da söyler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button-group/delete-apart-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button-group/delete-apart-yap.png" alt="Yap: Silme butonu gruptan ayrı duruyor."></picture></figure>

{% hint style="success" %}
**Yap.** Silme butonu gruptan ayrı duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button-group/delete-apart-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button-group/delete-apart-yapma.png" alt="Yapma: Silme butonu komşusuna yapışık."></picture></figure>

{% hint style="danger" %}
**Yapma.** Silme butonu komşusuna yapışık.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Bitişik butonların arası 2 px: parmak biraz kayınca komşuya basar. Geri alınamayan iş ayrı durur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button-group/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button-group/parcalar.png" alt="ButtonGroup bileşeninin numaralı parçaları: 1 Grup, 2 Buton"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Grup.** Adını ekran okuyucu söyler. Boyu ve biçimi içindeki bütün butonlara verir.
2. **Buton.** `Button`, `IconButton` ya da `ToggleButton`. Dıştaki köşeleri kendi köşesidir, içtekiler küçüktür.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | İç köşe | Bitişik ara | Aralıklı ara | Varsayılan |
| --- | --- | --- | --- | --- |
| **xs** | 4 px | 2 px | 24 px |  |
| **sm** | 4 px | 2 px | 16 px |  |
| **md** | 4 px | 2 px | 8 px |  |
| **lg** | 4 px | 2 px | 8 px |  |
| **xl** | 4 px | 2 px | 8 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Bitişik grup satıra sığmazsa bir bütün olarak alt alta iner. Aralıklı grupta yalnızca sığmayan buton alt satıra geçer. |
| **Uzun metin** | Yazı kesilmez. Grup alt alta indikten sonra da sığmayan yazı, butonun içinde ikinci satıra geçer. |
| **Alt alta** | Butonların eni en uzununki kadardır. İkonlar bir sütunda, yazılar bir sütunda durur; ikonsuz grupta yazı ortadadır. Büyük köşeler ilk butonun üstünde ve son butonun altındadır. |
| **Boy ve biçim** | Grubun boyu ve biçimi, butonun kendi `size` ve `shape` değerinin önüne geçer: bir grupta iki boy karışmaz. |
| **Küçük boy** | `xs` ve `sm` bitişik grupta en az 48 px geniştir. Aralıklı grupta araları açılır: dokunma alanları arasında 8 px kalır. |
| **Bütün genişlik** | `fullWidth` verilirse butonlar eşit olur. Yazısı paya sığmayan kendi yerini alır, yazılı butonun yanındaki ikon kare kalır. |
| **Boş hâl** | Tek buton kalırsa düz bir buton gibi görünür. Hiç buton kalmayacaksa grubu çizme, okuyucu boş bir grubu okur. |
| **Hata hâli** | Yoktur. Sonucu, işi yapan butonun yanındaki `Alert` ya da `Toast` söyler. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Grubun adı ortak işi söyler: "Text size". Ekranda yazmaz, okuyucu butonlardan önce söyler.
- Adın içinde "group" ya da "buttons" geçmez: okuyucu grup olduğunu zaten söyler.
- Butonların yazısı aynı kalıptadır: "Smaller" ve "Bigger", "Smaller" ve "Make it big" değil.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Text size* | *Text size buttons* |
| Çocuk | *Reading help* | *Options* |
| Yetişkin | *Share the report* | *Report button group* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Text size, group
>
> Smaller, button
>
> Captions, toggle button, pressed

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Sıradaki butona geçer. Her buton kendi durağıdır. |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | Odaktaki butona basar. |

- Ok tuşu yoktur. İçinde okla gezilen tek duraklı sıra `Toolbar` bileşenidir.
- Odak halkası bitişik komşunun altında kalmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ButtonGroupExample.tsx" %}
```tsx
import { useState } from 'react';
import { MinusIcon, PlusIcon } from '@tofygo/icons';
import { Button, ButtonGroup, Stack, Text } from '@tofygo/react';

const sizes = ['helper', 'body', 'question'] as const;

export default function Example() {
  const [step, setStep] = useState(1);

  return (
    <Stack gap="md">
      <Text size={sizes[step]}>The ferry is coming.</Text>
      <ButtonGroup label="Text size">
        <Button variant="secondary" icon={MinusIcon} disabled={step === 0} onPress={() => setStep(step - 1)}>
          Smaller
        </Button>
        <Button variant="secondary" icon={PlusIcon} disabled={step === sizes.length - 1} onPress={() => setStep(step + 1)}>
          Bigger
        </Button>
      </ButtonGroup>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ButtonGroupExample.tsx" %}
```tsx
import { useState } from 'react';
import { MinusIcon, PlusIcon } from '@tofygo/icons';
import { Button, ButtonGroup, Stack, Text } from '@tofygo/react-native';

const sizes = ['helper', 'body', 'question'] as const;

export default function Example() {
  const [step, setStep] = useState(1);

  return (
    <Stack gap="md">
      <Text size={sizes[step]}>The ferry is coming.</Text>
      <ButtonGroup label="Text size">
        <Button variant="secondary" icon={MinusIcon} disabled={step === 0} onPress={() => setStep(step - 1)}>
          Smaller
        </Button>
        <Button variant="secondary" icon={PlusIcon} disabled={step === sizes.length - 1} onPress={() => setStep(step + 1)}>
          Bigger
        </Button>
      </ButtonGroup>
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
| `label` (zorunlu) | `string` |  | Grubun adı: "Report actions". Ekranda görünmez, ekran okuyucu söyler. |
| `children` (zorunlu) | `ReactNode` |  | Button, IconButton ve ToggleButton. |
| `layout` | `'joined' \| 'spaced'` | `'joined'` | `joined` bitişik durur, tek kontrol gibi görünür. `spaced` butonların arasını açar, dar yerde alt satıra iner. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `butonların kendi boyu` | Bütün butonların boyu. Verilirse içindekilerin kendi boyu sayılmaz: bir grupta iki boy karışmaz. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Yön. `joined` grup satıra sığmazsa kendiliğinden dikey olur. |
| `fullWidth` | `boolean` | `false` | Kabın bütün genişliğini kaplar, butonlar eşit olur. |
| `shape` | `'rounded' \| 'pill'` | `markanın seçtiği biçim` | Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir. |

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

<summary>ButtonGroup okur: 5 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `button-group.gap.xs` | 24 px | `space.md` |
| `button-group.gap.sm` | 16 px | `inner.lg` |
| `button-group.gap.md` | 8 px | `offset.touch` |
| `button-group.radius` | 4 px | `radius.inline` |
| `button-group.seam` | 2 px | `ref.size.2` |

</details>

Doğrudan okuduğu anlamsal değerler: `size.touch`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="button.md">button.md</a></td><td></td></tr><tr><td><strong>IconButton</strong></td><td>Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.</td><td><a href="icon-button.md">icon-button.md</a></td><td></td></tr><tr><td><strong>ToggleButton</strong></td><td>Basınca açık kalan, yeniden basınca kapanan buton: altyazı, yavaş ses.</td><td><a href="toggle-button.md">toggle-button.md</a></td><td></td></tr><tr><td><strong>Toolbar</strong></td><td>Aynı içerik üstünde çalışan ikonlu işler, yalnızca yetişkin ekranında.</td><td><a href="toolbar.md">toolbar.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr><tr><td><strong>ActionBar</strong></td><td>Ekranın altındaki tek ana iş; içerik kayarken yerinde kalır.</td><td><a href="action-bar.md">action-bar.md</a></td><td></td></tr></tbody></table>
