---
description: "Uzun içeriği ekranın bir bölümünde kaydıran, devamı olduğunu gösteren alan."
icon: align-left
tone: record
keywords:
  - "ScrollArea"
  - "kaydırma alanı"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ScrollArea

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=scroll-area--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=scroll-area--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/scroll-area--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Kartın içindeki kelime listesi ekranı itecekse.
- Geniş bir tablo ya da şema telefonda yana kayacaksa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Bütün ekran kayacaksa: sayfanın kendisi kayar: [SafeAreaScreen](safe-area-screen.md)
- Kartlar tek tek gezilecekse: [Carousel](carousel.md)
- Uzun metin istenince açılacaksa: [Collapsible](collapsible.md)
- Çocuk çipler arasından seçecekse: sığmayan alt satıra iner: [Stack](stack.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scroll-area/cut-a-line-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scroll-area/cut-a-line-yap.png" alt="Yap: Son satır yarım görünüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Son satır yarım görünüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scroll-area/cut-a-line-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scroll-area/cut-a-line-yapma.png" alt="Yapma: Alan tam satır arasında bitiyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Alan tam satır arasında bitiyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yarım satır "devamı var" der. Tam yerinde biten liste bitmiş sanılır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scroll-area/one-scroll-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scroll-area/one-scroll-yap.png" alt="Yap: Ekranda tek kayan alan var."></picture></figure>

{% hint style="success" %}
**Yap.** Ekranda tek kayan alan var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scroll-area/one-scroll-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scroll-area/one-scroll-yapma.png" alt="Yapma: Kayan sayfanın içinde iki kayan alan var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Kayan sayfanın içinde iki kayan alan var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Parmak sayfayı kaydırmak isterken alana takılır. Bir alan yeter.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scroll-area/not-main-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scroll-area/not-main-yap.png" alt="Yap: Soru ekranda, liste alanda."></picture></figure>

{% hint style="success" %}
**Yap.** Soru ekranda, liste alanda.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scroll-area/not-main-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scroll-area/not-main-yapma.png" alt="Yapma: Sorunun kendisi kayan alanın içinde."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sorunun kendisi kayan alanın içinde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk soruyu ve şıkları birlikte görmelidir. Kaybolan soru yeniden aranır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scroll-area/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scroll-area/parcalar.png" alt="ScrollArea bileşeninin numaralı parçaları: 1 Alan, 2 Devam çizgisi"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Alan.** Yüksekliği sınırlıdır, içindeki kayar.
2. **Devam çizgisi.** O uçta devamı varsa görünür. Sona gelince silinir.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Yükseklik** | 200, 320 ya da 480 px. İçerik kısaysa alan da kısadır. |
| **Boş hâl** | İçerik yoksa ya da sığıyorsa alan kaymaz. Çizgi ve Tab durağı da olmaz. |
| **Yana kayma** | İçerik doğal genişliğinde durur, sayfa taşmaz. |
| **Kenardaki satır** | Seçili satırın zemini ve odak halkası alanın kenarında kesilmez. İçerik yine başlıkla aynı hizada başlar. |
| **Kaydırma çubuğu** | Sistemin çubuğudur. Yeniden çizilmez, yalnızca rengi uyar. |
| **Dar kap** | Kabının genişliğini doldurur. Yazılar alt satıra iner, alan uzamaz ve içi kayar. |
| **Uzun metin** | Alanın içinde kayar. Devamı olduğunu kenardaki çizgi gösterir. |
| **Hata hâli** | Yoktur: yalnızca kaydırır. Yüklenemeyen içeriğin yerine `Alert` konur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Uca gelince** | Devam çizgisi silinir, karşı uçtaki belirir. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="scroll-area.css" %}
```css
/* Uca gelince */
.scroll-area {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Uca gelince
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- `label` alanın içinde ne olduğunu söyler, ekranda görünmez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Words* | *Scroll down to see more* |
| Yetişkin | *Class list* | *Scrollable area* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Words, group

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Kayan alana gelir. Sığan alanda durmaz. |
| <kbd>Ok tuşları</kbd> | Kaydırır. |
| <kbd>Home ve End</kbd> | Başa ve sona gider. |

- Adı zorunludur: ekran okuyucu nereye geldiğini bununla söyler.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ScrollAreaExample.tsx" %}
```tsx
import { Card, Heading, List, ListItem, ScrollArea, Stack } from '@tofygo/react';

const words = ['apple', 'backpack', 'bicycle', 'bottle', 'bread', 'bridge', 'camera', 'clock', 'flower', 'key', 'map', 'orange'];

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={3}>Words</Heading>
        <ScrollArea label="Words" maxHeight="sm">
          <List>
            {words.map((word) => (
              <ListItem key={word} size="md" title={word} />
            ))}
          </List>
        </ScrollArea>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ScrollAreaExample.tsx" %}
```tsx
import { Card, Heading, List, ListItem, ScrollArea, Stack } from '@tofygo/react-native';

const words = ['apple', 'backpack', 'bicycle', 'bottle', 'bread', 'bridge', 'camera', 'clock', 'flower', 'key', 'map', 'orange'];

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={3}>Words</Heading>
        <ScrollArea label="Words" maxHeight="sm">
          <List>
            {words.map((word) => (
              <ListItem key={word} size="md" title={word} />
            ))}
          </List>
        </ScrollArea>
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
| `children` (zorunlu) | `ReactNode` |  | Kaba sığmayınca kayar. Devamı olan uçta düz bir çizgi belirir. |
| `label` (zorunlu) | `string` |  | Alanın adı: "Word list". Klavyeyle gelen ve ekran okuyucu kullanan duyar. |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | `horizontal` içerik kendi genişliğinde durur, sığmak için sıkışmaz. |
| `maxHeight` | `'sm' \| 'md' \| 'lg'` | `'md'` | Dikeyde en büyük yükseklik: 200, 320 ya da 480 px. |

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

<summary>ScrollArea okur: 8 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `list-item.bleed` | 12 px | `inner.md` |
| `scroll-area.edge` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `scroll-area.height.sm` | 200 px | `ref.size.200` |
| `scroll-area.height.md` | 320 px | `ref.size.320` |
| `scroll-area.height.lg` | 480 px | `ref.size.480` |
| `scroll-area.line` | 2 px | `line-width.divider` |
| `scroll-area.radius` | 16 px | `radius.inner` |
| `scroll-area.thumb` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.focus` `motion.fade` `offset.focus`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Carousel</strong></td><td>Aynı türden birkaç kartı yana dizer; parmakla ya da butonla tek tek gezilir.</td><td><a href="carousel.md">carousel.md</a></td><td></td></tr><tr><td><strong>Collapsible</strong></td><td>İçeriğin devamını yerinde açan tek buton.</td><td><a href="collapsible.md">collapsible.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr></tbody></table>
