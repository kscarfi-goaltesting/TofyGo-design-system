---
description: "Ekranın altındaki tek ana iş; içerik kayarken yerinde kalır."
icon: compass
tone: success
keywords:
  - "ActionBar"
  - "yapışan çubuk alttaki ana buton"
  - "bottom bar sticky footer cta"
  - "Gezinme"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ActionBar

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Gezinme](grup-gezinme.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 7 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/action-bar--belge) |

## Ne zaman kullanılır

- Ekranda bir ana iş varsa: "Check", "Continue", "Save".
- İçerik uzunsa ve buton hep elin altında kalsın istiyorsanız.
- Bir soru ya da form ekranında.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=action-bar--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=action-bar--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Cevabın sonucu gösterilecekse: [FeedbackBar](feedback-bar.md)
- Uygulamanın bölümleri arasında geçilecekse: [NavigationBar](navigation-bar.md)
- Birçok küçük iş varsa: [Toolbar](toolbar.md)
- İş kısa bir bölümün içindeyse: [Button](button.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/action-bar/one-main-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/action-bar/one-main-yap.png" alt="Doğru: Tek dolu buton, yanındaki sessiz."></picture></figure>

{% hint style="success" %}
**Doğru.** Tek dolu buton, yanındaki sessiz.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/action-bar/one-main-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/action-bar/one-main-yapma.png" alt="Yanlış: İki dolu buton yan yana."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İki dolu buton yan yana.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk en belirgin butona basar. İkisi de belirginse düşünmeden birini seçer.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/action-bar/say-the-step-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/action-bar/say-the-step-yap.png" alt="Doğru: Buton olacak işi söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Buton olacak işi söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/action-bar/say-the-step-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/action-bar/say-the-step-yapma.png" alt="Yanlış: Buton yalnızca onaylıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Buton yalnızca onaylıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk butona basmadan ne olacağını bilmeli. "OK" bunu söylemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/action-bar/keep-in-place-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/action-bar/keep-in-place-yap.png" alt="Doğru: Ana buton hep sonda."></picture></figure>

{% hint style="success" %}
**Doğru.** Ana buton hep sonda.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/action-bar/keep-in-place-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/action-bar/keep-in-place-yapma.png" alt="Yanlış: Ana buton başta, &quot;Skip&quot; sonda."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Ana buton başta, "Skip" sonda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Parmak yeri ezberler. Yer değişirse çocuk "Check" diye "Skip" butonuna basar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/action-bar/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/action-bar/parcalar.png" alt="ActionBar bileşeninin numaralı parçaları: 1 Çubuk, 2 İkincil buton, 3 Ana buton"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Çubuk.** Ekranın iki kenarına kadar uzanır.
2. **İkincil buton.** En çok bir tane. Ana butondan önce gelir.
3. **Ana buton.** Ekranın tek dolu butonu.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Ana buton satırda kalan yeri doldurur. İkincil buton sığmazsa üst satıra çıkar. |
| **Geniş kap** | Butonlar içerik sütununa hizalanır: ikincil buton başta, ana buton sonda. |
| **Cevaptan sonra** | FeedbackBar aynı yere gelir ve butonu aynı noktada durur. Ortalanmış içerik de oynamasın diye iki çubuğa da `keepSpace` verilir. |
| **Web’de altta kalma** | Kayan kabın son çocuğu olmalı. `sticky={false}` verilirse akışta durur, zemini ve çizgisi kalkar. |
| **Büyük yazı** | Web’de çubuk kayan kabın yarısını geçerse yapışmaz, içeriğin sonunda durur. |
| **Native’de altta kalma** | SafeAreaScreen ya da KeyboardAwareForm’un `footer` alanına koyun. Güvenli payı kendi bırakır, klavye açılınca onun üstüne çıkar. |
| **Uzun metin** | Butonun yazısı alt satıra iner ve çubuk uzar. İkincil buton üst satıra geçer. |
| **Boş hâl** | Yoktur: ana iş yoksa çubuk da konmaz. |
| **Hata hâli** | Çubuk hatayı göstermez. Eksik alan kendi mesajını taşır, buton yeniden basılır kalır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **İş sonradan çıkınca** | Çubuk ekranın altından gelir ve belirir. Sayfayla birlikte gelen çubuk kıpırdamaz. | `motion.open` `motion.fade` |
| **İş kalmayınca** | Aşağı iner ve solar. O anda basılmaz olur. | `motion.close` |
| **İçerik kayınca** | Hareket yoktur; ana iş hep aynı yerdedir. |  |

{% tabs %}

{% tab title="React" %}

{% code title="action-bar.css" %}
```css
/* İş sonradan çıkınca */
.action-bar__panel {
  animation:
    tg-rise var(--tg-motion-open) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* İş kalmayınca */
.action-bar[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, rise, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// İş sonradan çıkınca
<Animated.View style={animate([rise(t.offset.enter), t.motion.open], [fade, t.motion.fade])} />

// İş kalmayınca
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

- Ana buton tek eylemdir ve kısadır: "Check".
- İkincil buton da bir eylemdir: "Skip", "Listen".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Check* | *Submit your answer* |
| Yetişkin | *Save the lesson* | *OK* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Skip, button
>
> Check, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | İçerikten sonra önce ikincil, sonra ana butona gelir. |

- Çubuğun kendisi okunmaz, yalnızca butonları okunur.
- Web’de odak alan öğe çubuğun altında kalmaz: çubuk kayan kaba kendi boyu kadar `scroll-padding-block-end` verir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ActionBarExample.tsx" %}
```tsx
import { ActionBar, Button } from '@tofygo/react';

export default function Example() {
  return (
    <ActionBar
      secondary={
        <Button variant="quiet" size="lg">
          Skip
        </Button>
      }
    >
      <Button size="lg">Check</Button>
    </ActionBar>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ActionBarExample.tsx" %}
```tsx
import { ActionBar, Button } from '@tofygo/react-native';

export default function Example() {
  return (
    <ActionBar
      secondary={
        <Button variant="quiet" size="lg">
          Skip
        </Button>
      }
    >
      <Button size="lg">Check</Button>
    </ActionBar>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `children` (zorunlu) | `ReactNode` |  | Ana buton. Bir tane. Boşsa çubuk çizilmez; dolunca alttan gelir. |
| `secondary` | `ReactNode` |  | Ana butondan önce gelen ikincil ya da sessiz buton. |
| `sticky` | `boolean` | `true` | İçerik kayarken altta kalır. |
| `keepSpace` | `boolean` | `false` | Yerini FeedbackBar alacaksa karakterin başına yer bırakır: çubuklar değişince ortadaki içerik zıplamaz. |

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

<summary>ActionBar okur: 4 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `action-bar.border` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `action-bar.fill` | açık `#ffffff`, koyu `#3a2462` | `surface.raised` |
| `action-bar.gap` | 16 px | `space.sm` |
| `action-bar.padding` | 24 px | `space.md` |

</details>

Doğrudan okuduğu anlamsal değerler: `layer.sticky` `line-width.divider` `motion.fade` `motion.open` `size.content.default` `space.md`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="button.md">button.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="feedback-bar.md">feedback-bar.md</a></td><td></td></tr><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="navigation-bar.md">navigation-bar.md</a></td><td></td></tr><tr><td><strong>Toolbar</strong></td><td>Aynı içerik üstünde çalışan ikonlu işler, yalnızca yetişkin ekranında.</td><td><a href="toolbar.md">toolbar.md</a></td><td></td></tr></tbody></table>
