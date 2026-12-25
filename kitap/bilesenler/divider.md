---
description: "Aynı kutudaki iki grubu ince bir çizgiyle ayırır."
icon: align-left
tone: record
keywords:
  - "Divider"
  - "ayırıcı çizgi"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Divider

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=divider--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=divider--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 3 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/divider--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bir kartın içinde konusu değişen iki grubu ayırmak için.
- Yan yana duran iki kısa bilgiyi ayırmak için.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Boşluk iki parçayı zaten ayırıyorsa: [Stack](stack.md)
- Parçalar birbirinden bağımsızsa: [Card](card.md)
- Yeni bir bölüm başlıyorsa: [Heading](heading.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/divider/between-groups-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/divider/between-groups-yap.png" alt="Yap: Çizgi iki grubun arasında, bir kez."></picture></figure>

{% hint style="success" %}
**Yap.** Çizgi iki grubun arasında, bir kez.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/divider/between-groups-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/divider/between-groups-yapma.png" alt="Yapma: Çizgi her satırın arasında."></picture></figure>

{% hint style="danger" %}
**Yapma.** Çizgi her satırın arasında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çizgi çoğalınca hiçbiri bir şey ayırmaz. Kart tabloya benzer ve göz nereden başlayacağını bulamaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/divider/space-between-cards-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/divider/space-between-cards-yap.png" alt="Yap: Kartların arasında yalnızca boşluk var."></picture></figure>

{% hint style="success" %}
**Yap.** Kartların arasında yalnızca boşluk var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/divider/space-between-cards-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/divider/space-between-cards-yapma.png" alt="Yapma: İki kartın arasına çizgi konmuş."></picture></figure>

{% hint style="danger" %}
**Yapma.** İki kartın arasına çizgi konmuş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kartın zemini zaten ayırır. Araya giren çizgi üçüncü bir parça gibi durur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/divider/heading-tells-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/divider/heading-tells-yap.png" alt="Yap: Yeni bölümü başlık söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Yeni bölümü başlık söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/divider/heading-tells-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/divider/heading-tells-yapma.png" alt="Yapma: Yeni bölümü yalnızca çizgi gösteriyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yeni bölümü yalnızca çizgi gösteriyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu çizgiyi atlar. Başlık yoksa bölümün değiştiği duyulmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/divider/line-not-sign-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/divider/line-not-sign-yap.png" alt="Yap: İki bilginin arasında dikey çizgi var."></picture></figure>

{% hint style="success" %}
**Yap.** İki bilginin arasında dikey çizgi var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/divider/line-not-sign-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/divider/line-not-sign-yapma.png" alt="Yapma: Araya klavyeden çubuk işareti yazılmış."></picture></figure>

{% hint style="danger" %}
**Yapma.** Araya klavyeden çubuk işareti yazılmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu işareti "dikey çubuk" diye okur. İşaret yazıyla birlikte alt satıra da kayar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/divider/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/divider/parcalar.png" alt="Divider bileşeninin numaralı parçaları: 1 Çizgi"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Çizgi.** 2 px kalındır, uçları yuvarlaktır. Rengi zemine yakındır, yazıyla yarışmaz.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Yatay çizgi kabın genişliği kadardır, taşmaz. Dikey çizginin iki yanına kısa değer konur: dizi alt satıra inmez. |
| **Uzun metin** | Dikey çizgi dizinin yüksekliğini alır. Yazı iki satıra inince birlikte uzar. |
| **Yönü değişen dizi** | `Stack` geniş kapta yan yana geçse de çizgi dönmez. Böyle bir dizide yalnızca boşluk kullan. |
| **Koyu yüzey** | Rengi durduğu yüzeyin temasına uyar, ayrıca renk verilmez. |
| **Boş hâl** | Yoktur: çizginin bir yanında içerik yoksa çizgi de konmaz. |
| **Hata hâli** | Yoktur: yalnızca ayırır, bir durum anlatmaz. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Çizginin yazısı yoktur. Ortasına "or" gibi bir kelime konmaz.
- Altındaki grubun adını başlık söyler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Words for today* | *More* |
| Yetişkin | *Class reports* | *Other* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> City, Istanbul, Pages, 12

- Çizgi için hiçbir şey söylenmez, yukarıdaki cümlede de yoktur. Klavyeyle üstüne gelinmez.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="DividerExample.tsx" %}
```tsx
import { Card, Divider, Heading, Stack, Text } from '@tofygo/react';

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={3}>The night bus</Heading>
        <Text>A bus takes a new road home.</Text>
        <Divider />
        <Stack direction="horizontal" gap="sm">
          <Text strong>Istanbul</Text>
          <Divider orientation="vertical" />
          <Text strong>12 pages</Text>
        </Stack>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="DividerExample.tsx" %}
```tsx
import { Card, Divider, Heading, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={3}>The night bus</Heading>
        <Text>A bus takes a new road home.</Text>
        <Divider />
        <Stack direction="horizontal" gap="sm">
          <Text strong>Istanbul</Text>
          <Divider orientation="vertical" />
          <Text strong>12 pages</Text>
        </Stack>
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
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | `vertical` yan yana duran parçaların arasına girer, boyunu satırdan alır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLHRElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Divider okur: 3 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `divider.fill` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `divider.radius` | 9999 px | `radius.bar` |
| `divider.thickness` | 2 px | `line-width.divider` |

</details>

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="stack.md">stack.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr><tr><td><strong>Surface</strong></td><td>Markanın tek renkli büyük yüzeyi ve köşesinden taşan dev pati izi.</td><td><a href="surface.md">surface.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="heading.md">heading.md</a></td><td></td></tr></tbody></table>
