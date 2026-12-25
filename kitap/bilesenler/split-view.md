---
description: "Solda kayıtların listesi, sağda seçilen kaydın ayrıntısı."
icon: align-left
tone: record
keywords:
  - "SplitView"
  - "bölünmüş görünüm iki sütun liste ayrıntı"
  - "Yazı ve düzen"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SplitView

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=split-view--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=split-view--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 6 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/split-view--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Öğretmen birçok kaydı art arda açar: çocuklar, raporlar, mesajlar.
- Ayrıntıya bakarken listenin görünür kalması işi hızlandırır.
- Aynı ekran telefonda da çalışmalıdır.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Solda uygulamanın sayfaları olacaksa: [SideNavigation](side-navigation.md)
- Ayrıntı bir iki satırsa: [Accordion](accordion.md)
- Kayıtlar yan yana karşılaştırılacaksa: [Grid](grid.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/split-view/mark-the-open-one-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/split-view/mark-the-open-one-yap.png" alt="Yap: Açık olan kayıt listede seçili."></picture></figure>

{% hint style="success" %}
**Yap.** Açık olan kayıt listede seçili.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/split-view/mark-the-open-one-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/split-view/mark-the-open-one-yapma.png" alt="Yapma: Listede hangisinin açık olduğu belli değil."></picture></figure>

{% hint style="danger" %}
**Yapma.** Listede hangisinin açık olduğu belli değil.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Öğretmen kaldığı yeri bulamaz, aynı kaydı ikinci kez açar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/split-view/action-with-detail-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/split-view/action-with-detail-yap.png" alt="Yap: Yazdırma butonu ayrıntının içinde."></picture></figure>

{% hint style="success" %}
**Yap.** Yazdırma butonu ayrıntının içinde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/split-view/action-with-detail-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/split-view/action-with-detail-yapma.png" alt="Yapma: Yazdırma butonu listenin altında."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yazdırma butonu listenin altında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Listenin altındaki buton hangi çocuğun raporunu yazdıracağını söylemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/split-view/short-list-name-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/split-view/short-list-name-yap.png" alt="Yap: Listenin adı kısa: &quot;Class 4B&quot;."></picture></figure>

{% hint style="success" %}
**Yap.** Listenin adı kısa: "Class 4B".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/split-view/short-list-name-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/split-view/short-list-name-yapma.png" alt="Yapma: Listenin adı bir cümle."></picture></figure>

{% hint style="danger" %}
**Yapma.** Listenin adı bir cümle.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Bu ad dar kapta geri butonunda yazar. Uzun ad butonu iki satıra böler.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/split-view/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/split-view/parcalar.png" alt="SplitView bileşeninin numaralı parçaları: 1 Liste, 2 Satır"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Liste.** Seçili satır işaretlidir. Dar kapta önce bu görünür.
2. **Satır.** Hangi kaydın açık olduğunu gösterir.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Tek sütun görünür. `showDetail` hangisi olduğunu söyler; geri butonu listeye döner. |
| **Kırılım** | `sm` liste 600, `md` liste 840 pikselden sonra ayrıntıyla yan yana gelir. Ekrana değil kaba bakılır. |
| **Geri dönünce** | Liste bıraktığı yerdedir. Web’de odak son basılan satıra döner. |
| **Android** | Telefonun geri tuşu da ayrıntıdan listeye döner. |
| **Boş hâl** | Hiçbir kayıt seçilmediyse ayrıntıya bir `EmptyState` konur. |
| **Uzun metin** | Yazı alt satıra iner, sütun uzar. İki sütun sayfayla birlikte kayar, kendi kaydırma çubukları yoktur. |
| **Hata hâli** | Kendi hata hâli yoktur. Yüklenemeyen kaydın yerine ayrıntıya `Alert` konur, liste kullanılır kalır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Dar kapta satıra basınca** | Ayrıntı satırın sonundan kayar ve belirir. | `motion.slide` `motion.fade` |
| **Geri dönünce** | Liste satırın başından kayar ve belirir. | `motion.slide` `motion.fade` |
| **Geniş kapta** | Hareket yoktur; liste de ayrıntı da yerindedir. |  |

{% tabs %}

{% tab title="React" %}

{% code title="split-view.css" %}
```css
/* Dar kapta satıra basınca */
.split-view__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

.split-view__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Geri dönünce */
.split-view__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

.split-view__content {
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

// Dar kapta satıra basınca
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />

// Geri dönünce
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Listenin adı kayıtların adıdır: "Reports".
- Ayrıntının adı açık olan kayıttır: "Deniz".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Raporlar* | *Geri dönmek için basın* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Class 4B, region
>
> Deniz, region
>
> Back to Class 4B, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Listeden ayrıntıya geçer. |
| <kbd>Enter</kbd> | Satırı açar. Dar kapta odak ayrıntıya geçer. |

- Geniş kapta satır seçilince odak listede kalır. Art arda kayıt gezilebilir.
- iOS ve Android’de geri dönünce okuyucunun imleci listenin başına gelir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SplitViewExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, Heading, List, ListItem, SplitView, Text } from '@tofygo/react';

const reports = [
  { id: 'deniz', name: 'Deniz', note: 'Twelve new words this week.' },
  { id: 'ada', name: 'Ada', note: 'Nine new words this week.' },
];

export default function Example() {
  const [picked, setPicked] = useState(reports[0]!);
  const [open, setOpen] = useState(false);
  return (
    <SplitView
      listLabel="Reports"
      detailLabel={picked.name}
      showDetail={open}
      onBack={() => setOpen(false)}
      list={
        <List label="Reports">
          {reports.map((report) => (
            <ListItem
              key={report.id}
              title={report.name}
              selected={report.id === picked.id}
              onPress={() => {
                setPicked(report);
                setOpen(true);
              }}
            />
          ))}
        </List>
      }
      detail={
        <Card>
          <Heading level={2}>{picked.name}</Heading>
          <Text>{picked.note}</Text>
        </Card>
      }
    />
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SplitViewExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, Heading, List, ListItem, SplitView, Text } from '@tofygo/react-native';

const reports = [
  { id: 'deniz', name: 'Deniz', note: 'Twelve new words this week.' },
  { id: 'ada', name: 'Ada', note: 'Nine new words this week.' },
];

export default function Example() {
  const [picked, setPicked] = useState(reports[0]!);
  const [open, setOpen] = useState(false);
  return (
    <SplitView
      listLabel="Reports"
      detailLabel={picked.name}
      showDetail={open}
      onBack={() => setOpen(false)}
      list={
        <List label="Reports">
          {reports.map((report) => (
            <ListItem
              key={report.id}
              title={report.name}
              selected={report.id === picked.id}
              onPress={() => {
                setPicked(report);
                setOpen(true);
              }}
            />
          ))}
        </List>
      }
      detail={
        <Card>
          <Heading level={2}>{picked.name}</Heading>
          <Text>{picked.note}</Text>
        </Card>
      }
    />
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `list` (zorunlu) | `ReactNode` |  | Baştaki sütun, çoğunlukla ListItem satırları. Dar kapta tek başına durur. |
| `detail` (zorunlu) | `ReactNode` |  | Listede seçilen satırın içeriği. Dar kapta listenin yerine geçer, üstünde geri butonu olur. |
| `listLabel` (zorunlu) | `string` |  | Listenin adı. Ekran okuyucu bölgeyi bununla bulur. |
| `detailLabel` (zorunlu) | `string` |  | Ayrıntı sütununun adı. Ekran okuyucu okur. |
| `showDetail` (zorunlu) | `boolean` |  | Dar kapta hangisi görünsün? Geniş kapta ikisi de görünür. |
| `onBack` (zorunlu) | `() => void` |  | Dar kapta ayrıntıdan listeye dönülünce. |
| `listWidth` | `'sm' \| 'md'` | `'sm'` | Listenin genişliği: 280 ya da 360 px. |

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

<summary>SplitView okur: 4 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `split-view.back-gap` | 16 px | `space.sm` |
| `split-view.gap` | 24 px | `space.md` |
| `split-view.list.sm` | 280 px | `ref.size.280` |
| `split-view.list.md` | 360 px | `ref.size.360` |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.fade` `motion.slide` `offset.enter` `size.content.default`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SideNavigation</strong></td><td>iPad ve masaüstünde ekranın solunda duran, ana sayfalar arasında geçiş yapan menü.</td><td><a href="side-navigation.md">side-navigation.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş.</td><td><a href="page-header.md">page-header.md</a></td><td></td></tr><tr><td><strong>Sheet</strong></td><td>Ekranın altından gelen, parmakla aşağı çekilerek kapanan panel.</td><td><a href="sheet.md">sheet.md</a></td><td></td></tr></tbody></table>
