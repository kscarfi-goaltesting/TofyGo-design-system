---
description: "Uzun bir listeyi sayfalara böler ve sayfalar arasında gezdirir."
icon: compass
tone: success
keywords:
  - "Pagination"
  - "sayfalama sayfa numarası"
  - "Gezinme"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Pagination

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Gezinme](grup-gezinme.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=pagination--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=pagination--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/pagination--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Yetişkin listesinde bir ekrana sığmayan kayıt vardır: raporlar, kelime listeleri.
- Kişi belli bir sayfaya geri dönmek isteyebilir.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Sırayla geçilen kurulum adımlarında: [Stepper](stepper.md)
- Birkaç kart yana kayacaksa: [Carousel](carousel.md)
- Aynı sayfanın bölümleri arasında geçilecekse: [Tabs](tabs.md)
- Çocuk ekranında. Çocuk listesi kısa tutulur, sayfalara bölünmez

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pagination/after-list-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pagination/after-list-yap.png" alt="Yap: Sayfalar listenin altında."></picture></figure>

{% hint style="success" %}
**Yap.** Sayfalar listenin altında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pagination/after-list-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pagination/after-list-yapma.png" alt="Yapma: Sayfalar listeden önce geliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sayfalar listeden önce geliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi listeyi okuyup bitirdiğinde sıradaki sayfa elinin altında olur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pagination/not-steps-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pagination/not-steps-yap.png" alt="Yap: Kurulumda tek bir devam butonu var."></picture></figure>

{% hint style="success" %}
**Yap.** Kurulumda tek bir devam butonu var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pagination/not-steps-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pagination/not-steps-yapma.png" alt="Yapma: Kurulum adımları sayfa numarasıyla gösteriliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Kurulum adımları sayfa numarasıyla gösteriliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Numaraya basan kişi doldurmadığı adımı atlayabilir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pagination/one-only-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pagination/one-only-yap.png" alt="Yap: Listenin tek bir sayfa çubuğu var."></picture></figure>

{% hint style="success" %}
**Yap.** Listenin tek bir sayfa çubuğu var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pagination/one-only-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pagination/one-only-yapma.png" alt="Yapma: Aynı çubuk üstte de altta da duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Aynı çubuk üstte de altta da duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İki çubuk ekran okuyucuda iki ayrı gezinme bölgesi olarak okunur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pagination/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pagination/parcalar.png" alt="Pagination bileşeninin numaralı parçaları: 1 Önceki, 2 Yer"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Önceki.** İlk sayfada kapalıdır, yerinde durur.
2. **Yer.** Dar kapta bulunulan sayfa ve toplam. Geniş kapta yerine numaralar gelir.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Köşe | Yazı | Ara | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **xs** | 32 px | 12 px | 15 px kalın | 24 px |  |
| **sm** | 40 px | 14 px | 16 px kalın | 16 px |  |
| **md** | 48 px | 16 px | 18 px kalın | 8 px | Yetişkin |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | 600 px altında numaralar yerine "3 / 12" ve iki ok kalır. |
| **Çok sayfa** | Yediden çok sayfada ilk, son ve bulunulan sayfanın çevresi görünür. Buton sayısı değişmez. |
| **Boş hâl** | Tek sayfa varsa ya da liste boşsa hiç çizilmez. |
| **Boylar** | Kutu 32, 40 ya da 48 px’tir. Dokunma alanı hep 48 px’tir ve komşusuyla arasında 8 px kalır. |
| **Yükleme** | Sayfa beklenirken `disabled` verilir. Yer değişmez. |
| **Değer** | Sayfayı uygulama tutar: `page` verir, `onChange` ile yenisini alır. |
| **Uzun metin** | Yoktur: yalnızca sayılar yazar. Binlerce sayfada da buton sayısı değişmez. |
| **Hata hâli** | Sayfa gelemezse uygulama eski sayfayı ve numarasını korur. Nedenini listenin üstündeki `Alert` söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Sayfa değişince** | Seçili zemin eski numaradan yenisine kayar. | `motion.slide` |
| **Zemin numaraya varınca** | Numaranın rengi o anda döner: açık sayı boş kâğıtta kalmaz. | `motion.state` `delay.answer` |
| **Numaraya basınca** | Numara 2 px iner, bırakınca yerine döner. | `motion.press-in` `motion.press-out` |
| **Azaltılmış harekette** | Zemin kaymaz, yeni yerinde belirir. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="pagination.css" %}
```css
/* Sayfa değişince */
.pagination__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

/* Zemin numaraya varınca */
.pagination__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.pagination[data-selected] .pagination__fill {
  opacity: 1;
}

/* Numaraya basınca */
.pagination {
  transition: transform var(--tg-motion-press-out);
}

.pagination:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Sayfa değişince
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>

// Zemin numaraya varınca
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

// Numaraya basınca
<Animated.View
  style={[
    { transform: [{ translateY: pressed ? t.offset.press : 0 }] },
    transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Ad, neyin sayfaları olduğunu söyler.
- Ada "pages" yazma, bileşen kendisi ekler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Reports* | *Page navigation* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Reports: pages, navigation
>
> Page 3, current page, button
>
> Page 4 of 12

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Önceki, numaralar ve sonraki arasında gezer. |
| <kbd>Enter ya da Boşluk</kbd> | O sayfaya gider. Odak basılan butonda kalır. |

- Sayfa değişince yeni yer duyurulur.
- Listenin başına kaydırmak uygulamanın işidir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="PaginationExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, Heading, Pagination, Stack, Text } from '@tofygo/react';

const weeks = ['December 14 to 20', 'December 7 to 13', 'November 30 to December 6', 'November 23 to 29'];

export default function Example() {
  const [page, setPage] = useState(1);
  return (
    <Card>
      <Stack gap="md">
        <Heading level={2} size="card">
          Weekly report
        </Heading>
        <Text>{weeks[page - 1]}</Text>
        <Pagination label="Weekly reports" page={page} pageCount={weeks.length} onChange={setPage} />
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="PaginationExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, Heading, Pagination, Stack, Text } from '@tofygo/react-native';

const weeks = ['December 14 to 20', 'December 7 to 13', 'November 30 to December 6', 'November 23 to 29'];

export default function Example() {
  const [page, setPage] = useState(1);
  return (
    <Card>
      <Stack gap="md">
        <Heading level={2} size="card">
          Weekly report
        </Heading>
        <Text>{weeks[page - 1]}</Text>
        <Pagination label="Weekly reports" page={page} pageCount={weeks.length} onChange={setPage} />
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
| `label` (zorunlu) | `string` |  | Neyin sayfaları: "Reports". |
| `page` (zorunlu) | `number` |  | Bulunulan sayfa, 1'den başlar. |
| `pageCount` (zorunlu) | `number` |  | Toplam sayfa sayısı. Tek sayfada bileşen çizilmez. |
| `onChange` (zorunlu) | `(page: number) => void` |  | Sayfa değişince numarasıyla çalışır. |
| `size` | `'xs' \| 'sm' \| 'md'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |
| `shape` | `'rounded' \| 'pill'` | `markanın seçtiği biçim` | Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir. |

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

<summary>Pagination okur: 19 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `pagination.current-fill` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `pagination.current-text` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `pagination.disabled` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `pagination.gap.xs` | 24 px | `space.md` |
| `pagination.gap.sm` | 16 px | `inner.lg` |
| `pagination.gap.md` | 8 px | `inner.sm` |
| `pagination.pressed` | açık `#e3ddfc`, koyu `#5b4386` | `fill.neutral.pressed` |
| `pagination.radius.xs` | 12 px | `radius.control.xs` |
| `pagination.radius.sm` | 14 px | `radius.control.sm` |
| `pagination.radius.md` | 16 px | `radius.control.md` |
| `pagination.short-width` | 80 px | `ref.size.80` |
| `pagination.size.xs` | 32 px | `size.control.xs` |
| `pagination.size.sm` | 40 px | `size.control.sm` |
| `pagination.size.md` | 48 px | `size.control.md` |
| `pagination.soft` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `pagination.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `pagination.type.xs` | Atkinson Hyperlegible Next 700, 15/1.2 | `type.control.xs` |
| `pagination.type.sm` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `pagination.type.md` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.answer` `fill.disabled` `motion.state`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Table</strong></td><td>Aynı türden kayıtları sütunlarla yan yana gösterir; dar kapta her satır bir kart olur.</td><td><a href="table.md">table.md</a></td><td></td></tr><tr><td><strong>Tabs</strong></td><td>Aynı ekranın bölümleri arasında, ekrandan ayrılmadan geçiş.</td><td><a href="tabs.md">tabs.md</a></td><td></td></tr><tr><td><strong>Stepper</strong></td><td>Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra.</td><td><a href="stepper.md">stepper.md</a></td><td></td></tr><tr><td><strong>Carousel</strong></td><td>Aynı türden birkaç kartı yana dizer; parmakla ya da butonla tek tek gezilir.</td><td><a href="carousel.md">carousel.md</a></td><td></td></tr></tbody></table>
