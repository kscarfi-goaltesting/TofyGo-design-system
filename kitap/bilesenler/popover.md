---
description: "Bir butonun yanında açılan, ekranı kapatmayan küçük bilgi paneli."
icon: layer-group
tone: welcome
keywords:
  - "Popover"
  - "açılır kutu küçük panel"
  - "Açılır katman"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Popover

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Açılır katman](grup-acilir-katman.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=popover--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=popover--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 3 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/popover--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bir kelimenin anlamı ya da kısa bir açıklama gerekiyorsa.
- Yetişkin ekranında bir satırın birkaç ayarı değişecekse.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Bir karar verilmesi gerekiyorsa: [Dialog](dialog.md)
- Yalnızca iş listesiyse: [DropdownMenu](dropdown-menu.md)
- Bir butonun adını söyleyecekse: [Tooltip](tooltip.md)
- Bilgi her çocuğa gerekliyse: [Alert](alert.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/popover/little-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/popover/little-yap.png" alt="Yap: Panelde tek bir bilgi var."></picture></figure>

{% hint style="success" %}
**Yap.** Panelde tek bir bilgi var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/popover/little-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/popover/little-yapma.png" alt="Yapma: Panelin içinde uzun bir metin var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Panelin içinde uzun bir metin var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Küçük panelde uzun metin kaydırılır ve çocuk nerede kaldığını yitirir. Uzun içerik kendi ekranını ister.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/popover/title-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/popover/title-yap.png" alt="Yap: Başlık, dokunulan kelimeyi yineliyor."></picture></figure>

{% hint style="success" %}
**Yap.** Başlık, dokunulan kelimeyi yineliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/popover/title-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/popover/title-yapma.png" alt="Yapma: Başlık &quot;Info&quot; diyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Başlık "Info" diyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Panel açılınca göz yer değiştirir. Aynı kelimeyi görmek nereye bakıldığını hatırlatır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/popover/no-second-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/popover/no-second-yap.png" alt="Yap: Panelde ikinci bir panel açılmıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Panelde ikinci bir panel açılmıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/popover/no-second-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/popover/no-second-yapma.png" alt="Yapma: Panelin içindeki buton bir panel daha açıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Panelin içindeki buton bir panel daha açıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Üst üste iki panelde Escape hangisini kapatacak belli olmaz. Geri dönmek de zorlaşır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/popover/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/popover/parcalar.png" alt="Popover bileşeninin numaralı parçaları: 1 Başlık, 2 Kapatma butonu, 3 İçerik"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Başlık.** Panelin adı. Ekran okuyucu paneli bununla duyurur.
2. **Kapatma butonu.** Her zaman vardır. Dışarı dokunmak ve Escape de kapatır.
3. **İçerik.** Bir iki cümle, bir görsel ya da kısa bir form.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Genişlik | İç boşluk | Varsayılan |
| --- | --- | --- | --- |
| **sm** | 280 px | 20 px | Her ekranda |
| **md** | 360 px | 20 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar pencere** | 600 px ve altında alttan açılan panele dönüşür, içerik aynı kalır. |
| **Yer yoksa** | İstenen yöne sığmazsa karşı yana geçer, pencerenin dışına taşmaz. |
| **Uzun içerik** | Panelin içi kayar. Başlık ve kapatma butonu yerinde durur. |
| **Kapanınca** | Odak, paneli açan butona döner. |
| **Boş hâl** | Yoktur: söyleyecek bir şey yoksa buton da konmaz. |
| **Hata hâli** | Kendi hata hâli yoktur. İçerik gelemezse panelin içine bir cümle yazılır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca** | Bağlı olduğu butondan büyür ve belirir. | `motion.open` `motion.fade` |
| **Kapanınca** | Butona doğru daha hızlı küçülür. Açılırken kapatılırsa bulunduğu yerden döner. | `motion.close` `motion.fade` |
| **Dar pencerede** | Alttan yükselir, başlığından tutulup aşağı çekilince kapanır. | `motion.sheet` |

{% tabs %}

{% tab title="React" %}

{% code title="popover.css" %}
```css
/* Açılınca */
.popover__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.popover__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}

/* Kapanınca */
.popover[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}
```
{% endcode %}

{% code title="Alttan gelen panel" %}
```css
.panel {
  inset-block: auto 0;
  inline-size: 100%;
  max-inline-size: none;
  margin: 0;
  padding: var(--tg-space-lg) var(--tg-space-md);
  border: 0;
  border-radius: var(--tg-radius-card) var(--tg-radius-card) 0 0;
  background-color: var(--tg-surface-overlay);
  color: var(--tg-text-default);
  opacity: 0;
  transform: translateY(100%);

  /* Kapanırken: yerinden kalkar gibi hızla iner. */
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close),
    display var(--tg-motion-close) allow-discrete,
    overlay var(--tg-motion-close) allow-discrete;
}

.panel[open] {
  opacity: 1;
  transform: none;

  /* Açılırken: alttan akar. */
  transition:
    transform var(--tg-motion-sheet),
    opacity var(--tg-motion-fade),
    display var(--tg-motion-sheet) allow-discrete,
    overlay var(--tg-motion-sheet) allow-discrete;

  @starting-style {
    opacity: 0;
    transform: translateY(100%);
  }
}

.panel::backdrop {
  background-color: var(--tg-scrim);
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

// Açılınca
<Animated.View
  style={[
    { transformOrigin: origin, opacity: open ? 1 : 0, transform: [{ scale: open ? 1 : t.overlay.scale }] },
    transitions([open ? t.motion.open : t.motion.close, 'transform'], [t.motion.fade, 'opacity']),
  ]}
/>

// Kapanınca
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>
```
{% endcode %}

{% code title="Alttan gelen panel" %}
```tsx
import { useState } from 'react';
import { Modal, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Button, Stack, Text, animate, slideUp, useTokens } from '@tofygo/react-native';

export default function Panel() {
  const t = useTokens();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="secondary" onPress={() => setOpen(true)}>
        Open
      </Button>
      <Modal visible={open} transparent onRequestClose={() => setOpen(false)}>
        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: t.scrim }}>
          <Animated.View
            style={[
              { padding: t.space.lg, borderTopLeftRadius: t.radius.card, borderTopRightRadius: t.radius.card, backgroundColor: t.surface.overlay },
              // Alttan akar.
              animate([slideUp, t.motion.sheet]),
            ]}
          >
            <Stack gap="md">
              <Text size="question">Next stop: London</Text>
              <Button onPress={() => setOpen(false)}>Close</Button>
            </Stack>
          </Animated.View>
        </View>
      </Modal>
    </>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık bir ya da iki kelimedir.
- İçerik çocukta en çok bir cümle, yetişkinde en çok üç cümledir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *You put your clothes in it.* | *A suitcase is a rectangular container used for transporting clothes.* |
| Yetişkin | *Reports go out every Monday.* | *Info* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> About this word, button, collapsed
>
> Suitcase, dialog

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter ya da Boşluk</kbd> | Butondayken paneli açar, odak panele geçer. |
| <kbd>Tab</kbd> | Panelin içinde gezer, dışarı çıkmaz. |
| <kbd>Escape</kbd> | Kapatır, odak butona döner. |

- Klavyeyle açılınca odak halkası panelin çevresinde görünür.
- Panel açıkken sayfanın kalanı okunmaz.
- Android geri tuşu ve iOS’ta iki parmakla Z çizmek paneli kapatır.
- Üstüne gelince açılmaz: dokunmatik ekranda ve klavyede de aynı çalışsın diye dokunuş ister.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="PopoverExample.tsx" %}
```tsx
import { InfoIcon } from '@tofygo/icons';
import { Button, Popover, Stack, Text } from '@tofygo/react';

export default function Example() {
  return (
    <Stack gap="sm" align="start">
      <Text>Deniz put a map in the suitcase.</Text>
      <Popover
        title="Suitcase"
        trigger={
          <Button variant="secondary" icon={InfoIcon}>
            Suitcase
          </Button>
        }
      >
        <Text>You put your clothes in it.</Text>
      </Popover>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="PopoverExample.tsx" %}
```tsx
import { InfoIcon } from '@tofygo/icons';
import { Button, Popover, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  return (
    <Stack gap="sm" align="start">
      <Text>Deniz put a map in the suitcase.</Text>
      <Popover
        title="Suitcase"
        trigger={
          <Button variant="secondary" icon={InfoIcon}>
            Suitcase
          </Button>
        }
      >
        <Text>You put your clothes in it.</Text>
      </Popover>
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
| `trigger` (zorunlu) | `ReactElement` |  | Paneli açan Button, IconButton ya da Chip. |
| `title` (zorunlu) | `string` |  | İçinde ne olduğu: "Suitcase". Panelin başlığı olarak durur, açılınca okunur. |
| `children` (zorunlu) | `ReactNode` |  | Kutunun içeriği. |
| `open` | `boolean` |  | Açık mı? Verilirse siz yönetirsiniz. |
| `defaultOpen` | `boolean` |  | İlk hâli açık olsun mu? Sonrasını bileşen kendisi yönetir. |
| `onOpenChange` | `(open: boolean) => void` |  | Açılınca `true`, kapanınca `false` ile çalışır. |
| `placement` | `'top' \| 'bottom' \| 'start' \| 'end'` | `'bottom'` | İstenen yön. Sığmazsa kendisi değiştirir. |
| `size` | `'sm' \| 'md'` | `'sm'` | Genişlik: 280 ya da 360 px. |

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

<summary>Popover okur: 3 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `popover.padding` | 20 px | `inner.xl` |
| `popover.width.sm` | 280 px | `ref.size.280` |
| `popover.width.md` | 360 px | `ref.size.360` |

</details>

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Tooltip</strong></td><td>Bir butona bağlı, bir cümlelik açıklama.</td><td><a href="tooltip.md">tooltip.md</a></td><td></td></tr><tr><td><strong>Dialog</strong></td><td>Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere.</td><td><a href="dialog.md">dialog.md</a></td><td></td></tr><tr><td><strong>Sheet</strong></td><td>Ekranın altından gelen, parmakla aşağı çekilerek kapanan panel.</td><td><a href="sheet.md">sheet.md</a></td><td></td></tr><tr><td><strong>DropdownMenu</strong></td><td>Bir butondan açılan işler listesi.</td><td><a href="dropdown-menu.md">dropdown-menu.md</a></td><td></td></tr></tbody></table>
