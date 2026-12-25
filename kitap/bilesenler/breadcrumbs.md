---
description: "Yetişkin ekranında bulunulan sayfanın yolu ve üst sayfalara dönüş."
icon: compass
tone: success
keywords:
  - "Breadcrumbs"
  - "sayfa yolu içerik haritası"
  - "Gezinme"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Breadcrumbs

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Gezinme](grup-gezinme.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=breadcrumbs--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=breadcrumbs--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/breadcrumbs--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Sayfa en az iki düzey derindedir: raporlar, sınıf, çocuk.
- Öğretmen aynı sınıfın öbür çocuklarına sık döner.
- Sayfaya bir e-postadan gelinmiş olabilir.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Tek üst sayfa varsa: [PageHeader](page-header.md)
- Adımlar sırayla yapılıyorsa: [Stepper](stepper.md)
- Çocuk ekranında. Çocuk geri butonunu kullanır: [PageHeader](page-header.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/breadcrumbs/place-not-history-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/breadcrumbs/place-not-history-yap.png" alt="Yap: Yol, sayfanın yerini gösteriyor."></picture></figure>

{% hint style="success" %}
**Yap.** Yol, sayfanın yerini gösteriyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/breadcrumbs/place-not-history-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/breadcrumbs/place-not-history-yapma.png" alt="Yapma: Yol, gezilen sayfaları sıralıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yol, gezilen sayfaları sıralıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Aynı sayfaya herkes başka yoldan gelir. Yol sayfanın yerini söylemezse kimse ona güvenmez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/breadcrumbs/same-names-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/breadcrumbs/same-names-yap.png" alt="Yap: Yoldaki ad ile başlık aynı."></picture></figure>

{% hint style="success" %}
**Yap.** Yoldaki ad ile başlık aynı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/breadcrumbs/same-names-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/breadcrumbs/same-names-yapma.png" alt="Yapma: Yolda &quot;Profile&quot;, başlıkta &quot;Deniz&quot;."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yolda "Profile", başlıkta "Deniz".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Adlar farklıysa öğretmen aynı sayfada olup olmadığını anlamak için durur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/breadcrumbs/not-for-one-level-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/breadcrumbs/not-for-one-level-yap.png" alt="Yap: Tek üst sayfada yalnızca geri butonu."></picture></figure>

{% hint style="success" %}
**Yap.** Tek üst sayfada yalnızca geri butonu.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/breadcrumbs/not-for-one-level-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/breadcrumbs/not-for-one-level-yapma.png" alt="Yapma: Hem yol hem geri butonu."></picture></figure>

{% hint style="danger" %}
**Yapma.** Hem yol hem geri butonu.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İkisi de aynı yere götürür. Biri boşuna yer kaplar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/breadcrumbs/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/breadcrumbs/parcalar.png" alt="Breadcrumbs bileşeninin numaralı parçaları: 1 Üst sayfa, 2 Yol"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Üst sayfa.** Dokununca o sayfaya döner.
2. **Yol.** Dar kapta yalnızca bir üst sayfa görünür.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **sm** | 32 px | 12 px | 8 px | 15 px |  |
| **md** | 40 px | 12 px | 8 px | 18 px | Yetişkin |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Kap 600 pikselden darsa yalnızca bir üst sayfa görünür, başında geri oku vardır. |
| **Uzun yol** | Dörtten çok sayfada ilk sayfa ve son iki sayfa kalır. Üç noktaya basınca hepsi açılır. |
| **Uzun ad** | Kesilmez, alt satıra iner. |
| **İki platformun farkı** | iOS ve Android’de her zaman bir üst sayfaya dönen tek başlıktır. Üstte sayfa yoksa çizilmez. |
| **Adres** | Web’de `href` verilen sayfa gerçek bağlantıdır. İkisi de verilmezse yalnızca yazıdır. |
| **Boş hâl** | Tek sayfa varsa üst sayfa yoktur ve yol çizilmez. |
| **Hata hâli** | Yoktur: yol yalnızca gösterir. Silinmiş bir üst sayfa listeden çıkarılır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Bağlantıya basınca** | Link ile aynı: yazının arkasında bir ton belirir, bırakınca yavaşça silinir. | `motion.press-in` `motion.trace` |

{% tabs %}

{% tab title="React" %}

{% code title="breadcrumbs.css" %}
```css
/* Bağlantıya basınca */
.breadcrumbs__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.breadcrumbs:active .breadcrumbs__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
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

// Bağlantıya basınca
<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Sayfanın başlığıyla aynı ad kullanılır.
- Kısa tutulur: "Class 4B".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Raporlar* | *Raporlar sayfasına dön* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Where you are, navigation, list, 3 items
>
> Class 4B, button
>
> Deniz, current page

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Üst sayfadan üst sayfaya geçer. |
| <kbd>Enter</kbd> | O sayfayı açar. |

- iOS ve Android’de nereye dönüldüğü okunur: "Back to Class 4B, button".
- Üç nokta açılınca odak ilk açılan sayfaya geçer.
- Aralarındaki oklar okunmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="BreadcrumbsExample.tsx" %}
```tsx
import { useState } from 'react';
import { Breadcrumbs, Button, PageHeader, Stack } from '@tofygo/react';

const pages = [
  { id: 'reports', label: 'Reports' },
  { id: 'class', label: 'Class 4B' },
  { id: 'deniz', label: 'Deniz' },
];

export default function Example() {
  const [page, setPage] = useState('deniz');
  const at = pages.findIndex((item) => item.id === page);
  const next = pages[at + 1];
  return (
    <Stack align="stretch">
      {at > 0 && <Breadcrumbs items={pages.slice(0, at + 1)} onPress={setPage} />}
      <PageHeader title={pages[at]?.label ?? ''} />
      {next && (
        <Button variant="secondary" onPress={() => setPage(next.id)}>
          {next.label}
        </Button>
      )}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="BreadcrumbsExample.tsx" %}
```tsx
import { useState } from 'react';
import { Breadcrumbs, Button, PageHeader, Stack } from '@tofygo/react-native';

const pages = [
  { id: 'reports', label: 'Reports' },
  { id: 'class', label: 'Class 4B' },
  { id: 'deniz', label: 'Deniz' },
];

export default function Example() {
  const [page, setPage] = useState('deniz');
  const at = pages.findIndex((item) => item.id === page);
  const next = pages[at + 1];
  return (
    <Stack align="stretch">
      {at > 0 && <Breadcrumbs items={pages.slice(0, at + 1)} onPress={setPage} />}
      <PageHeader title={pages[at]?.label ?? ''} />
      {next && (
        <Button variant="secondary" onPress={() => setPage(next.id)}>
          {next.label}
        </Button>
      )}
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
| `items` (zorunlu) | `readonly { id: string; label: string; href?: string \| undefined }[]` |  | Baştan sona sayfalar. Sonuncusu bulunulan yerdir, bağlantı olmaz. |
| `onPress` | `(id: string) => void` |  | Bir basamağa basılınca kimliğiyle çalışır. |
| `size` | `'sm' \| 'md'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

<summary>Breadcrumbs okur: 16 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `breadcrumbs.arrow` | açık `#5f5180`, koyu `#d7cbf7` | `icon.soft` |
| `breadcrumbs.arrow-size` | 16 px | `ref.size.16` |
| `breadcrumbs.current.sm` | Atkinson Hyperlegible Next 700, 15/1.4 | `type.helper-strong` |
| `breadcrumbs.current.md` | Atkinson Hyperlegible Next 700, 18/1.5 | `type.body-strong` |
| `breadcrumbs.gap` | 4 px | `inner.xs` |
| `breadcrumbs.height.sm` | 32 px | `size.control.xs` |
| `breadcrumbs.height.md` | 40 px | `size.control.sm` |
| `breadcrumbs.padding` | 8 px | `inner.sm` |
| `breadcrumbs.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `breadcrumbs.radius` | 12 px | `radius.control.xs` |
| `breadcrumbs.text.current` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `breadcrumbs.text.link` | açık `#7345c4`, koyu `#d7cbf7` | `text.link` |
| `breadcrumbs.type.sm` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `breadcrumbs.type.md` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |
| `link.underline.default` | 2 px | `ref.size.2` |
| `link.underline.offset` | 4 px | `ref.size.4` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.focus` `size.icon.sm`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş.</td><td><a href="page-header.md">page-header.md</a></td><td></td></tr><tr><td><strong>Stepper</strong></td><td>Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra.</td><td><a href="stepper.md">stepper.md</a></td><td></td></tr><tr><td><strong>Link</strong></td><td>Başka bir sayfaya ya da belgeye götürür.</td><td><a href="link.md">link.md</a></td><td></td></tr><tr><td><strong>SplitView</strong></td><td>Solda kayıtların listesi, sağda seçilen kaydın ayrıntısı.</td><td><a href="split-view.md">split-view.md</a></td><td></td></tr></tbody></table>
