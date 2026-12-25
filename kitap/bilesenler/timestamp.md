---
description: "Bir anı okuyanın saatine göre yazar ve kendisi tazeler."
icon: table
tone: notice
keywords:
  - "Timestamp"
  - "zaman damgası ne kadar önce saat"
  - "Veri ve içerik"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Timestamp

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=timestamp--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=timestamp--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/timestamp--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Son dersin, raporun ya da bildirimin zamanı için.
- Bir adın yanında: "Report sent: 12 minutes ago".
- Tabloda ve listede "ne kadar yeni" sorusuna cevap vermek için.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Olanlar sırasıyla anlatılacaksa: [Timeline](timeline.md)
- Gün seçilecekse: [DatePicker](date-picker.md)
- Çocuğun geldiği günler gösterilecekse: [VisitedDays](visited-days.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timestamp/near-in-words-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timestamp/near-in-words-yap.png" alt="Yap: Yakın an sözle yazılıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Yakın an sözle yazılıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timestamp/near-in-words-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timestamp/near-in-words-yapma.png" alt="Yapma: Her an rakamla yazılıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her an rakamla yazılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ebeveyn "ne kadar oldu" diye bakar. Söz cevabı verir, tarih hesap yaptırır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timestamp/exact-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timestamp/exact-yap.png" alt="Yap: Ödeme günü tam tarihle yazılıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Ödeme günü tam tarihle yazılıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timestamp/exact-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timestamp/exact-yapma.png" alt="Yapma: Ödeme günü göreli yazılıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ödeme günü göreli yazılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kesin gün önemliyse söz yetmez: "Tomorrow" yarın okununca başka günü söyler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timestamp/one-way-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timestamp/one-way-yap.png" alt="Yap: Bir listede bütün anlar aynı düzende."></picture></figure>

{% hint style="success" %}
**Yap.** Bir listede bütün anlar aynı düzende.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timestamp/one-way-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timestamp/one-way-yapma.png" alt="Yapma: Her satır başka düzende."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her satır başka düzende.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Göz satırları karşılaştırır. Düzen değişince önce düzen okunur, sonra zaman.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timestamp/words-around-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timestamp/words-around-yap.png" alt="Yap: Yanında ne olduğu yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Yanında ne olduğu yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timestamp/words-around-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timestamp/words-around-yapma.png" alt="Yapma: Zaman tek başına duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Zaman tek başına duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** "12 minutes ago" ne olduğunu söylemez. Olayın adı yanında durur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timestamp/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timestamp/parcalar.png" alt="Timestamp bileşeninin numaralı parçaları: 1 Yazı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Yazı.** Tek satır söz ya da tarih. Üzerine gelince tam tarih görünür.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yazı | Varsayılan |
| --- | --- | --- |
| **body** | 18 px |  |
| **label** | 18 px kalın |  |
| **helper** | 15 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Göreli yazı** | İlk dakika “Just now”, ilk saat “12 minutes ago” yazar. Sonra “Today, 09:05” ve “Yesterday, 17:40” gelir. |
| **Uzak an** | Bu yılın günü saatiyle yazılır: “Sep 3, 17:40”. Başka yılın gününde yalnızca tarih durur. |
| **Tazelenme** | Göreli yazı dakikada bir yenilenir. Bütün anlar tek saati paylaşır. Sayfa arkadayken saat durur, dönünce yazı hemen yenilenir. |
| **Saat dilimi** | An, okuyanın bulunduğu yerin saatiyle yazılır. ISO metninde saat dilimi bulunmalıdır: `2026-12-24T14:40:00Z`. |
| **Sunucuda çizim** | Sunucu okuyanın saatini bilmez. Orada gün, saat istenirse `14:40 UTC` yazılır. Sayfa açılınca okuyanın saatine geçer. |
| **Boy ve renk** | `size` verilmezse çevresindeki yazının boyunu, `tone` verilmezse rengini alır. Başka bir `Text` içinde ikisi de verilmez. |
| **Dar kap** | Yazı kelime arasından alt satıra iner, kesilmez. |
| **Uzun yazı** | En uzunu tam tarihtir. O da alt satıra iner. |
| **Boş hâl** | Yoktur: an bilinmiyorsa bileşen çizilmez, yerine “No lesson yet” gibi bir söz yazılır. |
| **Hata hâli** | Okunamayan değerin yeri boş kalır, “Invalid Date” yazmaz. Geliştirme sürümünde uyarı çıkar. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Söz bileşenden gelir, uygulama yalnızca olayın adını yazar.
- Olayın adından sonra iki nokta konur ve söz büyük harfle başlar. Cümlenin ortasında `lowercase` verilir.
- Saat her dilde 24 saatlik düzendedir.
- Kalan süre yazılmaz: zaman burada geçmişi anlatır, acele ettirmez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Deniz had a lesson yesterday, 17:40* | *Deniz had a lesson Yesterday, 17:40* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> 12 minutes ago
>
> December 24, 2026, 17:40

- Görünen yazı okunur, tam tarih açıklamasıdır. Bazı okuyucular açıklamayı kendiliğinden söylemez.
- Kesin an önemliyse açıklamaya bırakılmaz, `format="full"` ile yazılır.
- Yazı tazelenince ekran okuyucu haber vermez.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="TimestampExample.tsx" %}
```tsx
import { Card, Heading, Stack, Text, Timestamp } from '@tofygo/react';

const lesson = '2026-12-25T07:12:00Z';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs">
        <Heading level={2}>Deniz</Heading>
        <Text>
          Last lesson: <Timestamp value={lesson} />
        </Text>
        <Text size="helper" tone="soft">
          The report was ready on <Timestamp value="2026-12-20T15:00:00Z" format="full" />.
        </Text>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="TimestampExample.tsx" %}
```tsx
import { Card, Heading, Stack, Text, Timestamp } from '@tofygo/react-native';

const lesson = '2026-12-25T07:12:00Z';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs">
        <Heading level={2}>Deniz</Heading>
        <Text>
          Last lesson: <Timestamp value={lesson} />
        </Text>
        <Text size="helper" tone="soft">
          The report was ready on <Timestamp value="2026-12-20T15:00:00Z" format="full" />.
        </Text>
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
| `value` (zorunlu) | `Date \| number \| string` |  | An: `Date`, milisaniye ya da saat dilimi yazılı ISO metni. |
| `format` | `'relative' \| 'day' \| 'time' \| 'full'` | `'relative'` | `relative` yakını sözle, uzağı tarihle yazar. `day` günü, `time` saati, `full` ikisini birden. |
| `size` | `'body' \| 'label' \| 'helper'` | `içinde durduğu cümlenin boyu` | Tek başına duruyorsa yazının boyu. |
| `lowercase` | `boolean` |  | Cümlenin ortasında küçük harfle başlar: "Last lesson yesterday, 17:40". |
| `tone` | `'default' \| 'soft'` |  | Yazının rengi. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLTimeElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<TextStyle>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Timeline</strong></td><td>Olanları gün gün, en yenisi başta anlatan yol.</td><td><a href="timeline.md">timeline.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="text.md">text.md</a></td><td></td></tr><tr><td><strong>DescriptionList</strong></td><td>Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer.</td><td><a href="description-list.md">description-list.md</a></td><td></td></tr><tr><td><strong>ActivityRow</strong></td><td>Yapılmış tek bir işin satırı: ne, ne zaman ve sonucu kelimeyle.</td><td><a href="activity-row.md">activity-row.md</a></td><td></td></tr></tbody></table>
