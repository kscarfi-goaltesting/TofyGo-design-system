---
description: "Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen."
icon: align-left
tone: record
keywords:
  - "Grid"
  - "ızgara sütun kart düzeni"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Grid

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=grid--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=grid--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/grid--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Kelime kartları, oyunlar ya da pasaport sayfaları gibi eş parçalar dizilecekse.
- Telefonda iki, tablette dört sütun istiyorsan ve kırılım yazmak istemiyorsan.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Parçalar farklı işlerse ve alt alta duracaksa: [Stack](stack.md)
- Satırlarda karşılaştırılacak sayı varsa: [Table](table.md)
- Yalnızca birkaç kelime yan yana duracaksa: [Stack](stack.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/grid/same-shape-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/grid/same-shape-yap.png" alt="Yap: Bütün parçalar aynı türden."></picture></figure>

{% hint style="success" %}
**Yap.** Bütün parçalar aynı türden.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/grid/same-shape-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/grid/same-shape-yapma.png" alt="Yapma: Kart, buton ve yazı aynı ızgarada."></picture></figure>

{% hint style="danger" %}
**Yapma.** Kart, buton ve yazı aynı ızgarada.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Izgara "bunlar birbirinin eşi" der. Farklı parça sırayı bozar ve aranırken atlanır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/grid/breathing-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/grid/breathing-yap.png" alt="Yap: Parça, içindekini rahat gösteriyor."></picture></figure>

{% hint style="success" %}
**Yap.** Parça, içindekini rahat gösteriyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/grid/breathing-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/grid/breathing-yapma.png" alt="Yapma: Kartlar sıkışmış, kelime ikiye bölünmüş."></picture></figure>

{% hint style="danger" %}
**Yapma.** Kartlar sıkışmış, kelime ikiye bölünmüş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Bir sütun fazlası her kartı okunmaz yapar. Önce kelime sığmalı, sonra sütun sayısı.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/grid/left-over-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/grid/left-over-yap.png" alt="Yap: Tek kalan kart sütununda duruyor."></picture></figure>

{% hint style="success" %}
**Yap.** Tek kalan kart sütununda duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/grid/left-over-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/grid/left-over-yapma.png" alt="Yapma: Tek kalan kart bütün satırı kaplıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Tek kalan kart bütün satırı kaplıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Büyüyen kart daha önemliymiş gibi görünür. Oysa yalnızca sona kalmıştır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/grid/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/grid/parcalar.png" alt="Grid bileşeninin numaralı parçaları: 1 Izgara"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Izgara.** Sütun sayısını kendi genişliğinden bulur. Aynı satırdaki kartlar eşit yüksektir.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Sütun sayısı** | `itemWidth` bir parçanın en küçük genişliğidir: 128, 160, 240 ya da 320 px. |
| **Üst sınır** | `maxColumns` geniş ekranda da aşılmaz. |
| **Dar kap** | Parça kabından geniş olamaz. En sonunda tek sütuna iner. |
| **Yükseklik** | Aynı satırdaki kartlar en uzununa eşitlenir. |
| **Uzun metin** | Yazısı uzayan kart satırını uzatır. Aynı satırdaki öbür kartlar da onunla uzar. |
| **Boş hâl** | Parça yoksa yer kaplamaz. Listenin boş olduğunu `EmptyState` söyler. |
| **Hata hâli** | Yoktur: yalnızca dizer. Yüklenemeyen listenin yerine `Alert` konur. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Kendi yazısı yoktur. Üstüne bir başlık konur ve kartlarda aynı bilgi aynı sırada yazılır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Words for today* | *Word grid* |
| Yetişkin | *Your classes* | *All items* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> list, 6 items

- Kartlar bir listeyse web’de `as="ul"` verilir ve her kart bir `li` içine konur.
- Okuma sırası soldan sağa, yukarıdan aşağıya; yazıldığı sıradır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="GridExample.tsx" %}
```tsx
import { Card, Grid, Heading, Stack, Text } from '@tofygo/react';

const words = ['apple', 'bridge', 'camera', 'key', 'map', 'suitcase'];

export default function Example() {
  return (
    <Stack gap="sm">
      <Heading level={2}>Words for today</Heading>
      <Grid itemWidth="xs" maxColumns={4}>
        {words.map((word) => (
          <Card key={word} size="md">
            <Text size="label" align="center">
              {word}
            </Text>
          </Card>
        ))}
      </Grid>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="GridExample.tsx" %}
```tsx
import { Card, Grid, Heading, Stack, Text } from '@tofygo/react-native';

const words = ['apple', 'bridge', 'camera', 'key', 'map', 'suitcase'];

export default function Example() {
  return (
    <Stack gap="sm">
      <Heading level={2}>Words for today</Heading>
      <Grid itemWidth="xs" maxColumns={4}>
        {words.map((word) => (
          <Card key={word} size="md">
            <Text size="label" align="center">
              {word}
            </Text>
          </Card>
        ))}
      </Grid>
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
| `children` (zorunlu) | `ReactNode` |  | Izgaraya dizilen öğeler. |
| `itemWidth` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Bir parçanın en küçük genişliği: 128, 160, 240 ya da 320 px. |
| `maxColumns` | `number` | `Infinity` | Geniş kapta bile bundan fazla sütun olmaz. |
| `gap` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'sm'` | Satırların da sütunların da arasına aynı boşluk girer. |
| `as` | `'div' \| 'section' \| 'ul' \| 'ol'` |  | HTML öğesi. Kartlar bir listeyse `ul`; o zaman her kart bir `li` içinde durur. Yalnızca React. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Grid okur: 4 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `grid.item.xs` | 128 px | `ref.size.128` |
| `grid.item.sm` | 160 px | `ref.size.160` |
| `grid.item.md` | 240 px | `ref.size.240` |
| `grid.item.lg` | 320 px | `ref.size.320` |

</details>

Doğrudan okuduğu anlamsal değerler: `space.2xl` `space.xs` `space.sm` `space.md` `space.lg` `space.xl`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="stack.md">stack.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr><tr><td><strong>Table</strong></td><td>Aynı türden kayıtları sütunlarla yan yana gösterir; dar kapta her satır bir kart olur.</td><td><a href="table.md">table.md</a></td><td></td></tr></tbody></table>
