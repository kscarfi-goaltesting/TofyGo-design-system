---
description: "Çocuğun görevlerden topladığı mürekkep damlalarını sayar."
icon: passport
tone: finale
keywords:
  - "InkCounter"
  - "mürekkep sayacı puan"
  - "Yolculuk"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# InkCounter

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yolculuk](grup-yolculuk.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ink-counter--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ink-counter--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 3 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ink-counter--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Ana ekranın ya da pasaportun üstünde toplam mürekkep görünecekse.
- Biten görev yeni damlalar kazandırınca.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Gelinen günler sayılacaksa: [VisitedDays](visited-days.md)
- Bir görevin sonucu gösterilecekse: [TaskStars](task-stars.md)
- Bildirim sayısı gösterilecekse: [Indicator](indicator.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/ink-counter/only-up-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/ink-counter/only-up-yap.png" alt="Yap: Sayaç yalnızca toplamı gösterir."></picture></figure>

{% hint style="success" %}
**Yap.** Sayaç yalnızca toplamı gösterir.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/ink-counter/only-up-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/ink-counter/only-up-yapma.png" alt="Yapma: Yanlış cevapta &quot;2 drops gone&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yanlış cevapta "2 drops gone" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kazanılan geri alınırsa çocuk denemekten çekinir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/ink-counter/no-price-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/ink-counter/no-price-yap.png" alt="Yap: Mürekkep tek başına durur."></picture></figure>

{% hint style="success" %}
**Yap.** Mürekkep tek başına durur.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/ink-counter/no-price-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/ink-counter/no-price-yapma.png" alt="Yapma: Yanında &quot;Buy&quot; butonu var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yanında "Buy" butonu var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Mürekkep para değildir. Satın alma yalnızca ebeveynin ekranındadır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/ink-counter/calm-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/ink-counter/calm-yap.png" alt="Yap: Ekranda tek sayaç var."></picture></figure>

{% hint style="success" %}
**Yap.** Ekranda tek sayaç var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/ink-counter/calm-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/ink-counter/calm-yapma.png" alt="Yapma: Mürekkep, yıldız ve gün sayısı yan yana dizilmiş."></picture></figure>

{% hint style="danger" %}
**Yapma.** Mürekkep, yıldız ve gün sayısı yan yana dizilmiş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Üç sayı birden çocuğa ne yapacağını değil ne biriktirdiğini söyler.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/ink-counter/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/ink-counter/parcalar.png" alt="InkCounter bileşeninin numaralı parçaları: 1 Damla, 2 Sayı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Damla.** Mürekkep ikonu. Yeni damla gelince sayacın üstüne düşer.
2. **Sayı.** Toplam. Yalnızca artar.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yazı | Ara | Varsayılan |
| --- | --- | --- | --- |
| **sm** | 16 px kalın | 4 px |  |
| **md** | 20 px kalın | 8 px | Her ekranda |
| **lg** | 28 px kalın | 8 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Hata hâli** | Uygulama daha küçük bir sayı verirse ekrandaki sayı değişmez, geliştirici uyarılır. |
| **Uzun metin** | Büyük sayı dilin düzeninde yazılır: 1,240 ya da 1.240. Kutusu sayıyla uzar. |
| **Art arda artış** | Sayı her seferinde değişir ama ekran okuyucu 600 ms bekleyip tek cümle söyler. |
| **Dar kap** | Sayı bölünmez ve küçülmez, kutu dar satırda ezilmez. |
| **Boş hâl** | Hiç damla yokken 0 yazar, sayaç yerinde durur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Sayı artınca** | Damla yukarıdan düşer, yayılır ve toparlanır. Mürekkep sesi gelir. | `motion.icon` `scale.lifted` |
| **Aynı anda** | Eski sayı yukarı kayıp söner, yenisi alttan yerine gelir. Sayaç hiç boş kalmaz. | `motion.place` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="ink-counter.css" %}
```css
/* Sayı artınca */
.ink-counter__drop {
  animation: tg-settle var(--tg-motion-icon) backwards;
}

/* Aynı anda */
.ink-counter__value {
  animation:
    tg-rise var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, rise, settleFrom, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Sayı artınca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.icon])} />

// Aynı anda
<Animated.View style={animate([rise(t.offset.enter), t.motion.place], [fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Yanına "score" ya da "points" yazılmaz, adı "ink"tir.
- Kazanım cümlesi kısa ve sayısı bellidir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *3 more ink drops.* | *You earned 3 points!!!* |
| Yetişkin | *24 ink drops this week* | *Score: 24* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> 24 ink drops
>
> 3 more ink drops. 27 in all.

- Ekran açıldığındaki sayı duyurulmaz, yalnızca artış duyurulur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="InkCounterExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, InkCounter, Stack } from '@tofygo/react';

export default function Example() {
  const [drops, setDrops] = useState(24);
  return (
    <Stack gap="lg">
      <Stack direction="horizontal" justify="between" align="center">
        <Heading level={1} size="title">
          London
        </Heading>
        <InkCounter value={drops} />
      </Stack>
      <Button onPress={() => setDrops(drops + 3)}>Finish the task</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="InkCounterExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, InkCounter, Stack } from '@tofygo/react-native';

export default function Example() {
  const [drops, setDrops] = useState(24);
  return (
    <Stack gap="lg">
      <Stack direction="horizontal" justify="between" align="center">
        <Heading level={1} size="title">
          London
        </Heading>
        <InkCounter value={drops} />
      </Stack>
      <Button onPress={() => setDrops(drops + 3)}>Finish the task</Button>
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
| `value` (zorunlu) | `number` |  | Toplam damla. Yalnızca artar. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

<summary>InkCounter okur: 7 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `ink-counter.gap.sm` | 4 px | `inner.xs` |
| `ink-counter.gap.md` | 8 px | `space.xs` |
| `ink-counter.gap.lg` | 8 px | `space.xs` |
| `ink-counter.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `ink-counter.type.sm` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `ink-counter.type.md` | Atkinson Hyperlegible Next 700, 20/1.2 | `type.control.lg` |
| `ink-counter.type.lg` | Atkinson Hyperlegible Next 700, 28/1.2 | `type.number` |

</details>

Doğrudan okuduğu anlamsal değerler: `ease.lift` `ease.press` `ease.settle` `motion.fade` `motion.icon` `motion.place` `offset.enter` `scale.lifted` `scale.rest`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>TaskStars</strong></td><td>Biten bir görevin dört üzerinden kaç yıldız aldığını gösterir.</td><td><a href="task-stars.md">task-stars.md</a></td><td></td></tr><tr><td><strong>VisitedDays</strong></td><td>Bu haftanın yedi gününü izlerle, bugüne kadarki toplam günü yazıyla gösterir.</td><td><a href="visited-days.md">visited-days.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr></tbody></table>
