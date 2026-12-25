---
description: "Bir şeyin durumunu ya da türünü bir iki kelimeyle söyleyen, dokunulmayan küçük etiket."
icon: align-left
tone: record
keywords:
  - "Badge"
  - "rozet etiket durum"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Badge

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=badge--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=badge--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 9 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/badge--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bir kartın ya da satırın durumunu söylemek için: "Done", "New".
- Bir içeriğin türünü yazmak için: "Reading", "12 pages".
- Örnek veriyi gerçek veriden ayırmak için: "Example".

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Dokunulacak ya da seçilecekse: [Chip](chip.md)
- Yalnızca yeni bir şey olduğunu gösterecekse: [Indicator](indicator.md)
- Çocuğun cevabına karşılık verecekse: [FeedbackBar](feedback-bar.md)
- Açıklaması bir cümle tutuyorsa: [Alert](alert.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/badge/say-it-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/badge/say-it-yap.png" alt="Yap: Kelime durumu söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Kelime durumu söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/badge/say-it-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/badge/say-it-yapma.png" alt="Yapma: Yeşil zemin bittiğini anlatsın diye bekleniyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yeşil zemin bittiğini anlatsın diye bekleniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Renk körü bir çocuk açık yeşil ile açık sarıyı ayıramaz. Ekran okuyucu da rengi hiç söylemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/badge/one-strong-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/badge/one-strong-yap.png" alt="Yap: Yalnızca yeni olan dolu renkte."></picture></figure>

{% hint style="success" %}
**Yap.** Yalnızca yeni olan dolu renkte.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/badge/one-strong-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/badge/one-strong-yapma.png" alt="Yapma: Üç etiket birden dolu renkte."></picture></figure>

{% hint style="danger" %}
**Yapma.** Üç etiket birden dolu renkte.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Dolu zemin gözü çağırır. Üçü birden çağırınca göz hiçbirine gitmez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/badge/two-words-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/badge/two-words-yap.png" alt="Yap: Etiket iki kelime, açıklama altında."></picture></figure>

{% hint style="success" %}
**Yap.** Etiket iki kelime, açıklama altında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/badge/two-words-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/badge/two-words-yapma.png" alt="Yapma: Etiketin içinde bir cümle var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Etiketin içinde bir cümle var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Etiket göz ucuyla okunur. Cümle, başlığın yerini daraltır ve kart iki kez okunur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/badge/kind-status-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/badge/kind-status-yap.png" alt="Yap: Yarım kalan iş &quot;Not yet&quot; diyor."></picture></figure>

{% hint style="success" %}
**Yap.** Yarım kalan iş "Not yet" diyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/badge/kind-status-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/badge/kind-status-yapma.png" alt="Yapma: Yarım kalan iş uyarı gibi duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yarım kalan iş uyarı gibi duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kırmızı ve ünlem yetişkine hata bildirir. Çocuk onu görünce yanlış bir şey yaptığını sanır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/badge/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/badge/parcalar.png" alt="Badge bileşeninin numaralı parçaları: 1 Zemin, 2 İkon, 3 Yazı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Zemin.** Yumuşak bir renk ve bir ton koyu kenar. Tek satırda uçları tam yuvarlaktır.
2. **İkon.** İsteğe bağlı. Durumu renge bakmadan da ayırt ettirir.
3. **Yazı.** Bir ya da iki kelime. Anlamı hep o taşır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **sm** | 28 px | 16 px | 12 px | 15 px kalın |  |
| **md** | 32 px | 16 px | 12 px | 16 px kalın | Her ekranda |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Yan yana dizide daralmaz, yanındaki başlık alt satıra iner. Kabından geniş olamaz. |
| **Uzun metin** | Kelimeler alt satıra iner, ortadan bölünmez. Köşe büyümez, yazıya binmez. |
| **Vurgu** | `strong` dolu zemindir. `inverse` hep doludur ve resmin üstü içindir. |
| **Koyu mod** | Yeşil ve sarı rozet açık kalır, uzaktan da seçilir. Öbür `subtle` zeminler koyulaşır. |
| **Aynı sarı** | `accent` ile `not-yet` aynı sarıdır. Soru ekranında sarı "henüz değil" demektir, orada `accent` kullanılmaz. |
| **Boş hâl** | Yoktur: söyleyecek bir durum yoksa etiket konmaz. |
| **Hata hâli** | Etiket hatayı kendisi anlatmaz. Çocukta `not-yet`, yetişkinde `danger` tonu ikon ve kelimeyle gelir, renk tek başına kalmaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Yazısı yerinde değişince** | Yeni yazı küçükten büyüyüp oturur. Etiketin kendisi durur. | `motion.check` |

{% tabs %}

{% tab title="React" %}

{% code title="badge.css" %}
```css
/* Yazısı yerinde değişince */
.badge__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, settleFrom, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Yazısı yerinde değişince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Bir ya da iki kelime.
- Fiille başlamaz: bir iş değil, bir durum söyler.
- Yalnızca ilk harfi büyüktür, sonunda nokta olmaz.
- Eksik kalanı "eksik" diye adlandırmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Done* | *COMPLETED!* |
| Çocuk | *Not yet* | *Missing* |
| Yetişkin | *Invited* | *Invitation has been sent* |
| Yetişkin | *Example* | *Demo data* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Done
>
> At the ferry port, heading level 3. Done

- Rolü yoktur, çevresindeki yazıyla birlikte okunur. Klavyeyle üstüne gelinmez.
- İkon süstür ve okunmaz. Anlamı kelime söyler.
- Durum ekrandayken değişiyorsa ayrıca duyurulmalıdır. Badge kendisi duyuru yapmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="BadgeExample.tsx" %}
```tsx
import { useState } from 'react';
import { CheckCircleIcon, StarIcon } from '@tofygo/icons';
import { Badge, Button, Card, Heading, Stack, Text } from '@tofygo/react';

export default function Example() {
  const [done, setDone] = useState(false);

  return (
    <Card>
      <Stack gap="sm">
        {done ? (
          <Badge tone="correct" icon={CheckCircleIcon}>
            Done
          </Badge>
        ) : (
          <Badge tone="primary" icon={StarIcon}>
            New
          </Badge>
        )}
        <Heading level={3}>At the ferry port</Heading>
        <Text>Read a short story about Istanbul.</Text>
        <Button onPress={() => setDone(!done)} fullWidth>
          {done ? 'Read again' : 'Read'}
        </Button>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="BadgeExample.tsx" %}
```tsx
import { useState } from 'react';
import { CheckCircleIcon, StarIcon } from '@tofygo/icons';
import { Badge, Button, Card, Heading, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const [done, setDone] = useState(false);

  return (
    <Card>
      <Stack gap="sm">
        {done ? (
          <Badge tone="correct" icon={CheckCircleIcon}>
            Done
          </Badge>
        ) : (
          <Badge tone="primary" icon={StarIcon}>
            New
          </Badge>
        )}
        <Heading level={3}>At the ferry port</Heading>
        <Text>Read a short story about Istanbul.</Text>
        <Button onPress={() => setDone(!done)} fullWidth>
          {done ? 'Read again' : 'Read'}
        </Button>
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
| `children` (zorunlu) | `TextContent` |  | Bir ya da iki kelime. |
| `tone` | `'neutral' \| 'primary' \| 'secondary' \| 'correct' \| 'not-yet' \| 'info' \| 'accent' \| 'danger' \| 'inverse'` | `'neutral'` | Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur. |
| `emphasis` | `'subtle' \| 'strong'` | `'subtle'` | `strong` dolu zemindir; bir ekranda bir tane yeter. |
| `icon` | `IconData` |  | `@tofygo/icons` içinden bir ikon: `icon={ListenIcon}`. |
| `size` | `'sm' \| 'md'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

<summary>Badge okur: 54 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `badge.gap` | 4 px | `inner.xs` |
| `badge.height.sm` | 28 px | `ref.size.28` |
| `badge.height.md` | 32 px | `ref.size.32` |
| `badge.padding.sm` | 12 px | `inner.md` |
| `badge.padding.md` | 12 px | `inner.md` |
| `badge.padding-block.sm` | 2 px | `ref.size.2` |
| `badge.padding-block.md` | 4 px | `inner.xs` |
| `badge.padding-icon.sm` | 4 px | `inner.xs` |
| `badge.padding-icon.md` | 4 px | `inner.xs` |
| `badge.radius` | 16 px | `radius.label` |
| `badge.strong.accent.fill` | `#ffd966` | `fill.accent.default` |
| `badge.strong.accent.text` | `#3a2462` | `text.on-accent` |
| `badge.strong.correct.fill` | `#57b269` | `fill.correct.default` |
| `badge.strong.correct.text` | `#3a2462` | `text.on-correct` |
| `badge.strong.danger.fill` | açık `#c62838`, koyu `#ff8e93` | `fill.danger.default` |
| `badge.strong.danger.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-danger` |
| `badge.strong.info.fill` | açık `#8350da`, koyu `#b596e9` | `fill.info.default` |
| `badge.strong.info.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-info` |
| `badge.strong.inverse.fill` | açık `#3a2462`, koyu `#f7f5ff` | `fill.inverse.default` |
| `badge.strong.inverse.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-inverse` |
| `badge.strong.neutral.fill` | açık `#5f5180`, koyu `#d7cbf7` | `fill.neutral.strong` |
| `badge.strong.neutral.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-neutral-strong` |
| `badge.strong.not-yet.fill` | `#ffd966` | `fill.not-yet.default` |
| `badge.strong.not-yet.text` | `#3a2462` | `text.on-not-yet` |
| `badge.strong.primary.fill` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `badge.strong.primary.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `badge.strong.secondary.fill` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `badge.strong.secondary.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-secondary` |
| `badge.subtle.accent.border` | `#ffd966` | `fill.accent.default` |
| `badge.subtle.accent.fill` | açık `#ffecb3`, koyu `#2f1d52` | `tone.notice.surface` |
| `badge.subtle.accent.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `badge.subtle.correct.border` | `#57b269` | `fill.correct.default` |
| `badge.subtle.correct.fill` | `#c8f0d0` | `fill.correct.subtle` |
| `badge.subtle.correct.text` | `#3a2462` | `text.on-correct-subtle` |
| `badge.subtle.danger.border` | açık `#c62838`, koyu `#ff8e93` | `border.danger` |
| `badge.subtle.danger.fill` | açık `#ffe4e3`, koyu `#5e2145` | `fill.danger.subtle` |
| `badge.subtle.danger.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-danger-subtle` |
| `badge.subtle.info.border` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `badge.subtle.info.fill` | açık `#e3ddfc`, koyu `#4a3175` | `fill.info.subtle` |
| `badge.subtle.info.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-info-subtle` |
| `badge.subtle.neutral.border` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `badge.subtle.neutral.fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `badge.subtle.neutral.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-neutral` |
| `badge.subtle.not-yet.border` | `#ffd966` | `fill.not-yet.default` |
| `badge.subtle.not-yet.fill` | `#ffecb3` | `fill.not-yet.subtle` |
| `badge.subtle.not-yet.text` | `#3a2462` | `text.on-not-yet-subtle` |
| `badge.subtle.primary.border` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `badge.subtle.primary.fill` | açık `#e3ddfc`, koyu `#4a3175` | `fill.primary.subtle` |
| `badge.subtle.primary.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-primary-subtle` |
| `badge.subtle.secondary.border` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `badge.subtle.secondary.fill` | açık `#e3ddfc`, koyu `#5b4386` | `fill.secondary.default` |
| `badge.subtle.secondary.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-secondary` |
| `badge.type.sm` | Atkinson Hyperlegible Next 700, 15/1.4 | `type.helper-strong` |
| `badge.type.md` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.check`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Chip</strong></td><td>Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket.</td><td><a href="chip.md">chip.md</a></td><td></td></tr><tr><td><strong>Indicator</strong></td><td>Bir parçanın köşesinde duran ve orada yeni bir şey olduğunu söyleyen küçük nokta.</td><td><a href="indicator.md">indicator.md</a></td><td></td></tr><tr><td><strong>Alert</strong></td><td>Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır.</td><td><a href="alert.md">alert.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr></tbody></table>
