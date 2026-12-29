---
description: "Ekranın, bölümün ya da kartın adı."
icon: align-left
tone: record
keywords:
  - "Heading"
  - "başlık manşet"
  - "title h1 h2 h3 headline"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Heading

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/heading--belge) |

## Ne zaman kullanılır

- Her ekranın en üstünde bir tane.
- Uzun ekranda yeni bir bölüm başlarken.
- Kartın adı için: `card` boyu.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=heading--display&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=heading--display&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Sorunun cümlesiyse: [QuestionHeader](question-header.md)
- Geri butonu ve bir işle birlikte duruyorsa: [PageHeader](page-header.md)
- Öğretilen kelimeyse: [WordCard](word-card.md)
- Yalnızca kalın yazılacak bir cümleyse: [Text](text.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/heading/one-big-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/heading/one-big-yap.png" alt="Doğru: Bir büyük başlık, altında sade yazı."></picture></figure>

{% hint style="success" %}
**Doğru.** Bir büyük başlık, altında sade yazı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/heading/one-big-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/heading/one-big-yapma.png" alt="Yanlış: Üst üste iki büyük başlık."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Üst üste iki büyük başlık.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İkisi de bağırınca göz nereden başlayacağını bilemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/heading/name-not-sentence-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/heading/name-not-sentence-yap.png" alt="Doğru: Başlık kısa bir ad."></picture></figure>

{% hint style="success" %}
**Doğru.** Başlık kısa bir ad.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/heading/name-not-sentence-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/heading/name-not-sentence-yapma.png" alt="Yanlış: Başlık uzun bir cümle."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Başlık uzun bir cümle.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Uzun başlık üç satıra iner, asıl iş ekranın altında kalır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/heading/size-not-level-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/heading/size-not-level-yap.png" alt="Doğru: Küçük görünsün diye `size` değişmiş, düzey sırasında."></picture></figure>

{% hint style="success" %}
**Doğru.** Küçük görünsün diye `size` değişmiş, düzey sırasında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/heading/size-not-level-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/heading/size-not-level-yapma.png" alt="Yanlış: Küçük görünsün diye düzey 2’den 5’e atlanmış."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Küçük görünsün diye düzey 2’den 5’e atlanmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu düzeylerle gezer. Atlanan düzey, eksik bir bölüm var gibi duyulur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/heading/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/heading/parcalar.png" alt="Heading bileşeninin numaralı parçaları: 1 Başlık"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Başlık.** Baloo 2, kalın. Markanın sesi burada duyulur, bu yüzden azdır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Dar kapta | Geniş kapta | Varsayılan |
| --- | --- | --- | --- |
| **display** | 36 px kalın Baloo | 64 px kalın Baloo, yetişkinde 36 px kalın Baloo |  |
| **title** | 28 px kalın Baloo | 44 px kalın Baloo, yetişkinde 28 px kalın Baloo |  |
| **card** | 22 px kalın Baloo | 28 px kalın Baloo, yetişkinde 22 px kalın Baloo |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boy** | Verilmezse düzeyden gelir: 1 `display`, 2 `title`, 3 ve sonrası `card`. |
| **Dar kap** | Yazı kabının genişliğine göre iki basamaktan birini alır. Ekranın başlığı (`display`) 600 px'te, öbür boylar 840 px'te büyür. Ekrana değil, içinde durduğu yere bakar. |
| **Uzun ad** | Satırlar dengeli bölünür, son satırda tek kelime kalmaz. En çok iki satır, 60 karakter hedeflenir. |
| **Boş hâl** | Yoktur: adı olmayan bölüme başlık konmaz. |
| **Hata hâli** | Yoktur: başlık sonuç söylemez. Sonucu `Alert` ya da alanın kendi cümlesi söyler. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Bir addır: "My passport".
- Yalnızca ilk harf ve özel adlar büyük yazılır.
- Sonunda nokta olmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *My passport* | *Here Is Your Travel Passport* |
| Yetişkin | *Bu hafta* | *Haftalık Performans Değerlendirmesi* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> My passport, heading level 1

- Ekranda bir tane birinci düzey başlık olur ve düzey atlanmaz.
- iOS ve Android düzeyi okumaz, yalnızca "heading" der.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="HeadingExample.tsx" %}
```tsx
import { Card, Heading, Stack, Text } from '@tofygo/react';

export default function Example() {
  return (
    <Stack gap="md">
      <Heading level={1}>My passport</Heading>
      <Card>
        <Stack gap="xs">
          <Heading level={2} size="card">
            Istanbul
          </Heading>
          <Text>You learned 12 words here.</Text>
        </Stack>
      </Card>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="HeadingExample.tsx" %}
```tsx
import { Card, Heading, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  return (
    <Stack gap="md">
      <Heading level={1}>My passport</Heading>
      <Card>
        <Stack gap="xs">
          <Heading level={2} size="card">
            Istanbul
          </Heading>
          <Text>You learned 12 words here.</Text>
        </Stack>
      </Card>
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
| `children` (zorunlu) | `ReactNode` |  | Başlığın yazısı. En fazla iki satır, 60 karakter. |
| `level` (zorunlu) | `1 \| 2 \| 3 \| 4 \| 5 \| 6` |  | Sayfadaki sırası. Ekranda bir tane `1` olur, düzey atlanmaz. Ekran okuyucu bununla gezer. |
| `size` | `'display' \| 'title' \| 'card'` | `sizeOf(level)` | Görünen boy. Verilmezse düzeyden gelir: 1 `display`, 2 `title`, 3 ve sonrası `card`. Boy kabın genişliğiyle büyür. |
| `align` | `'start' \| 'center'` |  | Verilmezse satır, dilin yazıldığı yönden başlar. `center` tek başına duran kısa başlık içindir. |
| `lang` | `'en' \| 'tr'` |  | Yazının dili sayfanın dilinden farklıysa verilir. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLHeadingElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<TextStyle>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

Doğrudan okuduğu anlamsal değerler: `type.card.narrow` `type.card.wide` `type.display.narrow` `type.display.wide` `type.title.narrow` `type.title.wide`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="text.md">text.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş; çocuğun ana sayfasında yanında Tofy durur.</td><td><a href="page-header.md">page-header.md</a></td><td></td></tr><tr><td><strong>QuestionHeader</strong></td><td>Soru cümlesi ve onu okuyan dinle butonu.</td><td><a href="question-header.md">question-header.md</a></td><td></td></tr></tbody></table>
