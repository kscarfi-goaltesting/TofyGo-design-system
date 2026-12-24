---
description: "Birkaç sayıyı yan yana koyup en büyüğünü öne çıkaran yatay çubuklar."
icon: chart-simple
tone: sun
keywords:
  - "ReportBars"
  - "Rapor"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ReportBars

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Rapor](grup-rapor.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=report-bars--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=report-bars--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 6 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/report-bars--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Beceriler, soru türleri ya da günler gibi birkaç şeyin sayısı karşılaştırılırken.
- Raporda en çok neye bakılacağı bir bakışta görünsün diye.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Çocuğun dört becerisi gösteriliyorsa: [PawProgress](paw-progress.md)
- Tek bir işin ne kadarı bittiği gösteriliyorsa: [ProgressBar](progress-bar.md)
- Sekizden çok satır varsa: [Table](table.md)

{% endcolumn %}
{% endcolumns %}

## Yap ve yapma

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/no-verdict-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/no-verdict-yap.webp" alt="Yap: Yalnızca en uzun çubuk koyu."></picture></figure>

{% hint style="success" %}
**Yap.** Yalnızca en uzun çubuk koyu.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/no-verdict-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/no-verdict-yapma.webp" alt="Yapma: Çubukların arasında &quot;best&quot; ve &quot;worst&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Çubukların arasında "best" ve "worst" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Koyu çubuk göze nereye bakacağını söyler. Yargı kelimesi sayının kendisini gölgeler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/say-what-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/say-what-yap.webp" alt="Yap: Neyin sayıldığı yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Neyin sayıldığı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/say-what-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/say-what-yapma.webp" alt="Yapma: Yalnızca &quot;Results&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yalnızca "Results" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** On bir ne kadar iyi? Sayılan şey yazmıyorsa ebeveyn sayıyı not sanır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/no-children-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/no-children-yap.webp" alt="Yap: Satırlar soru türleri."></picture></figure>

{% hint style="success" %}
**Yap.** Satırlar soru türleri.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/no-children-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/no-children-yapma.webp" alt="Yapma: Satırlar çocukların adları."></picture></figure>

{% hint style="danger" %}
**Yapma.** Satırlar çocukların adları.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk adıyla çizilen çubuk bir sıralamadır. Kimse sınıfın sonuncusu olarak görünmemeli.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/parcalar.webp" alt="ReportBars bileşeninin numaralı parçaları: 1 Neyin sayısı, 2 Ad, 3 Çubuk, 4 Sayı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Neyin sayısı.** Çubukların neyi saydığını söyler. Birim burada yazar.
2. **Ad.** Dar kapta çubuğun üstünde, geniş kapta solundadır.
3. **Çubuk.** En uzunu mor ve dolu, kalanı açık ve koyu kenarlıdır.
4. **Sayı.** Çubuğun yanında yazar. Bu yüzden eksen ve ızgara gerekmez.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Ölçek** | En büyük sayı bütün yeri kaplar. `max` verilirse çubuklar ona göre uzar. |
| **Eşitlik** | En büyük sayı iki satırda varsa ikisi de koyu olur. |
| **Sıfır** | İnce bir iz kalır, satır boş görünmez. Bütün sayılar sıfırsa hiçbir çubuk öne çıkmaz. |
| **Sıra** | Satırlar verildiği sırada çizilir. Çoktan aza sıralamak uygulamanın işidir. |
| **Uzun ad** | Alt satıra iner, kesilmez. Çubuklar yine aynı yerden başlar ve aynı ölçekte kalır. |
| **Boylar** | `md` kartın içindir. `lg` çubukları ve aralarını büyütür, sayfanın ana raporunda kullanılır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **İlk açılışta** | Çubuklar 60 ms arayla soldan kayarak bir kez uzar. Azaltılmış harekette yerinde belirir. | `motion.progress` `motion.fade` `delay.bar` |

## Metin

- Başlık sayılan şeyi ve kimin olduğunu söyler.
- Sayı kısa yazılır: "25 min". Kayıp ve yüzde düşüşü yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Minutes this week, Deniz* | *Performance* |
| Yetişkin | *Question types to look at again, Class 4B* | *Weakest areas* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Minutes this week, table
>
> Reading, 25 min

- Web'de gerçek bir tablodur: ekran okuyucu satır satır gezer. Çubuklar süstür, okunmaz.
- iOS ve Android'de her satır tek seferde okunur.
- Gri tonda da ayrılır: en uzun çubuk doludur, kalanı kenarlıdır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ReportBarsExample.tsx" %}
```tsx
import { Card, ReportBars } from '@tofygo/react';

const minutes = { Reading: 25, Listening: 40, Speaking: 10, Writing: 0 };

export default function Example() {
  const items = Object.entries(minutes)
    .map(([label, value]) => ({ id: label, label, value, valueLabel: `${value} min` }))
    .sort((a, b) => b.value - a.value);
  return (
    <Card>
      <ReportBars caption="Minutes this week, Deniz" items={items} />
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ReportBarsExample.tsx" %}
```tsx
import { Card, ReportBars } from '@tofygo/react-native';

const minutes = { Reading: 25, Listening: 40, Speaking: 10, Writing: 0 };

export default function Example() {
  const items = Object.entries(minutes)
    .map(([label, value]) => ({ id: label, label, value, valueLabel: `${value} min` }))
    .sort((a, b) => b.value - a.value);
  return (
    <Card>
      <ReportBars caption="Minutes this week, Deniz" items={items} />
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
| `caption` (zorunlu) | `string` |  | Neyin sayısı: "Minutes this week". |
| `items` (zorunlu) | `readonly { id: string; label: string; value: number; valueLabel?: string \| undefined }[]` |  | Çubuklar: kimlik, ad ve değer. |
| `max` | `number` |  | Çubukların ölçeği. Verilmezse en büyük değer. |
| `loading` | `boolean` |  | Veri beklenirken `true`. Yeri baştan ayrılır, sayfa zıplamaz. |
| `emptyText` | `string` |  | Veri yokken görünen cümle. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

<summary>ReportBars okur: 16 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `report-bars.bar.lg` | 28 px |  |
| `report-bars.bar.md` | 20 px |  |
| `report-bars.bar-radius.lg` | 12 px |  |
| `report-bars.bar-radius.md` | 8 px |  |
| `report-bars.border` | açık `#8066b4`, koyu `#9c86cc` | `chart.rest-border` |
| `report-bars.caption` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `report-bars.caption-gap` | 16 px | `space.sm` |
| `report-bars.fill.first` | açık `#8350da`, koyu `#b596e9` | `chart.first` |
| `report-bars.fill.rest` | açık `#b596e9`, koyu `#5b4386` | `chart.rest` |
| `report-bars.label` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |
| `report-bars.label-gap` | 4 px |  |
| `report-bars.row-gap.lg` | 20 px |  |
| `report-bars.row-gap.md` | 16 px | `space.sm` |
| `report-bars.space` | 16 px | `space.sm` |
| `report-bars.trace` | 8 px |  |
| `report-bars.value` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.bar` `line-width.control` `motion.fade` `motion.progress` `text.default` `text.soft`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ReportCard</strong></td><td>Ebeveyne ya da öğretmene bir konuyu anlatan ve yapılacak tek işle biten rapor kartı.</td><td><a href="report-card.md">report-card.md</a></td><td></td></tr><tr><td><strong>PawProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="paw-progress.md">paw-progress.md</a></td><td></td></tr><tr><td><strong>ProgressBar</strong></td><td>Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.</td><td><a href="progress-bar.md">progress-bar.md</a></td><td></td></tr><tr><td><strong>DescriptionList</strong></td><td>Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer.</td><td><a href="description-list.md">description-list.md</a></td><td></td></tr></tbody></table>
