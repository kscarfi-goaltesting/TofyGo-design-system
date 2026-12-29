---
description: "Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü."
icon: compass
tone: success
keywords:
  - "NavigationBar"
  - "alt menü alt çubuk gezinme"
  - "tab bar bottom navigation menu"
  - "Gezinme"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# NavigationBar

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Gezinme](grup-gezinme.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/navigation-bar--belge) |

## Ne zaman kullanılır

- Telefonda uygulamanın üç ile beş ana sayfası vardır.
- Çocuk her sayfaya tek dokunuşla gidebilmelidir.
- Bulunulan sayfa her an görünmelidir.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=navigation-bar--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=navigation-bar--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- iPad’de ve masaüstünde, kap 840 pikselden genişse: [SideNavigation](side-navigation.md)
- Aynı sayfanın bölümleri arasında geçilecekse: [Tabs](tabs.md)
- Ekranda tek bir iş varsa: soru, damga anı, kayıt: [Button](button.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/navigation-bar/same-weight-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/navigation-bar/same-weight-yap.png" alt="Doğru: Her gün açılan üç sayfa."></picture></figure>

{% hint style="success" %}
**Doğru.** Her gün açılan üç sayfa.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/navigation-bar/same-weight-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/navigation-bar/same-weight-yapma.png" alt="Yanlış: Ayarlar ve yardım da çubukta."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Ayarlar ve yardım da çubukta.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Az açılan sayfa, her gün açılanın yerini daraltır. Ayarlar profil sayfasının içindedir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/navigation-bar/short-words-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/navigation-bar/short-words-yap.png" alt="Doğru: Her sayfa tek kelime."></picture></figure>

{% hint style="success" %}
**Doğru.** Her sayfa tek kelime.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/navigation-bar/short-words-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/navigation-bar/short-words-yapma.png" alt="Yanlış: Kelimeler cümle olmuş."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kelimeler cümle olmuş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Uzun ad iki satıra iner, ikonların hizası bozulur ve çocuk bir bakışta okuyamaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/navigation-bar/notice-with-meaning-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/navigation-bar/notice-with-meaning-yap.png" alt="Doğru: Nokta yalnızca yeni damga olan yerde."></picture></figure>

{% hint style="success" %}
**Doğru.** Nokta yalnızca yeni damga olan yerde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/navigation-bar/notice-with-meaning-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/navigation-bar/notice-with-meaning-yapma.png" alt="Yanlış: Her sayfada nokta."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Her sayfada nokta.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Her yerde duran nokta bir şey söylemez. Çocuk onu temizlemeye çalışır, işini unutur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/navigation-bar/no-closed-door-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/navigation-bar/no-closed-door-yap.png" alt="Doğru: Yalnızca açılabilen sayfalar."></picture></figure>

{% hint style="success" %}
**Doğru.** Yalnızca açılabilen sayfalar.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/navigation-bar/no-closed-door-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/navigation-bar/no-closed-door-yapma.png" alt="Yanlış: Kapalı sayfa kilitle gösteriliyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kapalı sayfa kilitle gösteriliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk her gün açılmayan bir kapı görmemeli. Hazır olmayan sayfa menüye girmez.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/navigation-bar/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/navigation-bar/parcalar.png" alt="NavigationBar bileşeninin numaralı parçaları: 1 Yastık, 2 İkon, 3 Kelime, 4 Nokta"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Yastık.** Bulunulan sayfanın altındaki yumuşak zemin.
2. **İkon.** Seçilince bir kez oynar.
3. **Kelime.** Her öğede hep görünür.
4. **Nokta.** Yeni bir şey var. Anlamı ekran okuyucuya söylenir.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- |
| **md** | 64 px | 8 px | 15 px kalın | Yetişkin |
| **lg** | 80 px | 8 px | 16 px kalın | Çocuk |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar ekran** | Öğeler eni eşit paylaşır. Sığmayan kelime alt satıra iner, küçülmez. |
| **Aradaki boşluk** | Dokunma alanları arasında 8 piksel kalır; küçük parmak yandaki sayfayı açmaz. |
| **Geniş ekran** | Öğeler 680 pikselden fazla açılmaz, ortada toplanır. |
| **Güvenli alan** | Telefonun alt çizgisi ve yan çentiği için pay çubuğun içindedir. Ekranın kendisi ayrıca pay bırakmaz. |
| **Sayfa değişince** | Web’de yeni sayfa başından açılır; `href` verilen öğede bunu yönlendirici yapar. Native’de her sayfa kendi ekranıyla gelir. |
| **Ekran kayarken** | `ScreenTransition` içindeki çubuk yerinde durur, yalnızca sayfa kayar. |
| **Bulunulan sayfaya basınca** | `onChange` yine çağrılır, uygulama ilk ekranına dönebilir. Web’de sayfa başına kayar, native’de bunu uygulama yapar. |
| **Boylar** | Boy verilmezse çocukta `lg`, yetişkinde `md` olur. |
| **İki platformun farkı** | Web’de `href` verilen öğe gerçek bağlantıdır ve yeni sekmede açılabilir. Native’de `href` okunmaz. |
| **Uzun metin** | Büyük yazıda öğeler yan yana sığmazsa ikinci satıra iner, çubuk uzar. Tek kelime yeğlenir. |
| **Boş hâl** | Yoktur: iki ile beş öğe verilir. Yeni bir şey yoksa yalnızca nokta kalkar. |
| **Hata hâli** | Çubuk hatayı göstermez. Açılamayan sayfa kendi içinde anlatır, menü kullanılır kalır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Sayfa değişince** | Yastık küçükten gelip kelimenin altına oturur. İkon bir kez basar, kelime koyulaşır. | `motion.place` `motion.fade` `motion.icon` |
| **Basınca** | Öğe yerinde kalır, bir ton koyulaşır. | `motion.press-in` `motion.trace` |
| **Azaltılmış harekette** | Yastık büyümeden belirir, ikon oynamaz. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="navigation-bar.css" %}
```css
/* Sayfa değişince */
.navigation-bar__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Basınca */
.navigation-bar__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.navigation-bar:active .navigation-bar__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

/* Azaltılmış harekette */
.navigation-bar {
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
import { Icon, animate, fade, settleFrom, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Sayfa değişince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

<Icon icon={StarIcon} playKey={count} />

// Basınca
<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>

// Azaltılmış harekette
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Sayfanın adıdır, bir ya da iki kelime.
- Fiil değil isim: "Games", "Play games" değil.
- Noktanın sözü ne olduğunu söyler: "New stamp".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Passport* | *See my stamps* |
| Yetişkin | *Raporlar* | *Tüm raporları görüntüle* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Main, navigation
>
> Home, current page, button
>
> Passport, New stamp, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Öğeden öğeye geçer. |
| <kbd>Enter</kbd> | Sayfayı açar. |
| <kbd>Boşluk</kbd> | `href` verilmemişse sayfayı açar. |

- Web’de menü `nav` öğesidir, bulunulan sayfa `aria-current` taşır. iOS ve Android’de öğeler sekme olarak okunur: "Home, selected, tab, 1 of 4".
- Web’de odak alan öğe çubuğun altında kalmaz: çubuk kayan kaba kendi boyu kadar pay bırakır.
- Kelime kalınlaşmaz: genişliği ve yeri değişmez.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="NavigationBarExample.tsx" %}
```tsx
import { useState } from 'react';
import { GamepadIcon, HomeIcon, PassportIcon } from '@tofygo/icons';
import { Heading, NavigationBar, Stack, Surface } from '@tofygo/react';

const pages = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'games', label: 'Games', icon: GamepadIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon, notice: 'New stamp' },
];

export default function Example() {
  const [page, setPage] = useState('home');
  // Sayfaya girilince noktanın işi biter.
  const items = pages.map((item) => (item.id === page ? { ...item, notice: undefined } : item));
  return (
    <Stack gap="none" align="stretch">
      <Surface tone="calm">
        <Heading level={1}>{pages.find((item) => item.id === page)?.label}</Heading>
      </Surface>
      <NavigationBar items={items} value={page} onChange={setPage} />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="NavigationBarExample.tsx" %}
```tsx
import { useState } from 'react';
import { GamepadIcon, HomeIcon, PassportIcon } from '@tofygo/icons';
import { Heading, NavigationBar, Stack, Surface } from '@tofygo/react-native';

const pages = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'games', label: 'Games', icon: GamepadIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon, notice: 'New stamp' },
];

export default function Example() {
  const [page, setPage] = useState('home');
  // Sayfaya girilince noktanın işi biter.
  const items = pages.map((item) => (item.id === page ? { ...item, notice: undefined } : item));
  return (
    <Stack gap="none" align="stretch">
      <Surface tone="calm">
        <Heading level={1}>{pages.find((item) => item.id === page)?.label}</Heading>
      </Surface>
      <NavigationBar items={items} value={page} onChange={setPage} />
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
| `items` (zorunlu) | `readonly NavigationItem[]` |  | Üç ile beş öğe. Hepsinde kelime görünür. |
| `value` (zorunlu) | `string` |  | Bulunulan sayfa. |
| `label` | `string` |  | Menünün adı. Verilmezse "Main" okunur. |
| `onChange` | `(id: string) => void` |  | Sayfa seçilince kimliğiyle çalışır. |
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

<summary>NavigationBar okur: 14 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `navigation.border` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `navigation.fill` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `navigation-bar.edge` | 8 px | `inner.sm` |
| `navigation-bar.gap` | 8 px | `offset.touch` |
| `navigation-bar.height.md` | 64 px | `ref.size.64` |
| `navigation-bar.height.lg` | 80 px | `ref.size.80` |
| `navigation-bar.icon-gap` | 4 px | `inner.xs` |
| `navigation-bar.item-inset.md` | 8 px | `inner.sm` |
| `navigation-bar.item-inset.lg` | 12 px | `inner.md` |
| `navigation-bar.item-padding` | 0 px | `space.none` |
| `navigation-bar.narrow` | 320 px | `ref.size.320` |
| `navigation-bar.padding` | 8 px | `inner.sm` |
| `navigation-bar.type.md` | Atkinson Hyperlegible Next 700, 15/1.2 | `type.control.xs` |
| `navigation-bar.type.lg` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |

</details>

Doğrudan okuduğu anlamsal değerler: `layer.sticky` `line-width.divider` `size.content.default` `size.touch`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SideNavigation</strong></td><td>iPad ve masaüstünde ekranın solunda duran, ana sayfalar arasında geçiş yapan menü.</td><td><a href="side-navigation.md">side-navigation.md</a></td><td></td></tr><tr><td><strong>Tabs</strong></td><td>Aynı ekranın bölümleri arasında, ekrandan ayrılmadan geçiş.</td><td><a href="tabs.md">tabs.md</a></td><td></td></tr><tr><td><strong>Indicator</strong></td><td>Bir parçanın köşesinde duran ve orada yeni bir şey olduğunu söyleyen küçük nokta.</td><td><a href="indicator.md">indicator.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş; çocuğun ana sayfasında yanında Tofy durur.</td><td><a href="page-header.md">page-header.md</a></td><td></td></tr></tbody></table>
