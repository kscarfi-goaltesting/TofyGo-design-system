---
description: "İçindekini belli bir en boy oranında tutan boş çerçeve."
icon: align-left
tone: record
keywords:
  - "AspectRatio"
  - "en boy oranı"
  - "ratio frame 16:9 embed map"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# AspectRatio

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 3 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/aspect-ratio--belge) |

## Ne zaman kullanılır

- Bir harita, video ya da çizim alanı yer kaplamadan önce de aynı boyda duracaksa.
- Yan yana kartların üst parçaları eşit yükseklikte olacaksa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=aspect-ratio--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=aspect-ratio--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- İçinde yalnızca bir görsel varsa: oranı kendisi tutar: [Image](image.md)
- Video konacaksa: çerçevesi hazırdır: [VideoPlayer](video-player.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/aspect-ratio/one-ratio-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/aspect-ratio/one-ratio-yap.png" alt="Doğru: Yan yana kartlar aynı oranda."></picture></figure>

{% hint style="success" %}
**Doğru.** Yan yana kartlar aynı oranda.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/aspect-ratio/one-ratio-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/aspect-ratio/one-ratio-yapma.png" alt="Yanlış: Her kart başka oranda."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Her kart başka oranda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Farklı oranlar satırı dişli gösterir. Göz kartların başlığını aynı çizgide bulamaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/aspect-ratio/fits-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/aspect-ratio/fits-yap.png" alt="Doğru: Kare çizim kare çerçevede."></picture></figure>

{% hint style="success" %}
**Doğru.** Kare çizim kare çerçevede.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/aspect-ratio/fits-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/aspect-ratio/fits-yapma.png" alt="Yanlış: Kare çizim çok geniş bir çerçevede."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kare çizim çok geniş bir çerçevede.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Orana uymayan içerik ya kesilir ya iki yanında boşluk kalır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/aspect-ratio/not-text-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/aspect-ratio/not-text-yap.png" alt="Doğru: Yazı kendi yüksekliğini buluyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Yazı kendi yüksekliğini buluyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/aspect-ratio/not-text-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/aspect-ratio/not-text-yapma.png" alt="Yanlış: Yazı oranlı bir kutuya hapsedilmiş."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yazı oranlı bir kutuya hapsedilmiş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yazı büyütülünce kutuya sığmaz. Kap uzar ama oranın bir anlamı kalmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/aspect-ratio/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/aspect-ratio/parcalar.png" alt="AspectRatio bileşeninin numaralı parçaları: 1 Çerçeve"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Çerçeve.** Genişliği kabından alır, yüksekliği orandan çıkar.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Oran** | On iki hazır oran. Yatay: `5:4`, `4:3`, `3:2`, `16:10`, `16:9`, `2:1`, `21:9`. Dikey: `4:5`, `3:4`, `2:3`, `9:16`. Kare: `1:1`. Varsayılan 4:3, öğretim görsellerinin oranıdır. |
| **Uzun içerik** | Oran en küçük boydur. İçerik sığmazsa kap uzar, hiçbir şey kesilmez. |
| **Dar kap** | Kabının genişliğini alır, yüksekliği orandan gelir. Daralınca birlikte küçülür. |
| **Uzun komşu** | Aynı satırda daha uzun bir kart olsa da uzamaz, oranı aynı kalır. |
| **Boş hâl** | Oran yerini korur, bu yüzden içerik gelmeden de sayfa kaymaz. |
| **Hata hâli** | Yoktur: boş bir çerçevedir. Gelmeyen görseli içindeki `Image` anlatır. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Kendi yazısı yoktur. İçine yazı konacaksa bir iki kelimedir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Istanbul* | *This is a picture of Istanbul* |
| Yetişkin | *No map yet* | *Map content is currently unavailable* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Yalnızca içindeki okunur

- Rolü yoktur, okuma sırasını değiştirmez.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="AspectRatioExample.tsx" %}
```tsx
import { AspectRatio, Stack, Surface, Text } from '@tofygo/react';

export default function Example() {
  return (
    <Stack gap="xs">
      <AspectRatio ratio="16:9">
        <Surface tone="calm" rounded>
          <Text size="word">Istanbul</Text>
        </Surface>
      </AspectRatio>
      <Text tone="soft">Two stops from here.</Text>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="AspectRatioExample.tsx" %}
```tsx
import { AspectRatio, Stack, Surface, Text } from '@tofygo/react-native';

export default function Example() {
  return (
    <Stack gap="xs">
      <AspectRatio ratio="16:9">
        <Surface tone="calm" rounded>
          <Text size="word">Istanbul</Text>
        </Surface>
      </AspectRatio>
      <Text tone="soft">Two stops from here.</Text>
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
| `children` (zorunlu) | `ReactNode` |  | Kutuyu dolduran görsel ya da video. |
| `ratio` | `'1:1' \| '5:4' \| '4:3' \| '3:2' \| '16:10' \| '16:9' \| '2:1' \| '21:9' \| '4:5' \| '3:4' \| '2:3' \| '9:16'` | `'4:3'` | Soru görselinde 4:3. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLDivElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Image</strong></td><td>Yerini baştan ayıran, gelmezse yerine ne olduğunu yazan görsel.</td><td><a href="image.md">image.md</a></td><td></td></tr><tr><td><strong>VideoPlayer</strong></td><td>Kısa bir anlatım videosunu altyazısıyla oynatır.</td><td><a href="video-player.md">video-player.md</a></td><td></td></tr><tr><td><strong>Grid</strong></td><td>Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.</td><td><a href="grid.md">grid.md</a></td><td></td></tr></tbody></table>
