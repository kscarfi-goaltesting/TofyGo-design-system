---
description: "Kendi kurduğun alanın adı altında, doldurmadan önce bilinmesi gerekeni söyler."
icon: pen-to-square
tone: calm
keywords:
  - "HintText"
  - "alan açıklaması yardım yazısı"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# HintText

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=hint-text--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=hint-text--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/hint-text--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Sistemde hazırı olmayan bir kontrol kurduysan ve adı tek başına yetmiyorsa.
- Seçimin nerede görüneceği ya da kimin göreceği baştan bilinmeliyse.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Alan hazırsa: `description` aynı işi yapar: [TextField](text-field.md)
- Sonuç ya da hata söylenecekse: [FieldMessage](field-message.md)
- Bir paragraf yazılacaksa: [Text](text.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-text/before-control-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-text/before-control-yap.png" alt="Yap: Açıklama kontrolden önce geliyor."></picture></figure>

{% hint style="success" %}
**Yap.** Açıklama kontrolden önce geliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-text/before-control-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-text/before-control-yapma.png" alt="Yapma: Açıklama kontrolün altında."></picture></figure>

{% hint style="danger" %}
**Yapma.** Açıklama kontrolün altında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi yukarıdan aşağı okur. Alttaki koşulu, seçimini yaptıktan sonra görür.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-text/new-information-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-text/new-information-yap.png" alt="Yap: Rozetin nerede görüneceğini söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Rozetin nerede görüneceğini söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-text/new-information-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-text/new-information-yapma.png" alt="Yapma: Etiketin söylediğini yineliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Etiketin söylediğini yineliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yinelenen cümle okunmaz. Sonraki açıklamalar da okunmadan geçilir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-text/stays-on-error-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-text/stays-on-error-yap.png" alt="Yap: Hata alta geliyor, açıklama yerinde."></picture></figure>

{% hint style="success" %}
**Yap.** Hata alta geliyor, açıklama yerinde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-text/stays-on-error-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-text/stays-on-error-yapma.png" alt="Yapma: Açıklama silinmiş, yerine hata yazılmış."></picture></figure>

{% hint style="danger" %}
**Yapma.** Açıklama silinmiş, yerine hata yazılmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi hatayı açıklamaya bakarak düzeltir. Silinen koşulu hatırlaması beklenmez.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/hint-text/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/hint-text/parcalar.png" alt="HintText bileşeninin numaralı parçaları: 1 Açıklama"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Açıklama.** Tek kısa cümle. Kontrolden önce durur ve hep görünür.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Bağ** | Kontrol onu `aria-describedby` ile gösterir. Ekran okuyucu adı ve rolü söyledikten sonra açıklamayı okur. |
| **Aralık** | Parçanın dış boşluğu yoktur. `Stack gap="xs"` onu addan ve kontrolden hazır alandaki kadar ayırır. |
| **Dar kap** | Kabıyla birlikte daralır, yazısı 15 pikselin altına inmez. |
| **Uzun metin** | Alt satıra iner, kesilmez. İki cümleyi aşan bilgi alanın dışına, `Text` ile yazılır. |
| **Boş hâl** | Yoktur: söyleyecek bir şey yoksa parça konmaz. |
| **Hata hâli** | Rengi değişmez, yerinden kalkmaz. Hatayı kontrolün altındaki `FieldMessage` söyler. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Doldurmadan önce bilinmesi gereken tek şeyi söyler.
- Etiketi yinelemez.
- "Please" ile başlamaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *It stands next to your name.* | *Here you can select the badge that is displayed on your profile.* |
| Yetişkin | *It stands next to the class name.* | *Please select a class badge.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Class badge, group, It stands next to the class name.

- Web’de gerçek bir paragraftır.
- Native’de `aria-describedby` yoktur. Aynı cümleyi kontrolün köküne `accessibilityHint` ile ver; vermezsen okuyucu yazıyı sırası gelince okur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="HintTextExample.tsx" %}
```tsx
import { useState } from 'react';
import { CatIcon, FishIcon, LeafIcon, RocketIcon } from '@tofygo/icons';
import { Avatar, Card, Grid, HintText, Label, Stack, Text } from '@tofygo/react';

const badges = [
  { id: 'rocket', name: 'Rocket', icon: RocketIcon, color: 1 },
  { id: 'cat', name: 'Cat', icon: CatIcon, color: 2 },
  { id: 'leaf', name: 'Leaf', icon: LeafIcon, color: 3 },
  { id: 'fish', name: 'Fish', icon: FishIcon, color: 4 },
] as const;

/** Kendi kontrolün. Web'de köküne aria-describedby="badge-hint", native'de aynı cümleyi accessibilityHint ile ver. */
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
      <HintText id="badge-hint">It stands next to the class name.</HintText>
      <BadgePicker />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="HintTextExample.tsx" %}
```tsx
import { useState } from 'react';
import { CatIcon, FishIcon, LeafIcon, RocketIcon } from '@tofygo/icons';
import { Avatar, Card, Grid, HintText, Label, Stack, Text } from '@tofygo/react-native';

const badges = [
  { id: 'rocket', name: 'Rocket', icon: RocketIcon, color: 1 },
  { id: 'cat', name: 'Cat', icon: CatIcon, color: 2 },
  { id: 'leaf', name: 'Leaf', icon: LeafIcon, color: 3 },
  { id: 'fish', name: 'Fish', icon: FishIcon, color: 4 },
] as const;

/** Kendi kontrolün. Web'de köküne aria-describedby="badge-hint", native'de aynı cümleyi accessibilityHint ile ver. */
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
      <HintText id="badge-hint">It stands next to the class name.</HintText>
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
| `children` (zorunlu) | `TextContent` |  | Doldurmadan önce bilinmesi gereken: "Parents see this color." |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `id` | `string` |  | Kimliği. Kontrol onu `aria-describedby` ile gösterir. |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLParagraphElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<TextStyle>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Label</strong></td><td>Kendi kurduğun alanın adını yazar ve hazır alanların etiketiyle aynı görünür.</td><td><a href="label.md">label.md</a></td><td></td></tr><tr><td><strong>FieldMessage</strong></td><td>Kendi kurduğun alanın altında sonucu ikon ve tek cümleyle söyler.</td><td><a href="field-message.md">field-message.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="text.md">text.md</a></td><td></td></tr></tbody></table>
