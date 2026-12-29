---
description: "iPad ve masaüstünde ekranın solunda duran, ana sayfalar arasında geçiş yapan menü."
icon: compass
tone: success
keywords:
  - "SideNavigation"
  - "yan menü kenar çubuğu sol menü"
  - "sidebar drawer rail menu"
  - "Gezinme"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SideNavigation

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Gezinme](grup-gezinme.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 5 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/side-navigation--belge) |

## Ne zaman kullanılır

- Kap 840 pikselden geniştir.
- Uygulamanın üç ile yedi ana sayfası vardır.
- Öğretmen ya da ebeveyn sayfalar arasında sık gidip gelir.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=side-navigation--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=side-navigation--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Telefonda. Aynı öğe listesi alttaki menüye verilir: [NavigationBar](navigation-bar.md)
- Aynı sayfanın bölümleri arasında geçilecekse: [Tabs](tabs.md)
- Solda sayfalar değil kayıtlar listelenecekse: [SplitView](split-view.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/side-navigation/one-menu-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/side-navigation/one-menu-yap.png" alt="Doğru: Yalnızca öğretmenin sayfaları."></picture></figure>

{% hint style="success" %}
**Doğru.** Yalnızca öğretmenin sayfaları.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/side-navigation/one-menu-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/side-navigation/one-menu-yapma.png" alt="Yanlış: Çocuğun sayfaları da aynı menüde."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Çocuğun sayfaları da aynı menüde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Öğretmen kendi işini, çocuğun gördüğü ekranla karıştırır. Her kitlenin menüsü ayrıdır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/side-navigation/no-main-action-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/side-navigation/no-main-action-yap.png" alt="Doğru: Menüde yalnızca sayfalar var."></picture></figure>

{% hint style="success" %}
**Doğru.** Menüde yalnızca sayfalar var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/side-navigation/no-main-action-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/side-navigation/no-main-action-yapma.png" alt="Yanlış: Yazdırma butonu menünün altında."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yazdırma butonu menünün altında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Menü her sayfada aynıdır. Yazdırma ise tek bir raporun işidir ve o raporun yanında durur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/side-navigation/open-first-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/side-navigation/open-first-yap.png" alt="Doğru: Menü açık başlar, isteyen daraltır."></picture></figure>

{% hint style="success" %}
**Doğru.** Menü açık başlar, isteyen daraltır.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/side-navigation/open-first-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/side-navigation/open-first-yapma.png" alt="Yanlış: Yalnızca ikonlar var, genişletme butonu yok."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yalnızca ikonlar var, genişletme butonu yok.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yeni gelen öğretmen ikonların anlamını bilmez. Daralmayı bilen seçer.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/side-navigation/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/side-navigation/parcalar.png" alt="SideNavigation bileşeninin numaralı parçaları: 1 Üst bölüm, 2 Seçili sayfa, 3 Alt bölüm, 4 Daraltma butonu"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Üst bölüm.** Çoğunlukla logo. Menü daralınca logo uygulama simgesine döner.
2. **Seçili sayfa.** Kelimenin ve ikonun altındaki yastık.
3. **Alt bölüm.** Hangi sınıfa ya da çocuğa bakıldığı. Daralınca gizlenir.
4. **Daraltma butonu.** İsteğe bağlı. `onCollapsedChange` verilince çıkar.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- |
| **md** | 48 px | 12 px | 18 px kalın | Yetişkin |
| **lg** | 56 px | 16 px | 20 px kalın | Çocuk |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Dar menüde kelimeler gizlenir, ikonlar yerinden oynamaz. Ad, üzerine gelince ya da odakla açılır; dokunmatik ekranda basılı tutulur. |
| **Alt bölüm** | Dar menüde gizlenir. Her an gereken bir sayfa alt bölüme değil öğelere konur. |
| **Üst bölüm** | Dar menüde de durur. Oradaki `Logo` uygulama simgesine kendiliğinden geçer. |
| **Sayfa değişince** | Web’de yeni sayfa başından açılır; `href` verilen öğede bunu yönlendirici yapar. |
| **Uzun liste** | Ekrana sığmayan menü kendi içinde kayar, sayfa yerinde kalır. |
| **Uzun kelime** | İki satıra iner, kesilmez. |
| **Boylar** | Boy verilmezse çocukta `lg`, yetişkinde `md` olur. |
| **Boş hâl** | Yoktur: en az iki sayfa verilir. Alt ve üst bölüm verilmezse yeri de kalmaz. |
| **Hata hâli** | Menü hatayı göstermez. Açılamayan sayfa kendi içinde anlatır, menü kullanılır kalır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Sayfa değişince** | Yastık küçükten gelip yerine oturur, ikon bir kez basar. | `motion.place` `motion.fade` `motion.icon` |
| **Menü genişleyince** | En hemen değişir. Kelimeler ikonların yanından gelir. | `motion.open` `motion.fade` |
| **Azaltılmış harekette** | Yastık ve kelimeler yalnızca belirir. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="side-navigation.css" %}
```css
/* Sayfa değişince */
.side-navigation__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Menü genişleyince */
.side-navigation__panel {
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: translateX(var(--tg-offset-enter));
  }
}

/* Azaltılmış harekette */
.side-navigation {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% code title="Bileşenle" %}
```tsx
<Icon icon={StarIcon} playKey={count} />
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { StarIcon } from '@tofygo/icons';
import { Icon, animate, fade, settleFrom, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Sayfa değişince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

<Icon icon={StarIcon} playKey={count} />

// Menü genişleyince
<Animated.View style={animate([{ from: { transform: [{ translateX: t.offset.enter }] }, to: { transform: [{ translateX: 0 }] } }, t.motion.open], [fade, t.motion.fade])} />

// Azaltılmış harekette
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Sayfanın adıdır, bir ya da iki kelime.
- NavigationBar ile aynı kelimeler kullanılır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Journey* | *Go on your journey* |
| Yetişkin | *Raporlar* | *Rapor yönetim merkezi* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Main, navigation
>
> Reports, New report, current page, button
>
> Make the menu narrow, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Öğeden öğeye, en son daraltma butonuna geçer. |
| <kbd>Enter</kbd> | Sayfayı açar ya da menüyü daraltır. |
| <kbd>Esc</kbd> | Dar menüde açılan adı kapatır. |

- Dar menüde kelime görünmez ama okunur.
- Menü daralınca odak daraltma butonunda kalır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SideNavigationExample.tsx" %}
```tsx
import { useState } from 'react';
import { ChartIcon, ClassIcon, PrinterIcon } from '@tofygo/icons';
import { Heading, Logo, SideNavigation, Stack, Surface } from '@tofygo/react';

const pages = [
  { id: 'class', label: 'Class 4B', icon: ClassIcon },
  { id: 'reports', label: 'Reports', icon: ChartIcon, notice: 'New report' },
  { id: 'print', label: 'To print', icon: PrinterIcon },
];

export default function Example() {
  const [page, setPage] = useState('class');
  const [collapsed, setCollapsed] = useState(false);
  return (
    <Stack direction="horizontal" align="stretch" gap="none">
      <SideNavigation header={<Logo size="sm" />} items={pages} value={page} onChange={setPage} collapsed={collapsed} onCollapsedChange={setCollapsed} />
      <Stack grow gap="none">
        <Surface fill>
          <Heading level={1}>{pages.find((item) => item.id === page)?.label}</Heading>
        </Surface>
      </Stack>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SideNavigationExample.tsx" %}
```tsx
import { useState } from 'react';
import { ChartIcon, ClassIcon, PrinterIcon } from '@tofygo/icons';
import { Heading, Logo, SideNavigation, Stack, Surface } from '@tofygo/react-native';

const pages = [
  { id: 'class', label: 'Class 4B', icon: ClassIcon },
  { id: 'reports', label: 'Reports', icon: ChartIcon, notice: 'New report' },
  { id: 'print', label: 'To print', icon: PrinterIcon },
];

export default function Example() {
  const [page, setPage] = useState('class');
  const [collapsed, setCollapsed] = useState(false);
  return (
    <Stack direction="horizontal" align="stretch" gap="none">
      <SideNavigation header={<Logo size="sm" />} items={pages} value={page} onChange={setPage} collapsed={collapsed} onCollapsedChange={setCollapsed} />
      <Stack grow gap="none">
        <Surface fill>
          <Heading level={1}>{pages.find((item) => item.id === page)?.label}</Heading>
        </Surface>
      </Stack>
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
| `items` (zorunlu) | `readonly NavigationItem[]` |  | Sayfalar: kimlik, ad ve ikon. |
| `value` (zorunlu) | `string` |  | Açık sayfanın kimliği. |
| `label` | `string` |  | Gezinmenin adı. Ekran okuyucu okur. |
| `onChange` | `(id: string) => void` |  | Sayfa seçilince kimliğiyle çalışır. |
| `collapsed` | `boolean` |  | Daraltılınca yalnızca ikonlar kalır; adları ipucu olarak açılır. |
| `defaultCollapsed` | `boolean` | `false` | İlk açılışta yalnızca ikonlar mı görünsün? |
| `onCollapsedChange` | `(collapsed: boolean) => void` |  | Verilirse daraltma butonu görünür. |
| `header` | `ReactNode` |  | Üstte duran parça, çoğunlukla Logo. |
| `footer` | `ReactNode` |  | En alttaki parça: hesap, çıkış. |
| `size` | `'md' \| 'lg'` | `child 'lg', adult 'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

### NavigationItem

Alt menüde ve yan menüde bir sayfa.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Sayfanın adı, bir ya da iki kelime. |
| `icon` (zorunlu) | `IconData` |  | Adın yanındaki ya da üstündeki ikon. |
| `selectedIcon` | `IconData` |  | Seçiliyken görünen ikon. Verilmezse aynı ikon kalır. |
| `href` | `string` |  | Yalnızca web: sayfanın adresi. Verilirse öğe bağlantı olur. |
| `notice` | `string` |  | Yeni bir şey olduğunu gösteren nokta. Yazı ekran okuyucuya söylenir. |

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

<summary>SideNavigation okur: 16 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `navigation.border` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `navigation.fill` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `side-navigation.gap` | 8 px | `offset.touch` |
| `side-navigation.height.md` | 48 px | `size.control.md` |
| `side-navigation.height.lg` | 56 px | `size.control.lg` |
| `side-navigation.icon-gap.md` | 12 px | `inner.md` |
| `side-navigation.icon-gap.lg` | 16 px | `inner.lg` |
| `side-navigation.item-inset` | 4 px | `inner.xs` |
| `side-navigation.item-padding.md` | 12 px | `inner.md` |
| `side-navigation.item-padding.lg` | 16 px | `space.sm` |
| `side-navigation.padding` | 16 px | `space.sm` |
| `side-navigation.section-gap` | 24 px | `space.md` |
| `side-navigation.toggle-type` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `side-navigation.type.md` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `side-navigation.type.lg` | Atkinson Hyperlegible Next 700, 20/1.2 | `type.control.lg` |
| `side-navigation.width` | 280 px | `ref.size.280` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.divider` `text.default`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="navigation-bar.md">navigation-bar.md</a></td><td></td></tr><tr><td><strong>SplitView</strong></td><td>Solda kayıtların listesi, sağda seçilen kaydın ayrıntısı.</td><td><a href="split-view.md">split-view.md</a></td><td></td></tr><tr><td><strong>Logo</strong></td><td>TofyGo logosu: biçimi marka dosyasından, rengi bulunduğu yüzeyden gelir.</td><td><a href="logo.md">logo.md</a></td><td></td></tr><tr><td><strong>Tooltip</strong></td><td>Bir butona bağlı, bir cümlelik açıklama.</td><td><a href="tooltip.md">tooltip.md</a></td><td></td></tr></tbody></table>
