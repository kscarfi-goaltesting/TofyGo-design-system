---
description: "Kendi kurduğun alanın adını yazar ve hazır alanların etiketiyle aynı görünür."
icon: pen-to-square
tone: calm
keywords:
  - "Label"
  - "etiket alan adı"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Label

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=label--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=label--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/label--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Sistemde hazırı olmayan bir kontrol kurduysan: rozet seçici, imza kutusu.
- Kontrolün adı ekranda görünecekse ve hazır alanlarla aynı hizada duracaksa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Alan hazırsa: etiketi zaten içindedir: [TextField](text-field.md)
- Birkaç alanın ortak adı yazılacaksa: [Fieldset](fieldset.md)
- Sayfanın bir bölümü adlandırılacaksa: [Heading](heading.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/label/name-stays-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/label/name-stays-yap.png" alt="Yap: Kontrolün adı üstünde yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Kontrolün adı üstünde yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/label/name-stays-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/label/name-stays-yapma.png" alt="Yapma: Kartların ne için olduğu yazmıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Kartların ne için olduğu yazmıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çizimler neyin seçildiğini söylemez. Kişi adı arar, bulamazsa tahmin eder.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/label/word-not-star-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/label/word-not-star-yap.png" alt="Yap: Boş kalabilen alan bunu kelimeyle söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Boş kalabilen alan bunu kelimeyle söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/label/word-not-star-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/label/word-not-star-yapma.png" alt="Yapma: Zorunlu alan yıldızla işaretli."></picture></figure>

{% hint style="danger" %}
**Yapma.** Zorunlu alan yıldızla işaretli.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yıldızın ne demek olduğunu herkes bilmez. Kelimeyi çocuk da ekran okuyucu da okur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/label/short-name-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/label/short-name-yap.png" alt="Yap: Ad iki kelime, ayrıntı `HintText` içinde."></picture></figure>

{% hint style="success" %}
**Yap.** Ad iki kelime, ayrıntı `HintText` içinde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/label/short-name-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/label/short-name-yapma.png" alt="Yapma: Bütün kural etikete yazılmış."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bütün kural etikete yazılmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu adı her dönüşte yeniden söyler. Uzun ad kontrolü bekletir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/label/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/label/parcalar.png" alt="Label bileşeninin numaralı parçaları: 1 Ad, 2 Söz"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Ad.** Hep görünür. Kontrol dolunca da yerinde kalır.
2. **Söz.** `optional` verilince gelir, ekranın dilindedir.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Bağ** | Tek kontrol `htmlFor` ile bağlanır, etikete basınca odaklanır. Birkaç parçalı kontrolün kökü adını `aria-labelledby` ile alır. |
| **Aralık** | Parçanın dış boşluğu yoktur. `Stack gap="xs"` onu kontrolden hazır alandaki kadar ayırır. |
| **Dar kap** | Kabıyla birlikte daralır, yazısı küçülmez. |
| **Uzun metin** | Alt satıra iner, kesilmez. "optional" sözü adın son kelimesinin ardından gelir. |
| **Boş hâl** | Yoktur: adı olmayan alan kurulmaz. |
| **Hata hâli** | Yoktur: hata adı boyamaz. Sonucu kontrolün altındaki `FieldMessage` söyler. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Ad bir isimdir, cümle ya da emir değildir.
- Sonuna iki nokta ya da yıldız konmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Your badge* | *Please select a badge ** |
| Yetişkin | *Class badge* | *Class badge:* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Class badge, group. Leaf, toggle button, pressed

- Web’de `htmlFor` verilirse gerçek bir `label`, verilmezse yalnızca adı taşıyan yazıdır. Bir şeye bağlı olmayan `label` çizilmez.
- Android `aria-labelledby` ile gösterilen adı okur. iOS bu bağı bilmez: kontrolün köküne aynı adı `aria-label` ile de ver.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="LabelExample.tsx" %}
```tsx
import { useState } from 'react';
import { CatIcon, FishIcon, LeafIcon, RocketIcon } from '@tofygo/icons';
import { Avatar, Card, Grid, Label, Stack, Text } from '@tofygo/react';

const badges = [
  { id: 'rocket', name: 'Rocket', icon: RocketIcon, color: 1 },
  { id: 'cat', name: 'Cat', icon: CatIcon, color: 2 },
  { id: 'leaf', name: 'Leaf', icon: LeafIcon, color: 3 },
  { id: 'fish', name: 'Fish', icon: FishIcon, color: 4 },
] as const;

/** Kendi kontrolün. Web'de köküne role="group" ve aria-labelledby="badge-label", native'de aria-label="Class badge" ver. */
function BadgePicker() {
  const [badge, setBadge] = useState<string>('leaf');
  return (
    <Grid itemWidth="xs" gap="xs">
      {badges.map(({ id, name, icon, color }) => (
        <Card key={id} size="md" selected={badge === id} onPress={() => setBadge(id)}>
          <Stack gap="xs" align="start">
            <Avatar name={name} item={icon} color={color} decorative />
            <Text size="label">{name}</Text>
          </Stack>
        </Card>
      ))}
    </Grid>
  );
}

export default function Example() {
  return (
    <Stack gap="xs" align="stretch">
      <Label id="badge-label">Class badge</Label>
      <BadgePicker />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="LabelExample.tsx" %}
```tsx
import { useState } from 'react';
import { CatIcon, FishIcon, LeafIcon, RocketIcon } from '@tofygo/icons';
import { Avatar, Card, Grid, Label, Stack, Text } from '@tofygo/react-native';

const badges = [
  { id: 'rocket', name: 'Rocket', icon: RocketIcon, color: 1 },
  { id: 'cat', name: 'Cat', icon: CatIcon, color: 2 },
  { id: 'leaf', name: 'Leaf', icon: LeafIcon, color: 3 },
  { id: 'fish', name: 'Fish', icon: FishIcon, color: 4 },
] as const;

/** Kendi kontrolün. Web'de köküne role="group" ve aria-labelledby="badge-label", native'de aria-label="Class badge" ver. */
function BadgePicker() {
  const [badge, setBadge] = useState<string>('leaf');
  return (
    <Grid itemWidth="xs" gap="xs">
      {badges.map(({ id, name, icon, color }) => (
        <Card key={id} size="md" selected={badge === id} onPress={() => setBadge(id)}>
          <Stack gap="xs" align="start">
            <Avatar name={name} item={icon} color={color} decorative />
            <Text size="label">{name}</Text>
          </Stack>
        </Card>
      ))}
    </Grid>
  );
}

export default function Example() {
  return (
    <Stack gap="xs" align="stretch">
      <Label id="badge-label">Class badge</Label>
      <BadgePicker />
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
| `children` (zorunlu) | `TextContent` |  | Alanın adı: "Class color". |
| `htmlFor` | `string` |  | Yalnızca web: kontrolün kimliği. Etikete basınca kontrol odaklanır. |
| `optional` | `boolean` |  | Boş bırakılabiliyorsa yanına "optional" yazar. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `id` | `string` |  | Etiketin kimliği. Kontrol onu `aria-labelledby` ile gösterir. |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<TextStyle>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>HintText</strong></td><td>Kendi kurduğun alanın adı altında, doldurmadan önce bilinmesi gerekeni söyler.</td><td><a href="hint-text.md">hint-text.md</a></td><td></td></tr><tr><td><strong>FieldMessage</strong></td><td>Kendi kurduğun alanın altında sonucu ikon ve tek cümleyle söyler.</td><td><a href="field-message.md">field-message.md</a></td><td></td></tr><tr><td><strong>Fieldset</strong></td><td>İlgili alanları tek başlık altında toplar ve hepsini birlikte kapatabilir.</td><td><a href="fieldset.md">fieldset.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr></tbody></table>
