---
description: "Bir parçanın köşesinde duran ve orada yeni bir şey olduğunu söyleyen küçük nokta."
icon: align-left
tone: record
keywords:
  - "Indicator"
  - "nokta bildirim noktası yeni işareti"
  - "notification dot unread new marker"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Indicator

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 8 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/indicator--belge) |

## Ne zaman kullanılır

- Çocuğun henüz görmediği bir şey varsa: yeni damga, yeni şehir.
- Yetişkin ekranında okunmamış mesaj sayısını göstermek için.
- Bir listede yeni gelen satırı ayırmak için.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=indicator--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=indicator--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Durumun kelimeyle okunması gerekiyorsa: [Badge](badge.md)
- Hemen bakılması gereken bir haber varsa: [Alert](alert.md)
- Çocuğa ne kadar yol aldığını gösterecekse: [ProgressBar](progress-bar.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/indicator/visible-edge-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/indicator/visible-edge-yap.png" alt="Doğru: Nokta, zemini görünen butonun kenarında."></picture></figure>

{% hint style="success" %}
**Doğru.** Nokta, zemini görünen butonun kenarında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/indicator/visible-edge-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/indicator/visible-edge-yapma.png" alt="Yanlış: Nokta, zemini olmayan butonun köşesinde havada."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Nokta, zemini olmayan butonun köşesinde havada.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sessiz butonun kenarı görünmez. Nokta ikondan kopar ve ayrı bir şey sanılır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/indicator/by-the-name-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/indicator/by-the-name-yap.png" alt="Doğru: Nokta, yeni olanın adının başında."></picture></figure>

{% hint style="success" %}
**Doğru.** Nokta, yeni olanın adının başında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/indicator/by-the-name-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/indicator/by-the-name-yapma.png" alt="Yanlış: Nokta, yazılı butonun uzak köşesinde."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Nokta, yazılı butonun uzak köşesinde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yazılı butonun köşesi yazısından uzaktır. Nokta neyin yeni olduğunu söylemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/indicator/no-number-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/indicator/no-number-yap.png" alt="Doğru: Çocuk ekranında yalnızca nokta var."></picture></figure>

{% hint style="success" %}
**Doğru.** Çocuk ekranında yalnızca nokta var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/indicator/no-number-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/indicator/no-number-yapma.png" alt="Yanlış: Çocuk ekranında okunmamış sayısı var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Çocuk ekranında okunmamış sayısı var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sayı biriken bir iş gibi durur ve baskı kurar. Nokta yalnızca "burada yeni bir şey var" der.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/indicator/icon-says-what-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/indicator/icon-says-what-yap.png" alt="Doğru: Neyin yeni olduğunu ikon söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Neyin yeni olduğunu ikon söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/indicator/icon-says-what-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/indicator/icon-says-what-yapma.png" alt="Yanlış: Aynı iki ikonu yalnızca noktanın rengi ayırıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Aynı iki ikonu yalnızca noktanın rengi ayırıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Rengi ayırt edemeyen biri iki noktayı aynı görür. Farkı ikon ya da ad taşır, renk ona yalnızca eşlik eder.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/indicator/few-dots-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/indicator/few-dots-yap.png" alt="Doğru: Yalnızca yeni şehirde nokta var."></picture></figure>

{% hint style="success" %}
**Doğru.** Yalnızca yeni şehirde nokta var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/indicator/few-dots-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/indicator/few-dots-yapma.png" alt="Yanlış: Her şehirde nokta var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Her şehirde nokta var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Her satırda duran nokta haber vermez, süse döner. Görülen şeyin noktası kalkmalı.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/indicator/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/indicator/parcalar.png" alt="Indicator bileşeninin numaralı parçaları: 1 Parça, 2 Nokta"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Parça.** Noktanın üstünde durduğu buton, ikon ya da Avatar.
2. **Nokta.** Rengini `tone` verir, varsayılanı Passport. Parçayla arasında ince bir kâğıt boşluğu kalır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **sm** | 12 px | Tam yuvarlak | 4 px | 15 px kalın |  |
| **md** | 16 px | Tam yuvarlak | 4 px | 15 px kalın | Her ekranda |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Renk** | `tone` dokuz renkten birini seçer: `primary`, `secondary`, `neutral`, `inverse`, `info`, `correct`, `not-yet`, `accent` ve `danger`. `danger` yalnızca yetişkin ekranındadır. |
| **Renk tek başına konuşmaz** | Rengin anlamını `label` söyler. Rengi ayırt edemeyen biri noktayı yine görür, okuyucu sözü okur. |
| **Boş hâl** | Yeni bir şey yokken `visible={false}` verilir. Nokta gider, yeri kalır, sayfa kaymaz. |
| **Yer** | Noktanın merkezi parçanın köşe eğrisine oturur. Yuvarlakta da yumuşak köşede de havada kalmaz. |
| **Tek başına** | Parça verilmezse yazının başında bir satır işareti gibi durur. |
| **Sayı** | Yalnızca yetişkin ekranında yazılır. 9'dan fazlası "9+" olur, 0 ise nokta çizilmez. |
| **Dokunma** | Nokta dokunuşu kesmez, dokunuş altındaki butona gider. |
| **Dar kap** | Nokta parçanın köşesine bağlıdır, kap daralınca onunla birlikte gelir. |
| **Uzun metin** | Yoktur: noktanın yazısı görünmez. Sayı en fazla “9+” olur. |
| **Hata hâli** | Yoktur: nokta yalnızca yeniyi haber verir. Hata `Alert` ile anlatılır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Yeni bir şey olunca ve okununca** | Köşesinde küçükten büyüyüp oturur. Okununca son sayısıyla küçülür ve solar. | `motion.check` `motion.fade` |
| **Sayı değişince** | Yalnızca sayı oturur, rozet yerinde kalır. | `motion.check` |

{% tabs %}

{% tab title="React" %}

{% code title="indicator.css" %}
```css
/* Yeni bir şey olunca ve okununca */
.indicator__mark {
  animation:
    tg-settle var(--tg-motion-check) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Sayı değişince */
.indicator__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, settleFrom, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Yeni bir şey olunca ve okununca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check], [fade, t.motion.fade])} />

// Sayı değişince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- `label` neyin yeni olduğunu söyler: "New stamp".
- Noktanın kendisini anlatmaz: "Notification" ya da "Red dot" yazılmaz.
- Çocuğu acele ettirmez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *New stamp* | *Notification* |
| Yetişkin | *New messages* | *Unread count* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> New stamp
>
> New messages: 12

- Nokta odak almaz. Klavyeyle gelen kişi yalnızca butonun adını duyar.
- Bu yüzden haber önemliyse butonun adına da yazılır: `label="Passport, new stamp"`.
- Sayı "9+" yazılsa da ekran okuyucu tam sayıyı söyler.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="IndicatorExample.tsx" %}
```tsx
import { useState } from 'react';
import { PassportIcon } from '@tofygo/icons';
import { IconButton, Indicator, Stack, Text } from '@tofygo/react';

export default function Example() {
  const [fresh, setFresh] = useState(true);

  return (
    <Stack direction="horizontal" gap="sm">
      <Indicator label="New stamp" visible={fresh}>
        <IconButton icon={PassportIcon} label={fresh ? 'Passport, new stamp' : 'Passport'} variant="secondary" onPress={() => setFresh(false)} />
      </Indicator>
      <Text>{fresh ? 'Open your passport.' : 'You saw the new stamp.'}</Text>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="IndicatorExample.tsx" %}
```tsx
import { useState } from 'react';
import { PassportIcon } from '@tofygo/icons';
import { IconButton, Indicator, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const [fresh, setFresh] = useState(true);

  return (
    <Stack direction="horizontal" gap="sm">
      <Indicator label="New stamp" visible={fresh}>
        <IconButton icon={PassportIcon} label={fresh ? 'Passport, new stamp' : 'Passport'} variant="secondary" onPress={() => setFresh(false)} />
      </Indicator>
      <Text>{fresh ? 'Open your passport.' : 'You saw the new stamp.'}</Text>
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
| `label` (zorunlu) | `string` |  | Noktanın anlamı: "New stamp". Ekran okuyucu söyler. |
| `children` | `ReactNode` |  | Noktanın köşesinde durduğu parça. |
| `count` | `number` |  | Sayı. 9'dan fazlası "9+" yazılır. Çocuk ekranında sayı kullanılmaz. |
| `size` | `'sm' \| 'md'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `tone` | `'primary' \| 'correct' \| 'not-yet' \| 'danger' \| 'info' \| 'neutral' \| 'secondary' \| 'accent' \| 'inverse'` | `'primary'` | Anlamı ve rengi. Renk tek başına anlatmaz: neyin yeni olduğunu `label` söyler. |
| `visible` | `boolean` | `true` | Yeni bir şey yoksa `false`. Yer kaplamaya devam eder, sayfa kaymaz. |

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

<summary>Indicator okur: 36 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `indicator.count.sm` | 20 px | `ref.size.20` |
| `indicator.count.md` | 24 px | `ref.size.24` |
| `indicator.gap` | 2 px | `ref.size.2` |
| `indicator.padding` | 4 px | `inner.xs` |
| `indicator.paper` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `indicator.radius` | 9999 px | `radius.tag` |
| `indicator.size.sm` | 12 px | `ref.size.12` |
| `indicator.size.md` | 16 px | `ref.size.16` |
| `indicator.tone.accent.edge` | açık `#765e04`, koyu `#ffd966` | `border.not-yet` |
| `indicator.tone.accent.fill` | `#ffd966` | `fill.accent.default` |
| `indicator.tone.accent.text` | `#3a2462` | `text.on-accent` |
| `indicator.tone.correct.edge` | açık `#2f6b3b`, koyu `#57b269` | `border.correct` |
| `indicator.tone.correct.fill` | `#57b269` | `fill.correct.default` |
| `indicator.tone.correct.text` | `#3a2462` | `text.on-correct` |
| `indicator.tone.danger.edge` | açık `#c62838`, koyu `#ff8e93` | `fill.danger.default` |
| `indicator.tone.danger.fill` | açık `#c62838`, koyu `#ff8e93` | `fill.danger.default` |
| `indicator.tone.danger.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-danger` |
| `indicator.tone.info.edge` | açık `#8350da`, koyu `#b596e9` | `fill.info.default` |
| `indicator.tone.info.fill` | açık `#8350da`, koyu `#b596e9` | `fill.info.default` |
| `indicator.tone.info.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-info` |
| `indicator.tone.inverse.edge` | açık `#3a2462`, koyu `#f7f5ff` | `fill.inverse.default` |
| `indicator.tone.inverse.fill` | açık `#3a2462`, koyu `#f7f5ff` | `fill.inverse.default` |
| `indicator.tone.inverse.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-inverse` |
| `indicator.tone.neutral.edge` | açık `#5f5180`, koyu `#d7cbf7` | `fill.neutral.strong` |
| `indicator.tone.neutral.fill` | açık `#5f5180`, koyu `#d7cbf7` | `fill.neutral.strong` |
| `indicator.tone.neutral.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-neutral-strong` |
| `indicator.tone.not-yet.edge` | açık `#765e04`, koyu `#ffd966` | `border.not-yet` |
| `indicator.tone.not-yet.fill` | `#ffd966` | `fill.not-yet.default` |
| `indicator.tone.not-yet.text` | `#3a2462` | `text.on-not-yet` |
| `indicator.tone.primary.edge` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `indicator.tone.primary.fill` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `indicator.tone.primary.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `indicator.tone.secondary.edge` | açık `#876eba`, koyu `#9c86cc` | `border.placeholder` |
| `indicator.tone.secondary.fill` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `indicator.tone.secondary.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-secondary` |
| `indicator.type` | Atkinson Hyperlegible Next 700, 15/1.2 | `type.control.xs` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.check` `motion.fade` `scale.mark`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Badge</strong></td><td>Bir şeyin durumunu ya da türünü bir iki kelimeyle söyleyen, dokunulmayan küçük etiket.</td><td><a href="badge.md">badge.md</a></td><td></td></tr><tr><td><strong>IconButton</strong></td><td>Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.</td><td><a href="icon-button.md">icon-button.md</a></td><td></td></tr><tr><td><strong>Avatar</strong></td><td>Kişinin damga ya da daire biçimindeki küçük işareti: baş harfi, şehir damgası ya da eşyası.</td><td><a href="avatar.md">avatar.md</a></td><td></td></tr><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="navigation-bar.md">navigation-bar.md</a></td><td></td></tr></tbody></table>
