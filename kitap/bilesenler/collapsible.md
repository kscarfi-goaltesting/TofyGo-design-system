---
description: "İçeriğin devamını yerinde açan tek buton."
icon: table
tone: notice
keywords:
  - "Collapsible"
  - "açılıp kapanan bölüm daha fazla göster"
  - "show more expand details read more"
  - "Veri ve içerik"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Collapsible

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 5 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/collapsible--belge) |

## Ne zaman kullanılır

- Ana içerik kısadır, devamı isteyen içindir.
- Bir metnin yazısı önce dinlensin, sonra okunsun isteniyorsa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=collapsible--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=collapsible--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Birden çok bölüm alt alta geliyorsa: [Accordion](accordion.md)
- Okunması zorunlu bir uyarıysa: [Alert](alert.md)
- Kısa bir açıklamaysa: [Tooltip](tooltip.md)
- Ayrı bir ekran dolduracak kadar uzunsa: [Link](link.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/collapsible/say-what-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/collapsible/say-what-yap.png" alt="Doğru: Buton neyin açılacağını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Buton neyin açılacağını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/collapsible/say-what-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/collapsible/say-what-yapma.png" alt="Yanlış: Buton yalnızca &quot;More&quot; diyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Buton yalnızca "More" diyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucuyla butondan butona geçen biri çevredeki yazıyı duymaz. Buton tek başına anlaşılmalı.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/collapsible/optional-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/collapsible/optional-yap.png" alt="Doğru: Gizlenen parça isteğe bağlı bir ayrıntı."></picture></figure>

{% hint style="success" %}
**Doğru.** Gizlenen parça isteğe bağlı bir ayrıntı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/collapsible/optional-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/collapsible/optional-yapma.png" alt="Yanlış: Yapılacak iş kapalı parçanın içinde."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yapılacak iş kapalı parçanın içinde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kapalı içerik görülmeden geçilir. Gereken bilgi ve ana iş her zaman ekrandadır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/collapsible/one-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/collapsible/one-yap.png" alt="Doğru: Ekranda bir tane var."></picture></figure>

{% hint style="success" %}
**Doğru.** Ekranda bir tane var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/collapsible/one-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/collapsible/one-yapma.png" alt="Yanlış: Üst üste dört tane var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Üst üste dört tane var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Dört ayrı buton bir liste gibi durmaz. Accordion onları çizgiyle ayırır ve aynı hizaya koyar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/collapsible/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/collapsible/parcalar.png" alt="Collapsible bileşeninin numaralı parçaları: 1 Buton, 2 Ok, 3 İçerik"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Buton.** Ne olacağını söyler: "Show the text", açıkken "Hide the text".
2. **Ok.** Kapalıyken aşağıyı, açıkken yukarıyı gösterir.
3. **İçerik.** Butonun hemen altında açılır, altındakileri aşağı iter.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Yer** | İçerik butonun altında açılır. Sayfa kaymaz, odak butonda kalır. |
| **Arama** | Kapalı yazı tarayıcının sayfada aramasıyla bulunur ve kendiliğinden açılır. |
| **Kapanınca** | İçine yazılan silinmez, yeniden açılınca yerindedir. Native’de içerik ilk açılana kadar kurulmaz. |
| **Formun içinde** | Kapalı bölümde hatalı alan varsa form bölümü kendisi açar. |
| **Dar kap** | Kabını doldurur. Butonun yazısı alt satıra iner, ok yerinde kalır. |
| **Uzun metin** | İçerik ne kadar uzunsa o kadar açılır, sayfa birlikte uzar. Butonun kelimesi bölünmez, sığana kadar küçülür. |
| **Boş hâl** | Yoktur: devamı olmayan içeriğe buton konmaz. |
| **Hata hâli** | Kendi hata hâli yoktur. Gelemeyen içeriğin yerine içine `Alert` konur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca** | Ok yukarı döner, içerik belirir. Yükseklik canlanmaz. | `motion.open` `motion.fade` |
| **Azaltılmış harekette** | Ok doğrudan döner, içerik yine belirir. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="collapsible.css" %}
```css
/* Açılınca */
.collapsible__arrow {
  transition: transform var(--tg-motion-open);
}

.collapsible[data-open] .collapsible__arrow {
  transform: rotate(180deg);
}

.collapsible__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Azaltılmış harekette */
.collapsible {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Açılınca
<Animated.View
  style={[
    { transform: [{ rotate: open ? '180deg' : '0deg' }] },
    transition(t.motion.open, 'transform'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />

// Azaltılmış harekette
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Bir fiille başlar: "Show the words".
- Açık hâlin yazısı aynı şeyi tersine söyler: "Hide the words".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Show the words* | *Click here for more* |
| Yetişkin | *Bu sayı nasıl hesaplanıyor?* | *Detaylar* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Show the text, button, collapsed
>
> Hide the text, button, expanded

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter ya da Boşluk</kbd> | Açar ve kapatır. |
| <kbd>Tab</kbd> | Açıksa içeriğe geçer, kapalıysa içeriği atlar. |

- İçerik adını butondan alan bir gruptur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="CollapsibleExample.tsx" %}
```tsx
import { Card, Collapsible, Heading, Stack, Text } from '@tofygo/react';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs">
        <Heading level={3}>A long way home</Heading>
        <Text>Listen first. Then read along.</Text>
        <Collapsible label="Show the text" openLabel="Hide the text">
          The train left at nine. Deniz had a small suitcase. The map was in it.
        </Collapsible>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="CollapsibleExample.tsx" %}
```tsx
import { Card, Collapsible, Heading, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs">
        <Heading level={3}>A long way home</Heading>
        <Text>Listen first. Then read along.</Text>
        <Collapsible label="Show the text" openLabel="Hide the text">
          The train left at nine. Deniz had a small suitcase. The map was in it.
        </Collapsible>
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
| `label` (zorunlu) | `string` |  | Kapalıyken butonun yazısı. |
| `children` (zorunlu) | `ReactNode` |  | Açılınca görünen içerik. |
| `openLabel` | `string` | `label` | Açıkken butonun yazısı. Verilmezse aynı kalır. |
| `open` | `boolean` |  | Açık mı? Verilirse siz yönetirsiniz. |
| `defaultOpen` | `boolean` |  | İlk hâli açık olsun mu? Sonrasını bileşen kendisi yönetir. |
| `onOpenChange` | `(open: boolean) => void` |  | Açılınca `true`, kapanınca `false` ile çalışır. |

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

<summary>Collapsible okur: 7 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `collapsible.bleed` | 12 px | `inner.md` |
| `collapsible.gap` | 4 px | `inner.xs` |
| `collapsible.height` | 48 px | `size.touch` |
| `collapsible.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `collapsible.radius` | 12 px | `radius.control.xs` |
| `collapsible.text` | açık `#7345c4`, koyu `#d7cbf7` | `text.link` |
| `collapsible.type` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |

</details>

Doğrudan okuduğu anlamsal değerler: `size.icon.sm` `space.xs`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Accordion</strong></td><td>Başlıkları alt alta duran, istenen bölümü yerinde açılan içerik.</td><td><a href="accordion.md">accordion.md</a></td><td></td></tr><tr><td><strong>Tooltip</strong></td><td>Bir butona bağlı, bir cümlelik açıklama.</td><td><a href="tooltip.md">tooltip.md</a></td><td></td></tr><tr><td><strong>Alert</strong></td><td>Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır.</td><td><a href="alert.md">alert.md</a></td><td></td></tr></tbody></table>
