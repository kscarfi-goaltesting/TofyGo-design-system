---
description: "Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer."
icon: table
tone: notice
keywords:
  - "DescriptionList"
  - "bilgi listesi ad ve değer ayrıntılar"
  - "Veri ve içerik"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# DescriptionList

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=description-list--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=description-list--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 3 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/description-list--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Profil, sınıf ya da plan bilgisini okutmak için.
- Form gönderilmeden önce yazılanları bir kez göstermek için.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Aynı bilgi birçok kayıt için yan yana karşılaştırılacaksa: [Table](table.md)
- Değerler burada değiştirilecekse: [TextField](text-field.md)
- Satıra dokununca başka sayfa açılacaksa: [ListItem](list-item.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/description-list/empty-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/description-list/empty-yap.png" alt="Yap: Boş değerin yerinde &quot;Not added yet&quot; yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Boş değerin yerinde "Not added yet" yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/description-list/empty-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/description-list/empty-yapma.png" alt="Yapma: Değerin yeri boş ya da tire."></picture></figure>

{% hint style="danger" %}
**Yapma.** Değerin yeri boş ya da tire.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Boşluk hata mı, yükleniyor mu, yok mu anlaşılmaz. Yazı ne olduğunu söyler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/description-list/short-term-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/description-list/short-term-yap.png" alt="Yap: Ad bir iki kelime."></picture></figure>

{% hint style="success" %}
**Yap.** Ad bir iki kelime.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/description-list/short-term-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/description-list/short-term-yapma.png" alt="Yapma: Ad bir cümle."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ad bir cümle.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Göz önce adların sütununu tarar. Uzun ad taramayı okumaya çevirir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/description-list/order-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/description-list/order-yap.png" alt="Yap: En çok aranan bilgi üstte."></picture></figure>

{% hint style="success" %}
**Yap.** En çok aranan bilgi üstte.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/description-list/order-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/description-list/order-yapma.png" alt="Yapma: Bilgiler veritabanı sırasında."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bilgiler veritabanı sırasında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ebeveyn sınıfı ve öğretmeni arar, kayıt numarasını değil.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/description-list/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/description-list/parcalar.png" alt="DescriptionList bileşeninin numaralı parçaları: 1 Ad, 2 Değer"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Ad.** Kısa ve sakin. Değerin ne olduğunu söyler.
2. **Değer.** Yazı, etiket ya da bağlantı olabilir.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Dikey boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- |
| **sm** | 8 px | 15 px |  |
| **md** | 12 px | 18 px | Yetişkin |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Kap 480 px’ten darsa ad üstte, değer altta durur. |
| **Uzun değer** | Alt satıra iner, kesilmez. Uzun e-posta adresi harften bölünür. |
| **Boş hâl** | Değeri olmayan satırda “Not added yet” yazar. Cümleyi `emptyText` değiştirir. |
| **Hata hâli** | Yoktur: yalnızca okunur. Bilgi gelemezse listenin yerine `Alert` konur. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Ad isimdir, iki nokta konmaz.
- Değer birimiyle yazılır: "20 minutes".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Reminder: Weekdays at 17:30* | *NOTIF_TIME: 17.30.00* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Class, Class 4A
>
> School, Not added yet

- Ad ile değer birbirine bağlıdır. Telefonda düz yazılı satır tek durakta okunur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="DescriptionListExample.tsx" %}
```tsx
import { Card, DescriptionList, Heading, Stack } from '@tofygo/react';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs">
        <Heading level={2}>Deniz</Heading>
        <DescriptionList
          items={[
            { id: 'class', term: 'Class', description: 'Class 4A' },
            { id: 'teacher', term: 'Teacher', description: 'Ms. Ada' },
            { id: 'school', term: 'School', description: null },
          ]}
        />
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="DescriptionListExample.tsx" %}
```tsx
import { Card, DescriptionList, Heading, Stack } from '@tofygo/react-native';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs">
        <Heading level={2}>Deniz</Heading>
        <DescriptionList
          items={[
            { id: 'class', term: 'Class', description: 'Class 4A' },
            { id: 'teacher', term: 'Teacher', description: 'Ms. Ada' },
            { id: 'school', term: 'School', description: null },
          ]}
        />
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
| `items` (zorunlu) | `readonly { id: string; term: string; description: ReactNode \| null }[]` |  | `description` yoksa `null` verilir. |
| `emptyText` | `string` |  | Değer yoksa yazılan. Verilmezse "Not added yet". |
| `size` | `'sm' \| 'md'` | `'md'` | `sm` yoğun ekranda: değer de yardımcı yazı boyundadır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLDListElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>DescriptionList okur: 11 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `description-list.divider` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `description-list.gap` | 4 px | `inner.xs` |
| `description-list.padding-block.sm` | 8 px | `inner.sm` |
| `description-list.padding-block.md` | 12 px | `inner.md` |
| `description-list.soft` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `description-list.term` | 200 px | `ref.size.200` |
| `description-list.term-type.sm` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `description-list.term-type.md` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `description-list.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `description-list.type.sm` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `description-list.type.md` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.divider` `size.content.narrow` `space.md`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Table</strong></td><td>Aynı türden kayıtları sütunlarla yan yana gösterir; dar kapta her satır bir kart olur.</td><td><a href="table.md">table.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr></tbody></table>
