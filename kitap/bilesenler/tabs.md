---
description: "Aynı ekranın bölümleri arasında, ekrandan ayrılmadan geçiş."
icon: compass
tone: success
keywords:
  - "Tabs"
  - "sekme sekmeler"
  - "Gezinme"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Tabs

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Gezinme](grup-gezinme.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=tabs--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=tabs--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 7 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/tabs--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bölümler aynı konunun farklı yanlarıdır: damgalar, kelimeler, günler.
- Okuyan bölümler arasında gidip gelir.
- Her seferinde bir bölüm yeter.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Uygulamanın ana ekranları arasında geçilecekse: [NavigationBar](navigation-bar.md)
- Aynı içeriğin görünüşü değişecekse: [SegmentedControl](segmented-control.md)
- Bölümler karşılaştırılacaksa: [Grid](grid.md)
- Adımlar sırayla yapılacaksa: [Stepper](stepper.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tabs/same-level-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tabs/same-level-yap.png" alt="Yap: Üçü de pasaportun parçası."></picture></figure>

{% hint style="success" %}
**Yap.** Üçü de pasaportun parçası.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tabs/same-level-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tabs/same-level-yapma.png" alt="Yapma: Pasaportun yanında ayarlar duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Pasaportun yanında ayarlar duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sekme aynı şeyin başka bir yanını açar. Başka bir yere giden şey gezinme çubuğundadır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tabs/short-names-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tabs/short-names-yap.png" alt="Yap: Sekmeler tek kelime."></picture></figure>

{% hint style="success" %}
**Yap.** Sekmeler tek kelime.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tabs/short-names-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tabs/short-names-yapma.png" alt="Yapma: Sekmeler cümle gibi."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sekmeler cümle gibi.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Uzun ad satırı kaydırır, sağdaki sekme görünmez olur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tabs/no-hidden-work-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tabs/no-hidden-work-yap.png" alt="Yap: Ana buton panelin altında, her sekmede yerinde."></picture></figure>

{% hint style="success" %}
**Yap.** Ana buton panelin altında, her sekmede yerinde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tabs/no-hidden-work-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tabs/no-hidden-work-yapma.png" alt="Yapma: Yazdır butonu yalnızca son sekmede."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yazdır butonu yalnızca son sekmede.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Görünmeyen sekmedeki iş yapılmadan kalır. Herkesi ilgilendiren iş sekmenin dışındadır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tabs/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tabs/parcalar.png" alt="Tabs bileşeninin numaralı parçaları: 1 Sekme, 2 İkon, 3 İşaret, 4 Panel"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Sekme.** Bir ya da iki kelimelik ad.
2. **İkon.** İsteğe bağlı. Varsa bütün sekmelerde vardır.
3. **İşaret.** Seçili sekmenin altına kayar.
4. **Panel.** Seçili bölümün içeriği.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **sm** | 40 px | 12 px | 12 px | 16 px kalın |  |
| **md** | 48 px | 12 px | 16 px | 18 px kalın | Her ekranda |
| **lg** | 56 px | 12 px | 16 px | 20 px kalın |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Sığmayan sekme gizlenmez, satır parmakla kayar. Seçilen sekme ortaya gelir. |
| **Paneller** | Bir panel ilk açılışta kurulur. Sonra gizlenir ama yazılan ve seçilenler durur. |
| **Odak** | Panel değişince odak sekmede kalır, içeriğe atlamaz. |
| **Boylar** | `sm`, `md` ve `lg`, aynı boydaki butonla aynı yüksekliktedir. |
| **Uzun metin** | Sekmenin adı bölünmez, satır kayar. Panelin yazısı alt satıra iner ve sayfa uzar. |
| **Boş hâl** | Bir sekme her zaman seçilidir. İçeriği olmayan panele `EmptyState` konur, sekme kalkmaz. |
| **Hata hâli** | Sekmenin hata hâli yoktur. Yüklenemeyen panelin içine `Alert` konur, öbür sekmeler çalışır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Sekme değişince** | İşaret yeni sekmeye kayar, yazı koyulaşır, içerik belirir. | `motion.slide` `motion.fade` |
| **Basınca** | Sekme bir ton koyulaşır. | `motion.press-in` `motion.trace` |
| **Azaltılmış harekette** | İşaret kaymaz, yeni yerinde belirir. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="tabs.css" %}
```css
/* Sekme değişince */
.tabs__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

.tabs__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Basınca */
.tabs__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.tabs:active .tabs__tone {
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
import { animate, fade, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Sekme değişince
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />

// Basınca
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

- Bir addır, fiil değil: "Words".
- En çok iki kelime.
- Sayı gerekiyorsa içerikte yazar.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Stamps* | *See all my stamps* |
| Yetişkin | *Bu hafta* | *Son yedi günün sonuçları* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> My passport, tab list
>
> Words, tab, selected, 2 of 3
>
> Words, tab panel

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Seçili sekmeye, oradan panele geçer. |
| <kbd>Sol ve sağ ok</kbd> | Komşu sekmeyi seçer, kapalı olanı atlar. |
| <kbd>Home ve End</kbd> | İlk ve son sekmeyi seçer. |

- Panelde basılacak bir şey yoksa panelin kendisi odak alır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="TabsExample.tsx" %}
```tsx
import { Card, DescriptionList, Tabs, Text } from '@tofygo/react';

export default function Example() {
  return (
    <Card>
      <Tabs
        label="My passport"
        tabs={[
          { id: 'stamps', label: 'Stamps', content: <Text>Istanbul and London are in your passport.</Text> },
          { id: 'words', label: 'Words', content: <Text>You know 12 words from Istanbul.</Text> },
          { id: 'days', label: 'Days', content: <DescriptionList items={[{ id: 'road', term: 'On the road', description: '23 days' }]} /> },
        ]}
      />
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="TabsExample.tsx" %}
```tsx
import { Card, DescriptionList, Tabs, Text } from '@tofygo/react-native';

export default function Example() {
  return (
    <Card>
      <Tabs
        label="My passport"
        tabs={[
          { id: 'stamps', label: 'Stamps', content: <Text>Istanbul and London are in your passport.</Text> },
          { id: 'words', label: 'Words', content: <Text>You know 12 words from Istanbul.</Text> },
          { id: 'days', label: 'Days', content: <DescriptionList items={[{ id: 'road', term: 'On the road', description: '23 days' }]} /> },
        ]}
      />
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
| `label` (zorunlu) | `string` |  | Sekmelerin adı: "City skills". |
| `tabs` (zorunlu) | `readonly TabItem[]` |  | Adları ve panelleri. İçeriği görülen sekme bellekte kalır, dönünce yeri kaybolmaz. |
| `value` | `string` |  | Açık sekmenin kimliği. Verilirse siz yönetirsiniz. |
| `defaultValue` | `string` |  | İlk açılan sekme. Verilmezse birincisi. |
| `onChange` | `(id: string) => void` |  | Sekme değişince kimliğiyle çalışır. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `shape` | `'rounded' \| 'pill'` | `markanın seçtiği biçim` | Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir. |

### TabItem

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Sekmenin adı. |
| `icon` | `IconData` |  | Adın yanındaki ikon. |
| `content` (zorunlu) | `ReactNode` |  | Sekme açılınca görünen içerik. |
| `disabled` | `boolean` |  | Şimdilik açılamaz. |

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

<summary>Tabs okur: 25 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `tabs.gap` | 8 px | `inner.sm` |
| `tabs.height.sm` | 40 px | `size.control.sm` |
| `tabs.height.md` | 48 px | `size.control.md` |
| `tabs.height.lg` | 56 px | `size.control.lg` |
| `tabs.icon.default` | açık `#5f5180`, koyu `#d7cbf7` | `icon.soft` |
| `tabs.icon.selected` | açık `#8350da`, koyu `#b596e9` | `icon.primary` |
| `tabs.line` | 2 px | `line-width.divider` |
| `tabs.line-color` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `tabs.mark` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `tabs.mark-height` | 4 px | `ref.size.4` |
| `tabs.mark-inset` | 8 px | `inner.sm` |
| `tabs.padding.sm` | 12 px | `inner.md` |
| `tabs.padding.md` | 16 px | `space.sm` |
| `tabs.padding.lg` | 16 px | `space.sm` |
| `tabs.panel-gap` | 24 px | `space.md` |
| `tabs.pill.fill` | açık `#e3ddfc`, koyu `#4a3175` | `fill.primary.subtle` |
| `tabs.pill.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-primary-subtle` |
| `tabs.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `tabs.radius` | 12 px | `radius.control.xs` |
| `tabs.text.default` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `tabs.text.disabled` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `tabs.text.selected` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `tabs.type.sm` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `tabs.type.md` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `tabs.type.lg` | Atkinson Hyperlegible Next 700, 20/1.2 | `type.control.lg` |

</details>

Doğrudan okuduğu anlamsal değerler: `border.control` `line-width.focus` `line-width.selected` `motion.fade` `radius.bar` `size.touch`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="navigation-bar.md">navigation-bar.md</a></td><td></td></tr><tr><td><strong>Accordion</strong></td><td>Başlıkları alt alta duran, istenen bölümü yerinde açılan içerik.</td><td><a href="accordion.md">accordion.md</a></td><td></td></tr><tr><td><strong>Stepper</strong></td><td>Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra.</td><td><a href="stepper.md">stepper.md</a></td><td></td></tr></tbody></table>
