---
description: "Bir butona bağlı, bir cümlelik açıklama."
icon: layer-group
tone: welcome
keywords:
  - "Tooltip"
  - "bilgi balonu açıklama balonu"
  - "Açılır katman"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Tooltip

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Açılır katman](grup-acilir-katman.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=tooltip--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=tooltip--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/tooltip--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Yazısız bir ikon butonunun işi daha açık anlatılacaksa.
- Bir terim ya da sayı için kısa bir not gerekiyorsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Bilgi olmadan iş yapılamıyorsa, onu ekrana yaz: [Text](text.md)
- İçinde buton, bağlantı ya da resim olacaksa: [Popover](popover.md)
- Bir alanın nasıl doldurulacağı anlatılacaksa, alanın açıklamasını kullan: [TextField](text-field.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tooltip/extra-only-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tooltip/extra-only-yap.png" alt="Yap: Açıklama, zaten anlaşılan şeye ek bilgi veriyor."></picture></figure>

{% hint style="success" %}
**Yap.** Açıklama, zaten anlaşılan şeye ek bilgi veriyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tooltip/extra-only-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tooltip/extra-only-yapma.png" alt="Yapma: Bilmeden devam edilemeyecek kural balonda saklı."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bilmeden devam edilemeyecek kural balonda saklı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Balonu kimse açmak zorunda değil. Gizli duran kural, okunmamış kuraldır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tooltip/not-the-name-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tooltip/not-the-name-yap.png" alt="Yap: Balon yeni bir şey söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Balon yeni bir şey söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tooltip/not-the-name-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tooltip/not-the-name-yapma.png" alt="Yapma: Balon, butonun yazısını yineliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Balon, butonun yazısını yineliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu ikisini art arda okur. Aynı sözü iki kez duymak zaman kaybettirir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tooltip/one-sentence-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tooltip/one-sentence-yap.png" alt="Yap: Tek kısa cümle."></picture></figure>

{% hint style="success" %}
**Yap.** Tek kısa cümle.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tooltip/one-sentence-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tooltip/one-sentence-yapma.png" alt="Yapma: Bir paragraf."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bir paragraf.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Balon parmak ya da fare ayrılınca kapanır. Uzun yazı bitmeden kaybolur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tooltip/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tooltip/parcalar.png" alt="Tooltip bileşeninin numaralı parçaları: 1 Balon, 2 Buton"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Balon.** Ters renkli zemin ve en çok bir cümle. En geniş hâli 280 px.
2. **Buton.** Açıklamanın bağlı olduğu buton. Verilmezse bilgi butonu çizilir.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Fare** | Butonun üstünde yarım saniye durunca açılır. Fare balona geçerse açık kalır. |
| **Klavye** | Odak butona gelince beklemeden açılır. |
| **Dokunma** | Bilgi butonuna dokununca açılır. İş yapan butonda yarım saniye basılı tutunca açılır ve butonun işi yapılmaz. |
| **Yer yoksa** | Karşı yana geçer ve ekranın kenarından 8 px içeride kalır. |
| **Menüyle birlikte** | Menü açan butonu da sarabilir. İkisi aynı butona bağlanır. |
| **Dar kap** | Balon en çok 280 px genişler ve ekranın iki kenarından içeride kalır. |
| **Uzun metin** | Cümle balonun içinde alt satıra iner. İki cümleyi aşıyorsa `Popover` kullanılır. |
| **Boş hâl** | Yoktur: açıklaması olmayan butona sarılmaz. |
| **Hata hâli** | Hata balonda söylenmez, çünkü dokununca kapanır. Alanın mesajı ya da `Alert` kullanılır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca ve kapanınca** | Butonuna bakan kenarından büyür ve belirir. Kapanınca oraya doğru küçülür. | `motion.close` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="tooltip.css" %}
```css
/* Açılınca ve kapanınca */
.tooltip[data-closing] {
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
import { transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Açılınca ve kapanınca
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

- Tek cümle yazılır, sonuna nokta konur.
- Butonun adı balonda yinelenmez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *One stamp for each city.* | *This is the stamp section of your passport.* |
| Yetişkin | *Prints both sides of the page.* | *Print* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> More info, button, One stamp for each city.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Butona gelince balonu açar, ayrılınca kapatır. |
| <kbd>Escape</kbd> | Yalnızca balonu kapatır, içinde durduğu pencere açık kalır. |

- Açıklama butona her zaman bağlıdır. Ekran okuyucu balonun görünmesini beklemez.
- Balonun içine odak girmez.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="TooltipExample.tsx" %}
```tsx
import { PrinterIcon } from '@tofygo/icons';
import { IconButton, Stack, Text, Tooltip } from '@tofygo/react';

export default function Example() {
  return (
    <Stack gap="md">
      <Stack direction="horizontal" gap="xs" align="center">
        <Text strong>23 days on the road</Text>
        <Tooltip content="Days with at least one task." label="About this number" />
      </Stack>
      <Tooltip content="Prints both sides of the page." placement="end">
        <IconButton icon={PrinterIcon} label="Print" variant="secondary" />
      </Tooltip>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="TooltipExample.tsx" %}
```tsx
import { PrinterIcon } from '@tofygo/icons';
import { IconButton, Stack, Text, Tooltip } from '@tofygo/react-native';

export default function Example() {
  return (
    <Stack gap="md">
      <Stack direction="horizontal" gap="xs" align="center">
        <Text strong>23 days on the road</Text>
        <Tooltip content="Days with at least one task." label="About this number" />
      </Stack>
      <Tooltip content="Prints both sides of the page." placement="end">
        <IconButton icon={PrinterIcon} label="Print" variant="secondary" />
      </Tooltip>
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
| `content` (zorunlu) | `string` |  | En fazla bir cümle. |
| `children` | `ReactElement` |  | Bilginin bağlı olduğu buton. Verilmezse bir bilgi butonu çizilir. |
| `label` | `string` |  | Bilgi butonunun adı. Verilmezse "More info". |
| `placement` | `'top' \| 'bottom' \| 'start' \| 'end'` | `'top'` | Hangi yanda açılsın? Sığmazsa karşı yana geçer. |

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

<summary>Tooltip okur: 10 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `overlay.edge` | 12 px | `inner.md` |
| `overlay.scale` | 0.96 | `scale.layer` |
| `tooltip.fill` | açık `#3a2462`, koyu `#f7f5ff` | `surface.inverse` |
| `tooltip.gap` | 8 px | `space.xs` |
| `tooltip.padding` | 12 px | `inner.md` |
| `tooltip.padding-block` | 8 px | `inner.sm` |
| `tooltip.radius` | 12 px | `radius.control.xs` |
| `tooltip.text` | açık `#ffffff`, koyu `#3a2462` | `text.inverse` |
| `tooltip.type` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `tooltip.width` | 280 px | `ref.size.280` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.close` `motion.fade`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Popover</strong></td><td>Bir butonun yanında açılan, ekranı kapatmayan küçük bilgi paneli.</td><td><a href="popover.md">popover.md</a></td><td></td></tr><tr><td><strong>IconButton</strong></td><td>Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.</td><td><a href="icon-button.md">icon-button.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="text.md">text.md</a></td><td></td></tr></tbody></table>
