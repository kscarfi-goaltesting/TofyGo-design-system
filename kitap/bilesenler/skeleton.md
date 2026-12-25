---
description: "İçerik gelene kadar yerini tutan, kıpırdamayan açık lila biçim."
icon: table
tone: notice
keywords:
  - "Skeleton"
  - "iskelet yükleniyor yer tutucu"
  - "Veri ve içerik"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Skeleton

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=skeleton--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=skeleton--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/skeleton--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Sayfanın düzeni belliyse ve yalnızca bilgisi bekleniyorsa.
- İçerik gelince satırların yer değiştirmesi istenmiyorsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Bütün ekran yükleniyorsa: [LoadingState](loading-state.md)
- Beklenen şey butona basınca başladıysa: butonun kendi `loading` hâli vardır: [Button](button.md)
- Ne kadarının bittiği biliniyorsa: [ProgressBar](progress-bar.md)
- Hiç içerik yoksa: [EmptyState](empty-state.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skeleton/same-shape-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skeleton/same-shape-yap.png" alt="Yap: Biçim gelecek içeriğe benziyor."></picture></figure>

{% hint style="success" %}
**Yap.** Biçim gelecek içeriğe benziyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skeleton/same-shape-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skeleton/same-shape-yapma.png" alt="Yapma: Yerine büyük bir kutu konmuş."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yerine büyük bir kutu konmuş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İçerik gelince satırlar kayarsa çocuk yanlış yere dokunur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skeleton/one-label-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skeleton/one-label-yap.png" alt="Yap: Ekranda bir tanesi &quot;Loading reports&quot; diyor."></picture></figure>

{% hint style="success" %}
**Yap.** Ekranda bir tanesi "Loading reports" diyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skeleton/one-label-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skeleton/one-label-yapma.png" alt="Yapma: Her parça ayrı ayrı &quot;Loading&quot; diyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her parça ayrı ayrı "Loading" diyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu aynı sözü altı kez okur ve sıra asıl içeriğe gelmez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skeleton/known-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skeleton/known-yap.png" alt="Yap: Bilinen başlık hemen görünüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Bilinen başlık hemen görünüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skeleton/known-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skeleton/known-yapma.png" alt="Yapma: Başlık da gri çizgi olmuş."></picture></figure>

{% hint style="danger" %}
**Yapma.** Başlık da gri çizgi olmuş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Uygulamanın zaten bildiği yazı bekletilmez. Çocuk doğru yerde olduğunu ilk anda görür.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skeleton/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skeleton/parcalar.png" alt="Skeleton bileşeninin numaralı parçaları: 1 Blok, 2 Satır"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Blok.** Görselin, işaretin ya da butonun yeri. Köşesi gelecek parçanınkiyle aynıdır.
2. **Satır.** Yazının yeri. Boyu yazının satır yüksekliği kadardır.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Kısa bekleme** | İçerik bir saniyeden önce gelirse ekran okuyucu hiç konuşmaz. |
| **Büyük yazı** | Telefonun yazı ayarı büyükse satırların yeri de büyür. |
| **Parlama** | Yoktur. Kayan ışık dikkat dağıtır ve beklemeyi uzun gösterir. |
| **Dar kap** | Kabını doldurur, satırlar kapla birlikte kısalır. |
| **Uzun metin** | Yoktur: yazı taşımaz. `count` gelecek satır sayısına göre verilir. |
| **Boş hâl** | İçerik boş gelirse kalkar ve yerine `EmptyState` konur. |
| **Hata hâli** | İçerik gelemezse kalkar ve yerine `Alert` konur. Sonsuza kadar beklemez, bunu uygulama yapar. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Bekleme bir saniyeyi geçince** | Yer tutucu yavaşça solup geri gelir: ekran donmamıştır. Üstünden parlama geçmez. | `motion.loading` `skeleton.breath` |
| **İçerik gelince** | İçerik yerinde görünür, hiçbir satır kaymaz. Web’de yer tutucu onun üstünden solar. | `motion.close` |
| **Azaltılmış harekette** | Nefes almaz, sabit durur. |  |

{% tabs %}

{% tab title="React" %}

{% code title="skeleton.css" %}
```css
/* İçerik gelince */
.skeleton[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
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
import { Spinner, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Bekleme bir saniyeyi geçince
<Spinner label="Loading" />

// İçerik gelince
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- `label` neyin geldiğini söyler, "Please wait" demez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Loading your words* | *Please wait...* |
| Yetişkin | *Loading reports* | *Fetching data* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Loading reports

- `label` verilmeyen parçalar ekran okuyucudan gizlidir.
- İçerik gelince odak yerinde kalır, sayfa başa dönmez.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SkeletonExample.tsx" %}
```tsx
import { Card, Heading, List, ListItem, Skeleton, Stack } from '@tofygo/react';

type Book = { id: string; title: string; pages: string };

/** `books` gelene kadar `undefined`. */
export default function Example({ books }: { books?: Book[] }) {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={2}>Books</Heading>
        {books ? (
          <List>
            {books.map((book) => (
              <ListItem key={book.id} title={book.title} description={book.pages} />
            ))}
          </List>
        ) : (
          <Skeleton kind="row" count={3} label="Loading books" />
        )}
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SkeletonExample.tsx" %}
```tsx
import { Card, Heading, List, ListItem, Skeleton, Stack } from '@tofygo/react-native';

type Book = { id: string; title: string; pages: string };

/** `books` gelene kadar `undefined`. */
export default function Example({ books }: { books?: Book[] }) {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={2}>Books</Heading>
        {books ? (
          <List>
            {books.map((book) => (
              <ListItem key={book.id} title={book.title} description={book.pages} />
            ))}
          </List>
        ) : (
          <Skeleton kind="row" count={3} label="Loading books" />
        )}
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
| `kind` | `'text' \| 'heading' \| 'image' \| 'avatar' \| 'button' \| 'row'` | `'text'` | Yerini tuttuğu parça. |
| `count` | `number` | `kind === 'text' ? 3 : 1` | `text` ve `row` için kaç tane. Verilmezse üç satır yazı, bir liste satırı. |
| `label` | `string` |  | Ekranda bir tanesine verilir: "Loading reports". Öbürleri ekran okuyucudan gizlenir. |
| `shape` | `'rounded' \| 'pill'` | `markanın seçtiği biçim` | Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir. |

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

<summary>Skeleton okur: 16 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `avatar.radius.md` | 20 px | `radius.place.md` |
| `avatar.size.md` | 48 px | `ref.size.48` |
| `list-item.description.default` | çocuk Atkinson Hyperlegible Next 400, 18/1.5, yetişkin Atkinson Hyperlegible Next 400, 15/1.4 | `list-item.description.lg` |
| `list-item.gap.default` | çocuk 16 px, yetişkin 12 px | `list-item.gap.lg` |
| `list-item.padding-block.default` | 12 px | `list-item.padding-block.lg` |
| `list-item.row-gap` | 8 px | `space.xs` |
| `list-item.tile.default` | çocuk 40 px, yetişkin 32 px | `list-item.tile.lg` |
| `list-item.tile-radius` | 12 px | `radius.control.xs` |
| `list-item.title.default` | Atkinson Hyperlegible Next 700, 18/1.3 | `list-item.title.lg` |
| `skeleton.breath` | 0.6 | `opacity.waiting` |
| `skeleton.button.default` | çocuk 56 px, yetişkin 48 px | `skeleton.button.lg` |
| `skeleton.button-radius.default` | çocuk 20 px, yetişkin 16 px | `skeleton.button-radius.lg` |
| `skeleton.button-width` | 160 px | `ref.size.160` |
| `skeleton.fill` | açık `#e3ddfc`, koyu `#5b4386` | `fill.neutral.pressed` |
| `skeleton.heading` | 20 px | `ref.size.20` |
| `skeleton.line` | 12 px | `ref.size.12` |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.loading` `radius.bar` `radius.inner` `type.body` `type.card.narrow`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>LoadingState</strong></td><td>Ekran gelene kadar sırayla dolan dört parmakla beklendiğini söyler.</td><td><a href="loading-state.md">loading-state.md</a></td><td></td></tr><tr><td><strong>Spinner</strong></td><td>Bir şey beklenirken pati izinin dört parmağını sırayla doldurur.</td><td><a href="spinner.md">spinner.md</a></td><td></td></tr><tr><td><strong>ProgressBar</strong></td><td>Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.</td><td><a href="progress-bar.md">progress-bar.md</a></td><td></td></tr><tr><td><strong>EmptyState</strong></td><td>Henüz içerik yokken ne olacağını ve ilk adımı gösteren boş ekran.</td><td><a href="empty-state.md">empty-state.md</a></td><td></td></tr></tbody></table>
