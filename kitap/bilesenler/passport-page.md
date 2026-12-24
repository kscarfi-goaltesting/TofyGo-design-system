---
description: "Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri."
icon: passport
tone: night
keywords:
  - "PassportPage"
  - "Yolculuk"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# PassportPage

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yolculuk](grup-yolculuk.md) | React ve React Native | Çocuk |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=passport-page--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=passport-page--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/passport-page--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Çocuğun pasaport ekranında.
- Yeni kazanılan damga sayfaya basılırken.
- Raporda bitirilen şehirler gösterilirken.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Tek bir damga gösterilecekse: [Stamp](stamp.md)
- Şehirler arası yol gösterilecekse: [JourneyMap](journey-map.md)
- Gelinen günler gösterilecekse: [VisitedDays](visited-days.md)

{% endcolumn %}
{% endcolumns %}

## Yap ve yapma

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/page-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/page-yap.webp" alt="Yap: Damgalar tek bir kâğıt sayfaya basılı."></picture></figure>

{% hint style="success" %}
**Yap.** Damgalar tek bir kâğıt sayfaya basılı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/page-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/page-yapma.webp" alt="Yapma: Her damga kendi kartının içinde."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her damga kendi kartının içinde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kutular pasaportu bir ürün listesine çevirir. Çocuk bir sayfa doldurduğunu görmeli.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/next-few-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/next-few-yap.webp" alt="Yap: Bir iki boş yer bekler."></picture></figure>

{% hint style="success" %}
**Yap.** Bir iki boş yer bekler.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/next-few-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/next-few-yapma.webp" alt="Yapma: Sayfada bir damga ve beş boş yer var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sayfada bir damga ve beş boş yer var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Boş yer bir davettir. Çoğu boş sayfa çocuğa gelmediği yolu gösterir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/one-press-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/one-press-yap.webp" alt="Yap: Yalnızca yeni damga basılır."></picture></figure>

{% hint style="success" %}
**Yap.** Yalnızca yeni damga basılır.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/one-press-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/one-press-yapma.webp" alt="Yapma: Sayfa her açılınca bütün damgalar yeniden basılıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sayfa her açılınca bütün damgalar yeniden basılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Damga bir kez kazanılır. Her açılışta oynayan hareket kazanmanın değerini düşürür.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/parcalar.webp" alt="PassportPage bileşeninin numaralı parçaları: 1 Başlık, 2 Damga, 3 Boş yer"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Başlık.** Sayfanın adı ve damga sayısı.
2. **Damga.** Bitirilen şehir. Elle basılmış gibi eğik ve biraz kaymış durur.
3. **Boş yer.** Sıradaki şehrin yeri. Altında şehrin adı yazar.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Telefon** | İki damga yan yana durur. Sayfa genişledikçe damga sayısı artar. |
| **Damganın yeri** | Sırasından gelir ve hep aynıdır. Yeni şehir eklenince eskiler yerinde kalır. |
| **Dokunma** | `onPressStamp` verilirse basılan damgalar buton olur. Boş yer buton olmaz. |
| **Damga yoksa** | Sayı yerine "No stamps yet. Where first?" yazar. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Şehir bitince** | Damga yukarıdan iner ve basar. Sesi ve titreşimi o anda gelir. | `motion.stamp-press` |
| **Bastığı anda** | Sayfa damgayla birlikte 2 px iner ve geri gelir. Mürekkep halkası açılır. | `motion.stamp-ring` `offset.press` |
| **Ekrana dokununca** | Damga hemen basılmış hâline geçer. |  |

## Metin

- Başlık sayfanın adıdır, en çok üç kelime.
- Damganın notu kısa bir tarih ya da bir isimdir.
- Boş yerin altında yalnızca şehrin adı yazar.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *My passport* | *Your achievements so far* |
| Yetişkin | *Cities finished in May* | *Completion status* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> My passport, region
>
> 3 stamps
>
> London stamp, image
>
> A space for the Tokyo stamp, image

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Dokunulabilen bir sonraki damgaya geçer. |
| <kbd>Enter ya da Boşluk</kbd> | Damgayı açar. |

- Damgalar bir liste olarak okunur, dağınık durmaları okuma sırasını değiştirmez.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="PassportPageExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, PassportPage, Stack } from '@tofygo/react';

export default function Example() {
  const [done, setDone] = useState(false);
  return (
    <Stack gap="lg" align="stretch">
      <PassportPage
        title="My passport"
        stamps={[
          { city: 'istanbul', stamped: true },
          { city: 'london', stamped: done },
          { city: 'tokyo', stamped: false },
        ]}
        newStamp={done ? 'london' : undefined}
      />
      <Button onPress={() => setDone(true)}>Finish London</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="PassportPageExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, PassportPage, Stack } from '@tofygo/react-native';

export default function Example() {
  const [done, setDone] = useState(false);
  return (
    <Stack gap="lg" align="stretch">
      <PassportPage
        title="My passport"
        stamps={[
          { city: 'istanbul', stamped: true },
          { city: 'london', stamped: done },
          { city: 'tokyo', stamped: false },
        ]}
        newStamp={done ? 'london' : undefined}
      />
      <Button onPress={() => setDone(true)}>Finish London</Button>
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
| `title` (zorunlu) | `string` |  | Sayfanın adı, çoğunlukla ülke. |
| `stamps` (zorunlu) | `readonly { city: CityName; stamped: boolean; note?: string \| undefined }[]` |  | Damgalar ve boş yerler. |
| `newStamp` | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  | Az önce kazanılan damga. Gözün önünde basılır. |
| `onPressStamp` | `(city: CityName) => void` |  | Damgaya dokununca. |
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

<summary>PassportPage okur: 9 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `passport-page.column.lg` | 200 px |  |
| `passport-page.column.md` | 128 px |  |
| `passport-page.gap` | 16 px | `space.sm` |
| `passport-page.max-width` | 680 px | `size.content.default` |
| `passport-page.pressed` | açık `#ffe7bf`, koyu `#4a3175` | `tone.paper.paw` |
| `passport-page.radius` | 16 px | `radius.inner` |
| `passport-page.text-gap` | 8 px | `space.xs` |
| `stamp.size.lg` | 160 px |  |
| `stamp.size.md` | 96 px |  |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.stamp-ring` `offset.press` `text.default` `text.soft` `type.helper` `type.helper-strong`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="stamp.md">stamp.md</a></td><td></td></tr><tr><td><strong>JourneyMap</strong></td><td>Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak.</td><td><a href="journey-map.md">journey-map.md</a></td><td></td></tr><tr><td><strong>VisitedDays</strong></td><td>Bu haftanın yedi gününü izlerle, bugüne kadarki toplam günü yazıyla gösterir.</td><td><a href="visited-days.md">visited-days.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr></tbody></table>
