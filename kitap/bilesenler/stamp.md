---
description: "Biten bir şehrin damgası ve henüz basılmamış damganın yeri."
icon: passport
tone: night
keywords:
  - "Stamp"
  - "Yolculuk"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Stamp

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yolculuk](grup-yolculuk.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=stamp--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=stamp--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/stamp--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Çocuk bir şehri bitirince.
- Pasaportta, haritada ya da raporda bir şehir gösterilirken.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Damgaların tamamı gösterilecekse: [PassportPage](passport-page.md)
- Şehir daha bitmediyse ve ilerleme gösterilecekse: [PawProgress](paw-progress.md)
- Şehrin büyük resmi gerekiyorsa: [CityWindow](city-window.md)

{% endcolumn %}
{% endcolumns %}

## Yap ve yapma

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/tilt-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/tilt-yap.webp" alt="Yap: Damga kendi açısıyla eğik durur."></picture></figure>

{% hint style="success" %}
**Yap.** Damga kendi açısıyla eğik durur.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/tilt-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/tilt-yapma.webp" alt="Yapma: Bütün damgalar aynı açıya çevrilmiş."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bütün damgalar aynı açıya çevrilmiş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Elle basılan iki damga aynı durmaz. Aynı açı onları çıkartmaya çevirir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/empty-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/empty-yap.webp" alt="Yap: Boş yer kesik çizgiyle bekler."></picture></figure>

{% hint style="success" %}
**Yap.** Boş yer kesik çizgiyle bekler.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/empty-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/empty-yapma.webp" alt="Yapma: Boş yerin altında &quot;Missing&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Boş yerin altında "Missing" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Gidilmemiş şehir bir eksik değildir. Çocuk oraya daha gidecek.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/one-new-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/one-new-yap.webp" alt="Yap: Yalnızca yeni kazanılan damga büyük."></picture></figure>

{% hint style="success" %}
**Yap.** Yalnızca yeni kazanılan damga büyük.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/one-new-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/one-new-yapma.webp" alt="Yapma: Ekranda üç büyük damga yan yana."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ekranda üç büyük damga yan yana.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kutlama tek şeyi büyütür. Hepsi büyükse hangisinin yeni olduğu anlaşılmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/parcalar.webp" alt="Stamp bileşeninin numaralı parçaları: 1 Damga, 2 Boş yer"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Damga.** Şehrin marka çizimi. Rengi hiçbir zeminde değişmez.
2. **Boş yer.** Damganın biçiminde kesik çizgi ve soluk bir pati.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Eğim** | Şehrin adından gelir, 4 ile 9 derece arasıdır. Aynı şehir her yerde aynı açıyla durur. |
| **Büyük boy** | 240 px boyda baskının titrek kenarı ve yer yer eksik mürekkebi görünür. |
| **Dar kap** | Damga kabın genişliğine küçülür, oranı bozulmaz. |
| **Yetişkin ekranı** | Damga orada da eğik durur: eğim damganın kendi biçimidir, süs hareketi değil. |
| **Yeniden açılınca** | `animated` yalnızca kazanıldığı anda verilir. Aynı şehir bir daha basılmaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Damga kazanılınca** | Damga yukarıda bekler, hızla iner ve basar. O anda ses ve titreşim gelir. | `motion.stamp-press` `scale.stamp` |
| **Bastıktan sonra** | Kenarından bir mürekkep halkası açılır ve söner. | `motion.stamp-ring` |
| **Ekrana dokununca** | Damga hemen basılmış hâline geçer. |  |

## Metin

- Boş yer için "missing" ya da "locked" yazılmaz.
- Kazanma cümlesi şehrin adıyla başlar.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *London is in your passport.* | *You unlocked a new stamp!!* |
| Yetişkin | *London, finished on 12 March* | *1 achievement earned* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> London stamp, image
>
> A space for the Tokyo stamp, image
>
> London is in your passport.

- Yanında şehrin adı yazıyorsa `decorative` verilir, ad iki kez okunmaz.
- Hareketi azaltan çocukta damga 150 ms içinde belirir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="StampExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, Stack, Stamp } from '@tofygo/react';

export default function Example() {
  const [earned, setEarned] = useState(false);
  return (
    <Stack gap="lg" align="center">
      <Stamp city="london" size="xl" state={earned ? 'stamped' : 'empty'} animated={earned} />
      <Heading level={2} align="center">
        {earned ? 'London is in your passport.' : 'London is almost yours.'}
      </Heading>
      {!earned && <Button onPress={() => setEarned(true)}>Press the stamp</Button>}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="StampExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, Stack, Stamp } from '@tofygo/react-native';

export default function Example() {
  const [earned, setEarned] = useState(false);
  return (
    <Stack gap="lg" align="center">
      <Stamp city="london" size="xl" state={earned ? 'stamped' : 'empty'} animated={earned} />
      <Heading level={2} align="center">
        {earned ? 'London is in your passport.' : 'London is almost yours.'}
      </Heading>
      {!earned && <Button onPress={() => setEarned(true)}>Press the stamp</Button>}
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
| `city` (zorunlu) | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  | Damganın şehri. |
| `state` | `'empty' \| 'stamped'` | `'stamped'` | `empty`: damganın yeri kesik çizgiyle bekler. Basılan damga silinmez. |
| `tilt` | `number` |  | Eğim, −9 ile 9 derece arası. Verilmezse şehre göre sabit bir eğim gelir. |
| `size` | `'md' \| 'lg' \| 'xl'` | `'md'` | 96, 160 ya da 240 px. |
| `animated` | `boolean` |  | Damga gözün önünde basılır. Yalnızca kazanıldığı anda. |
| `decorative` | `boolean` |  | Yanında şehrin adı yazıyorsa `true`. |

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

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Stamp okur: 12 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `stamp.border` | açık `#8066b4`, koyu `#9c86cc` | `border.empty-stamp` |
| `stamp.dash` | 8 px |  |
| `stamp.dash-gap` | 8 px |  |
| `stamp.ink` | açık `#8350da`, koyu `#b596e9` | `icon.ink` |
| `stamp.line.lg` | 3 px | `line-width.selected` |
| `stamp.line.md` | 2 px | `line-width.control` |
| `stamp.line.xl` | 3 px | `line-width.selected` |
| `stamp.paw` | açık `#d7cbf7`, koyu `#5b4386` | `fill.progress.empty` |
| `stamp.ring` | 24 |  |
| `stamp.size.lg` | 160 px |  |
| `stamp.size.md` | 96 px |  |
| `stamp.size.xl` | 240 px |  |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.fade` `motion.stamp-press` `motion.stamp-ring` `scale.pressed` `scale.stamp` `tilt.stamp`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>PassportPage</strong></td><td>Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri.</td><td><a href="passport-page.md">passport-page.md</a></td><td></td></tr><tr><td><strong>JourneyMap</strong></td><td>Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak.</td><td><a href="journey-map.md">journey-map.md</a></td><td></td></tr><tr><td><strong>PawProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="paw-progress.md">paw-progress.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr></tbody></table>
