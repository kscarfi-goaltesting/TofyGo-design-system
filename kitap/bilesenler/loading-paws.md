---
description: "Ekran gelene kadar sırayla dolan dört parmakla beklendiğini söyler."
icon: hourglass-half
tone: paper
keywords:
  - "LoadingPaws"
  - "yükleniyor bekleme ekranı"
  - "Durum"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# LoadingPaws

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Durum](grup-durum.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=loading-paws--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=loading-paws--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/loading-paws--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bütün ekran ya da bütün kart yoldayken.
- Beklemenin bir saniyeyi geçebileceği yerde.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Gelecek içeriğin biçimi belliyse: [Skeleton](skeleton.md)
- Yalnızca bir buton ya da küçük bir parça bekliyorsa: [Spinner](spinner.md)
- Ne kadarının bittiği sayılabiliyorsa: [ProgressBar](progress-bar.md)
- Bağlantı yoksa: [OfflineState](offline-state.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/loading-paws/no-percent-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/loading-paws/no-percent-yap.webp" alt="Yap: Ne yapıldığı yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Ne yapıldığı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/loading-paws/no-percent-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/loading-paws/no-percent-yapma.webp" alt="Yapma: Yüzde yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yüzde yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yüzde çocuğa bir şey anlatmaz. Takılınca da bekleyişi uzatır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/loading-paws/way-out-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/loading-paws/way-out-yap.webp" alt="Yap: Uzun beklemede çıkış butonu var."></picture></figure>

{% hint style="success" %}
**Yap.** Uzun beklemede çıkış butonu var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/loading-paws/way-out-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/loading-paws/way-out-yapma.webp" alt="Yapma: Uzun beklemede yalnızca &quot;Please wait&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Uzun beklemede yalnızca "Please wait" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sekiz saniye çocuk için uzundur. Elinde bir seçenek yoksa ekranı bozuk sanır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/loading-paws/still-tofy-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/loading-paws/still-tofy-yap.webp" alt="Yap: Tofy valiziyle duruyor, yalnızca parmaklar kıpırdıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Tofy valiziyle duruyor, yalnızca parmaklar kıpırdıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/loading-paws/still-tofy-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/loading-paws/still-tofy-yapma.webp" alt="Yapma: Beklerken Tofy de yürüyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Beklerken Tofy de yürüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekranda tek hareket olur. Yürüyen Tofy beklemeyi eğlenceye çevirir ve uzun gösterir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/loading-paws/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/loading-paws/parcalar.webp" alt="LoadingPaws bileşeninin numaralı parçaları: 1 Tofy, 2 Dört parmak, 3 Cümle, 4 Yardım"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Tofy.** Valiziyle durur, kıpırdamaz. Yalnızca çocuğun tam ekranında bulunur.
2. **Dört parmak.** Sırayla dolar, hepsi dolunca birlikte silinir.
3. **Cümle.** Ne olduğunu bir iki kelimeyle söyler. Verilmezse "Packing…" yazar.
4. **Yardım.** Sekizinci saniyede gelir. Ne yapılabileceğini yazar, altında bir buton olabilir.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Pati | Yazı | Varsayılan |
| --- | --- | --- | --- |
| **md** | 48 px | 22 px kalın Baloo |  |
| **lg** | 128 px | 28 px kalın Baloo | Her ekranda |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boş hâl** | İlk bir saniye hiçbir şey çizilmez. Hızlı gelen ekran göz kırpmadan açılır. |
| **Hata hâli** | Bekleme sekiz saniyeyi geçerse yardım cümlesi ve `action` belirir. Yerleri baştan ayrılır, parmaklar yerinden oynamaz. |
| **Boylar** | `lg` bulunduğu alanı lila yüzeyle kaplar, çocukta valizli Tofy de durur. `md` kartın içindedir ve zemini yoktur. |
| **Buton** | Lila yüzeyde `quiet` buton kullanılır. `secondary` butonun zemini yüzeyle aynı renktir, görünmez. |
| **Geri** | "You can wait or go back" yazıyorsa ekranda gerçekten bir geri yolu olmalı: `action` ya da üstteki geri butonu. |
| **`phase`** | Yalnızca belge ve görsel test içindir: saati beklemeden o anı çizer. Ürün ekranında verilmez. |
| **Dar kap** | Ortalı durur, cümle kalan yere sarılır. Pati küçülmez. |
| **Uzun metin** | Başlık ve yardım cümlesi alt satıra iner, kesilmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Birinci saniyede** | Yüzey ve parmaklar birlikte belirir. | `motion.fade` |
| **Beklerken** | Her parmak sırası gelince kalkar, basar ve dolar. Azaltılmış harekette dolu pati sabit durur. | `motion.loading` `delay.loading-toe` |
| **Sekizinci saniyede** | Yardım cümlesi yerinde belirir. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="loading-paws.css" %}
```css
/* Birinci saniyede */
.loading-paws {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Sekizinci saniyede */
.loading-paws {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% code title="Bileşenle" %}
```tsx
<Spinner label="Loading" />
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { Spinner, animate, fade, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Birinci saniyede
<Animated.View style={animate([fade, t.motion.fade])} />

// Beklerken
<Spinner label="Loading" />

// Sekizinci saniyede
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Cümle yolculuğun diliyle yazılır ve üç noktayla biter.
- Uzun beklemede özür dilenmez, ne yapılabileceği yazılır.
- "Please wait" ve yüzde yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Packing…* | *Loading 42%* |
| Yetişkin | *Making the report…* | *Please wait while we process your request* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Packing…
>
> Packing… Still packing. You can wait or go back.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Yardım geldikten sonra butona gelir. Öncesinde buton atlanır. |

- Bir saniyeden kısa beklemede ekran okuyucu hiç konuşmaz.
- Parmaklar süstür, okunmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="LoadingPawsExample.tsx" %}
```tsx
import { useEffect, useState } from 'react';
import { Button, Heading, LoadingPaws, Stack } from '@tofygo/react';

export default function Example() {
  const [city, setCity] = useState<string>();
  useEffect(() => {
    if (city) return;
    const timer = setTimeout(() => setCity('London'), 4000);
    return () => clearTimeout(timer);
  }, [city]);

  if (!city) return <LoadingPaws action={<Button variant="quiet">Go back</Button>} />;
  return (
    <Stack gap="md" align="start">
      <Heading level={1}>{city}</Heading>
      <Button onPress={() => setCity(undefined)}>Open it again</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="LoadingPawsExample.tsx" %}
```tsx
import { useEffect, useState } from 'react';
import { Button, Heading, LoadingPaws, Stack } from '@tofygo/react-native';

export default function Example() {
  const [city, setCity] = useState<string>();
  useEffect(() => {
    if (city) return;
    const timer = setTimeout(() => setCity('London'), 4000);
    return () => clearTimeout(timer);
  }, [city]);

  if (!city) return <LoadingPaws action={<Button variant="quiet">Go back</Button>} />;
  return (
    <Stack gap="md" align="start">
      <Heading level={1}>{city}</Heading>
      <Button onPress={() => setCity(undefined)}>Open it again</Button>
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
| `title` | `string` |  | Verilmezse "Packing…". |
| `longMessage` | `string` |  | Uzun beklemede görünen cümle. Verilmezse hazır cümle gelir. |
| `action` | `ReactNode` |  | Uzun beklemede görünen buton. |
| `size` | `'md' \| 'lg'` | `'lg'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `phase` | `'loading' \| 'long'` |  | Belge ve görsel test için: saati beklemeden o hâli çizer. Ürün ekranında verilmez. |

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

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>LoadingPaws okur: 4 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `loading-paws.gap` | 24 px | `space.md` |
| `loading-paws.padding` | 32 px | `space.lg` |
| `loading-paws.size` | 128 px |  |
| `spinner.size.lg` | 96 px |  |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.fade`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Spinner</strong></td><td>Bir şey beklenirken pati izinin dört parmağını sırayla doldurur.</td><td><a href="spinner.md">spinner.md</a></td><td></td></tr><tr><td><strong>Skeleton</strong></td><td>İçerik gelene kadar yerini tutan, kıpırdamayan açık lila biçim.</td><td><a href="skeleton.md">skeleton.md</a></td><td></td></tr><tr><td><strong>OfflineState</strong></td><td>Bağlantı olmadığını kimseyi suçlamadan söyler ve yeniden denetir.</td><td><a href="offline-state.md">offline-state.md</a></td><td></td></tr><tr><td><strong>ProgressBar</strong></td><td>Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.</td><td><a href="progress-bar.md">progress-bar.md</a></td><td></td></tr></tbody></table>
