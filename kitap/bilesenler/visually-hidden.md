---
description: "Ekranda görünmeyen, yalnızca ekran okuyucunun okuduğu yazı."
icon: align-left
tone: paper
keywords:
  - "VisuallyHidden"
  - "gizli yazı ekran okuyucu"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# VisuallyHidden

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=visually-hidden--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=visually-hidden--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 3 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/visually-hidden--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Anlam yalnızca çizimle veriliyorsa: üç yıldız, dolan pati.
- Ekranda olan bir değişiklik söylenecekse: "2 words found".
- Bir bölümün başlığı ekranda gereksizse ama okuyucuya yol gösterecekse.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Yazı herkese gerekliyse: [Text](text.md)
- İkonun adıysa: ikonun kendi `label` prop’u vardır: [Icon](icon.md)
- Butonun adıysa: `label` prop’u vardır: [IconButton](icon-button.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visually-hidden/same-news-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visually-hidden/same-news-yap.webp" alt="Yap: Gören de duyan da üç yıldızı biliyor."></picture></figure>

{% hint style="success" %}
**Yap.** Gören de duyan da üç yıldızı biliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visually-hidden/same-news-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visually-hidden/same-news-yapma.webp" alt="Yapma: Bilgi yalnızca ekran okuyucuya veriliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bilgi yalnızca ekran okuyucuya veriliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Gizli yazı görünenin karşılığıdır. Gören çocuğun bilmediği bir şeyi söylüyorsa o yazı ekranda olmalıdır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visually-hidden/no-repeat-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visually-hidden/no-repeat-yap.webp" alt="Yap: Ekranda yazanı yinelemiyor."></picture></figure>

{% hint style="success" %}
**Yap.** Ekranda yazanı yinelemiyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visually-hidden/no-repeat-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visually-hidden/no-repeat-yapma.webp" alt="Yapma: Ekrandaki yazı bir kez de gizli yazılmış."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ekrandaki yazı bir kez de gizli yazılmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu aynı cümleyi iki kez okur ve çocuk ikinci bir şey var sanır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visually-hidden/no-hint-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visually-hidden/no-hint-yap.webp" alt="Yap: Ne olduğunu söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Ne olduğunu söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visually-hidden/no-hint-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visually-hidden/no-hint-yapma.webp" alt="Yapma: Nereye basılacağını anlatıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Nereye basılacağını anlatıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu butona nasıl basılacağını zaten söyler. Uzun yönerge asıl bilgiyi geciktirir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visually-hidden/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visually-hidden/parcalar.webp" alt="VisuallyHidden bileşeninin numaralı parçaları: 1 Yazı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Yazı.** 1 px yer tutar ve kırpılır. Komşusunu itmez, sayfayı taşırmaz.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **`live`** | Yazı değişince okunur. `polite` sırasını bekler, `assertive` sözü keser. |
| **İlk çizim** | Bölge baştan ekranda durur, yazısı sonradan değişir. Yazısıyla birlikte eklenen bölge söylenmez. |
| **Dar kap** | Yoktur: yazı görünmez ve yer kaplamaz. |
| **Uzun metin** | Tamamı okunur. Uzun açıklama dinleyeni yorar, bir iki cümlede bitirin. |
| **Boş hâl** | Boş bölge susar. `live` bölge baştan boş durabilir, yazısı gelince okunur. |
| **Hata hâli** | Hatayı göstermek için kullanılmaz. Ekran okuyucuya söylenen hata ekranda da yazmalıdır. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Ekranda yazsaydı nasıl yazılacaksa öyle yazılır.
- Sayı ve birim birlikte söylenir: "3 stars".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *3 stars* | *Star icon star icon star icon* |
| Yetişkin | *Report updated* | *Success* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> 3 stars

- Odak alan bir öğe bunun içine konmaz: odak görünmez bir yere gider.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="VisuallyHiddenExample.tsx" %}
```tsx
import { StarIcon } from '@tofygo/icons';
import { Icon, Stack, VisuallyHidden } from '@tofygo/react';

export default function Example({ stars = 3 }: { stars?: number }) {
  return (
    <Stack direction="horizontal" gap="xs">
      {Array.from({ length: stars }, (_, index) => (
        <Icon key={index} icon={StarIcon} tone="primary" />
      ))}
      <VisuallyHidden>{`${stars} stars`}</VisuallyHidden>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="VisuallyHiddenExample.tsx" %}
```tsx
import { StarIcon } from '@tofygo/icons';
import { Icon, Stack, VisuallyHidden } from '@tofygo/react-native';

export default function Example({ stars = 3 }: { stars?: number }) {
  return (
    <Stack direction="horizontal" gap="xs">
      {Array.from({ length: stars }, (_, index) => (
        <Icon key={index} icon={StarIcon} tone="primary" />
      ))}
      <VisuallyHidden>{`${stars} stars`}</VisuallyHidden>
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
| `children` (zorunlu) | `ReactNode` |  | Yalnızca ekran okuyucunun okuduğu yazı. |
| `live` | `'off' \| 'polite' \| 'assertive'` | `'off'` | Değiştikçe okunsun mu? `polite` sözün bitmesini bekler. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLSpanElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="text.md">text.md</a></td><td></td></tr><tr><td><strong>Icon</strong></td><td>Bir işi, bir nesneyi ya da bir durumu tek bakışta anlatan küçük çizim.</td><td><a href="icon.md">icon.md</a></td><td></td></tr><tr><td><strong>SkipLink</strong></td><td>Klavyeyle gelen kişiyi menüyü atlayıp doğrudan içeriğe götüren, yalnızca web’de bulunan bağlantı.</td><td><a href="skip-link.md">skip-link.md</a></td><td></td></tr></tbody></table>
