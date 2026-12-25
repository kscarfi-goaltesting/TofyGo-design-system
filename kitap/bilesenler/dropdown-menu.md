---
description: "Bir butondan açılan işler listesi."
icon: layer-group
tone: welcome
keywords:
  - "DropdownMenu"
  - "açılır menü üç nokta"
  - "Açılır katman"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# DropdownMenu

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Açılır katman](grup-acilir-katman.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=dropdown-menu--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=dropdown-menu--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 3 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/dropdown-menu--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bir satır ya da kart için üçten çok iş varsa.
- Az kullanılan işler ekranda yer kaplamasın isteniyorsa.
- Listenin görünümü birkaç seçenekle değişiyorsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Yalnızca bir ya da iki iş varsa: [Button](button.md)
- Formda bir değer seçilecekse: [Select](select.md)
- Kullanıcı sayfadan sayfaya geçecekse: [SideNavigation](side-navigation.md)
- Çocuk ekranındaysa işi kendi butonuyla göster: [Button](button.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dropdown-menu/danger-last-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dropdown-menu/danger-last-yap.png" alt="Yap: Silme en sonda, ayrı bölümde ve ikonuyla duruyor."></picture></figure>

{% hint style="success" %}
**Yap.** Silme en sonda, ayrı bölümde ve ikonuyla duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dropdown-menu/danger-last-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dropdown-menu/danger-last-yapma.png" alt="Yapma: Silme, öbür satırların arasında."></picture></figure>

{% hint style="danger" %}
**Yapma.** Silme, öbür satırların arasında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Hızlı basan biri komşu satıra kayabilir. Geri alınamayan iş uzakta durursa kaza azalır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dropdown-menu/verbs-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dropdown-menu/verbs-yap.png" alt="Yap: Satırlar işi söylüyor: &quot;Rename&quot;, &quot;Print&quot;."></picture></figure>

{% hint style="success" %}
**Yap.** Satırlar işi söylüyor: "Rename", "Print".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dropdown-menu/verbs-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dropdown-menu/verbs-yapma.png" alt="Yapma: Satırlar adla başlıyor: &quot;Name&quot;, &quot;Printer&quot;."></picture></figure>

{% hint style="danger" %}
**Yapma.** Satırlar adla başlıyor: "Name", "Printer".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Menüyü açan kişi bir iş arıyor. Fiille başlayan satır basınca ne olacağını baştan söyler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dropdown-menu/few-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dropdown-menu/few-yap.png" alt="Yap: Menüde yedi ya da daha az satır var."></picture></figure>

{% hint style="success" %}
**Yap.** Menüde yedi ya da daha az satır var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dropdown-menu/few-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dropdown-menu/few-yapma.png" alt="Yapma: Menü uzun, aynı işin üç hâli ayrı satırda."></picture></figure>

{% hint style="danger" %}
**Yapma.** Menü uzun, aynı işin üç hâli ayrı satırda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Uzun liste okunmaz, taranır ve aranan iş gözden kaçar. Benzer işleri tek satırda topla, seçimi sonra sor.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dropdown-menu/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dropdown-menu/parcalar.png" alt="DropdownMenu bileşeninin numaralı parçaları: 1 Satır, 2 İkon, 3 Bölüm"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Satır.** Bir iş. En az 48 px yüksektir ve tamamına basılır.
2. **İkon.** İsteğe bağlıdır. Bir satırda varsa öbür yazılar da aynı hizada başlar.
3. **Bölüm.** İlgili satırlar birlikte durur, bölümler ince bir çizgiyle ayrılır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Satır yüksekliği | Yan boşluk | Yazı | Genişlik | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **sm** | 40 px | 16 px | 16 px | 240 px |  |
| **md** | 48 px | 16 px | 18 px | 280 px | Yetişkin |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar pencere** | 600 px altında alttan açılan panel olur, adı başlıkta görünür. |
| **Seçim satırı** | `selected` verilen satır açılıp kapanır. Basınca menü kapanmaz, art arda birkaç seçim yapılabilir. |
| **Uzun yazı** | Yazı ikinci satıra iner, kesilmez. |
| **Yer yoksa** | Menü butonun üstüne geçer. Sığmayan satırlar menünün içinde kayar. |
| **Boş hâl** | Yoktur: yapılacak iş yoksa menü butonu da konmaz. Kullanılamayan iş yerinde kapalı durur. |
| **Hata hâli** | Menü iş seçilince kapanır. Yarıda kalan işi `Toast` söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca** | Bağlı olduğu butondan büyür ve belirir. Butondaki ok yukarı döner. | `motion.open` `motion.fade` |
| **Kapanınca** | Butona doğru daha hızlı küçülür, ok aşağı döner. Açılırken kapatılırsa bulunduğu yerden döner. | `motion.close` `motion.fade` |
| **Seçim değişince** | Onay işareti belirir. | `motion.check` |

{% tabs %}

{% tab title="React" %}

{% code title="dropdown-menu.css" %}
```css
/* Açılınca */
.dropdown-menu__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.dropdown-menu__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}

.dropdown-menu__arrow {
  transition: transform var(--tg-motion-open);
}

.dropdown-menu[data-open] .dropdown-menu__arrow {
  transform: rotate(180deg);
}

/* Kapanınca */
.dropdown-menu[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}

/* Seçim değişince */
.dropdown-menu__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, settleFrom, transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Açılınca
<Animated.View
  style={[
    { transformOrigin: origin, opacity: open ? 1 : 0, transform: [{ scale: open ? 1 : t.overlay.scale }] },
    transitions([open ? t.motion.open : t.motion.close, 'transform'], [t.motion.fade, 'opacity']),
  ]}
/>

<Animated.View
  style={[
    { transform: [{ rotate: open ? '180deg' : '0deg' }] },
    transition(t.motion.open, 'transform'),
  ]}
/>

// Kapanınca
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>

// Seçim değişince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Satır fiille başlar ve en çok dört kelimedir.
- Ardından pencere açılacaksa bile sonuna üç nokta konmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Send to parents* | *Parent email sending options* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Report, button, collapsed
>
> Rename, menu item
>
> Names, checked, menu item

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter</kbd> <kbd>Boşluk ya da Aşağı ok</kbd> | Butondayken menüyü açar ve ilk satıra gider. |
| <kbd>Yukarı ok</kbd> | Butondayken menüyü açar ve son satıra gider. |
| <kbd>Yukarı ve Aşağı ok</kbd> | Satırlar arasında gezer, kapalı satırı atlar. |
| <kbd>Bir harf</kbd> | O harfle başlayan satıra gider. |
| <kbd>Escape</kbd> | Menüyü kapatır, odak butona döner. |

- Menü açıkken sayfanın kalanı okunmaz.
- Silme maddesi yalnızca rengiyle değil, ikonu ve kalın yazısıyla da ayrılır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="DropdownMenuExample.tsx" %}
```tsx
import { useState } from 'react';
import { ChevronDownIcon, EditIcon, SendIcon, TrashIcon } from '@tofygo/icons';
import { Button, DropdownMenu, Stack, Text } from '@tofygo/react';

export default function Example() {
  const [last, setLast] = useState('Nothing yet');
  const [names, setNames] = useState(true);
  return (
    <Stack gap="sm" align="start">
      <DropdownMenu
        label="Report actions"
        trigger={
          <Button variant="secondary" icon={ChevronDownIcon} iconPosition="end">
            Report
          </Button>
        }
        items={[
          { id: 'rename', label: 'Rename', icon: EditIcon, onPress: () => setLast('Rename') },
          { id: 'send', label: 'Send to parents', icon: SendIcon, onPress: () => setLast('Send to parents') },
          { id: 'names', label: 'Show names', selected: names, onPress: () => setNames(!names) },
          { id: 'delete', label: 'Delete this report', icon: TrashIcon, tone: 'danger', onPress: () => setLast('Delete this report') },
        ]}
      />
      <Text tone="soft">Last action: {last}</Text>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="DropdownMenuExample.tsx" %}
```tsx
import { useState } from 'react';
import { ChevronDownIcon, EditIcon, SendIcon, TrashIcon } from '@tofygo/icons';
import { Button, DropdownMenu, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const [last, setLast] = useState('Nothing yet');
  const [names, setNames] = useState(true);
  return (
    <Stack gap="sm" align="start">
      <DropdownMenu
        label="Report actions"
        trigger={
          <Button variant="secondary" icon={ChevronDownIcon} iconPosition="end">
            Report
          </Button>
        }
        items={[
          { id: 'rename', label: 'Rename', icon: EditIcon, onPress: () => setLast('Rename') },
          { id: 'send', label: 'Send to parents', icon: SendIcon, onPress: () => setLast('Send to parents') },
          { id: 'names', label: 'Show names', selected: names, onPress: () => setNames(!names) },
          { id: 'delete', label: 'Delete this report', icon: TrashIcon, tone: 'danger', onPress: () => setLast('Delete this report') },
        ]}
      />
      <Text tone="soft">Last action: {last}</Text>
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
| `trigger` (zorunlu) | `ReactElement` |  | Menüyü açan Button ya da IconButton. |
| `label` (zorunlu) | `string` |  | Menünün adı: "Report actions". |
| `items` (zorunlu) | `readonly MenuEntry[]` |  | Silme maddesi en sonda durur. |
| `open` | `boolean` |  | Açık mı? Verilirse siz yönetirsiniz. |
| `onOpenChange` | `(open: boolean) => void` |  | Açılınca `true`, kapanınca `false` ile çalışır. |
| `size` | `'sm' \| 'md'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ContextMenu</strong></td><td>Bir satır ya da kart için sağ tıkla, uzun basarak veya üç noktayla açılan menü.</td><td><a href="context-menu.md">context-menu.md</a></td><td></td></tr><tr><td><strong>Select</strong></td><td>Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar.</td><td><a href="select.md">select.md</a></td><td></td></tr><tr><td><strong>Popover</strong></td><td>Bir butonun yanında açılan, ekranı kapatmayan küçük bilgi paneli.</td><td><a href="popover.md">popover.md</a></td><td></td></tr><tr><td><strong>Toolbar</strong></td><td>Aynı içerik üstünde çalışan ikonlu işler, yalnızca yetişkin ekranında.</td><td><a href="toolbar.md">toolbar.md</a></td><td></td></tr></tbody></table>
