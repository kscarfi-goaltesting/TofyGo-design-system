---
description: "Bir şey beklenirken pati izinin dört parmağını sırayla doldurur."
icon: table
tone: notice
keywords:
  - "Spinner"
  - "yükleniyor bekleme dönen halka"
  - "Veri ve içerik"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Spinner

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=spinner--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=spinner--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/spinner--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bir parça bir saniyeden uzun sürede gelecekse.
- Bir kartın ya da listenin içi beklenirken.
- Ne kadar süreceği bilinmiyorsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Bütün ekran beklenecekse: [LoadingState](loading-state.md)
- Gelecek içeriğin yeri belliyse: [Skeleton](skeleton.md)
- Ne kadarının bittiği biliniyorsa: [ProgressBar](progress-bar.md)
- Bir butonun işi sürüyorsa: [Button](button.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spinner/say-what-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spinner/say-what-yap.png" alt="Yap: Altında ne beklendiği yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Altında ne beklendiği yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spinner/say-what-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spinner/say-what-yapma.png" alt="Yapma: Yalnızca gösterge var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yalnızca gösterge var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yazısız bekleme uzun gelir. Çocuk ekranın durduğunu sanır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spinner/one-at-a-time-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spinner/one-at-a-time-yap.png" alt="Yap: Ekranda tek gösterge."></picture></figure>

{% hint style="success" %}
**Yap.** Ekranda tek gösterge.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spinner/one-at-a-time-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spinner/one-at-a-time-yapma.png" alt="Yapma: Her kartta ayrı gösterge."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her kartta ayrı gösterge.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Aynı anda kıpırdayan üç şey dikkat dağıtır ve hiçbiri bir şey anlatmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spinner/no-percent-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spinner/no-percent-yap.png" alt="Yap: Parmaklar doluyor, sayı yok."></picture></figure>

{% hint style="success" %}
**Yap.** Parmaklar doluyor, sayı yok.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spinner/no-percent-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spinner/no-percent-yapma.png" alt="Yapma: Yanında yüzde yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yanında yüzde yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Süre bilinmiyorsa yüzde uydurmadır. Biliniyorsa çubuk kullanılır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/spinner/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/spinner/parcalar.png" alt="Spinner bileşeninin numaralı parçaları: 1 Pati izi"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Pati izi.** Dört parmak sırayla dolar, yastık boş kalır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Varsayılan |
| --- | --- | --- |
| **sm** | 24 px |  |
| **md** | 48 px | Her ekranda |
| **lg** | 96 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **İlk saniye** | Hiçbir şey görünmez. Kısa bekleme göz kırpması gibi durmasın diye. |
| **Renk** | Butonun içinde yazının rengini alır, boş parmaklar aynı rengin soluğudur. |
| **Boylar** | 24, 48 ve 96 px. En küçüğü buton ve satır içindir. |
| **Dar kap** | Boyu değişmez, dar kapta ezilmez. |
| **Uzun metin** | Yoktur: sözü görünmez, ekran okuyucu söyler. Görünen bir cümle için `LoadingState` kullanılır. |
| **Boş hâl** | Yoktur: beklenen bir şey yoksa konmaz. |
| **Hata hâli** | Kendisi durmaz: iş yarıda kalınca uygulama onu kaldırır. Yerine `Alert` ya da `OfflineState` gelir. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Beklerken** | Parmaklar yarım saniye arayla kalkar, basar ve dolar. Dördü dolunca birlikte boşalır. | `motion.loading` `delay.loading-segment` |
| **Belirirken** | 150 ms’de görünür. | `motion.fade` |
| **Azaltılmış harekette** | Dolu pati durur, yanındaki yazı beklendiğini söyler. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="spinner.css" %}
```css
/* Belirirken */
.spinner {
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

// Beklerken
<Spinner label="Loading" />

// Belirirken
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- `label` ne beklendiğini söyler.
- Yanında aynı yazı varsa boş `label` verilir, iki kez okunmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Packing…* | *Please wait, content is loading* |
| Yetişkin | *Rapor hazırlanıyor* | *Yükleniyor %40* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Loading
>
> Packing…

- Yazı, gösterge göründüğünde bir kez duyurulur.
- Saniyede üçten az parlaklık değişimi vardır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SpinnerExample.tsx" %}
```tsx
import { useEffect, useState } from 'react';
import { Card, Spinner, Stack, Text } from '@tofygo/react';

export default function Example() {
  const [words, setWords] = useState<string[] | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setWords(['apple', 'bread', 'tea']), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card>
      {words ? (
        <Text>{words.join(', ')}</Text>
      ) : (
        <Stack align="center" gap="xs">
          <Spinner label="" />
          <Text>Getting your words…</Text>
        </Stack>
      )}
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SpinnerExample.tsx" %}
```tsx
import { useEffect, useState } from 'react';
import { Card, Spinner, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const [words, setWords] = useState<string[] | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setWords(['apple', 'bread', 'tea']), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card>
      {words ? (
        <Text>{words.join(', ')}</Text>
      ) : (
        <Stack align="center" gap="xs">
          <Spinner label="" />
          <Text>Getting your words…</Text>
        </Stack>
      )}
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
| `label` | `string` |  | Ne beklendiği. Verilmezse "Loading" okunur. Yanında aynı yazı duruyorsa boş dizgi verilir, gösterge süs olur. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 24, 48 ya da 96 px. |
| `delayed` | `boolean` | `true` | İlk saniye görünmez: kısa beklemede ekran titremez. Hemen göstermek için `false`. |
| `tone` | `'default' \| 'inherit'` |  | `inherit` bulunduğu yazının rengini alır. `Button` bunu kullanır. Yalnızca React. |
| `tone` | `'default' \| 'inherit'` |  | `inherit` bulunduğu yazının rengini alır. `Button` bunu kullanır. Yalnızca React Native. |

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

<summary>Spinner okur: 5 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `spinner.empty` | açık `#d7cbf7`, koyu `#5b4386` | `fill.progress.empty` |
| `spinner.full` | açık `#8350da`, koyu `#b596e9` | `fill.progress.full` |
| `spinner.size.sm` | 24 px | `size.icon.sm` |
| `spinner.size.md` | 48 px | `ref.size.48` |
| `spinner.size.lg` | 96 px | `ref.size.96` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.loading-segment` `ease.lift` `ease.press` `ease.settle` `motion.fade` `motion.loading` `opacity.rest` `scale.lifted` `scale.pressed`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>LoadingState</strong></td><td>Ekran gelene kadar sırayla dolan dört parmakla beklendiğini söyler.</td><td><a href="loading-state.md">loading-state.md</a></td><td></td></tr><tr><td><strong>Skeleton</strong></td><td>İçerik gelene kadar yerini tutan, kıpırdamayan açık lila biçim.</td><td><a href="skeleton.md">skeleton.md</a></td><td></td></tr><tr><td><strong>ProgressBar</strong></td><td>Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.</td><td><a href="progress-bar.md">progress-bar.md</a></td><td></td></tr><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="button.md">button.md</a></td><td></td></tr></tbody></table>
