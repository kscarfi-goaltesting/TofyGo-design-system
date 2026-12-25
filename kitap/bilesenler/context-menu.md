---
description: "Bir satır ya da kart için sağ tıkla, uzun basarak veya üç noktayla açılan menü."
icon: layer-group
tone: welcome
keywords:
  - "ContextMenu"
  - "sağ tık menüsü uzun basma menüsü"
  - "Açılır katman"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ContextMenu

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Açılır katman](grup-acilir-katman.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=context-menu--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=context-menu--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 2 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/context-menu--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bir listedeki her satırın aynı birkaç işi varsa.
- Masaüstünde hızlı çalışan öğretmene kısa yol verilecekse.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Tek bir buton yetiyorsa: [Button](button.md)
- Menü bir satıra değil sayfaya aitse: [DropdownMenu](dropdown-menu.md)
- Satırın tek işi açılmaksa: [ListItem](list-item.md)
- Telefonda satırı kaydırarak yapılacak tek iş varsa: [SwipeActions](swipe-actions.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/context-menu/name-it-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/context-menu/name-it-yap.png" alt="Yap: Butonun adı hangi satır olduğunu söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Butonun adı hangi satır olduğunu söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/context-menu/name-it-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/context-menu/name-it-yapma.png" alt="Yapma: Bütün butonların adı &quot;More&quot;."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bütün butonların adı "More".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu listeyi gezerken yalnızca adı duyar. On tane "More" hangisinin ne olduğunu söylemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/context-menu/main-visible-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/context-menu/main-visible-yap.png" alt="Yap: En çok yapılan iş satırın kendisinde duruyor."></picture></figure>

{% hint style="success" %}
**Yap.** En çok yapılan iş satırın kendisinde duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/context-menu/main-visible-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/context-menu/main-visible-yapma.png" alt="Yapma: Satır basılmıyor, açmak için bile menü gerekiyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Satır basılmıyor, açmak için bile menü gerekiyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Menü bir adım daha demektir. Günde on kez yapılan iş tek dokunuşta olmalı.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/context-menu/same-order-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/context-menu/same-order-yap.png" alt="Yap: Her satırın menüsü aynı sırada."></picture></figure>

{% hint style="success" %}
**Yap.** Her satırın menüsü aynı sırada.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/context-menu/same-order-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/context-menu/same-order-yapma.png" alt="Yapma: Sıra satırdan satıra değişiyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sıra satırdan satıra değişiyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi üçüncü satırdan sonra okumadan basar. Sıra değişirse yanlış işi yapar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/context-menu/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/context-menu/parcalar.png" alt="ContextMenu bileşeninin numaralı parçaları: 1 İçerik, 2 Menü butonu"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **İçerik.** Sağ tıklanan ya da uzun basılan alan.
2. **Menü butonu.** Aynı menüyü açar. Kaldırılamaz: gizli hareketi bilmeyen de işi bulur.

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
| **Sağ tık** | Menü tıklanan noktada açılır. Tarayıcının kendi menüsü çıkmaz. |
| **Uzun basış** | Telefonda satıra uzun basınca açılır. Kısa dokunuş satırın kendi işini yapar. |
| **Dar pencere** | 600 px altında alttan açılan panel olur. |
| **iPhone tarayıcısı** | Safari uzun basışı bildirmez. Orada üç nokta butonu kullanılır. |
| **Uzun metin** | İşin adı alt satıra iner, kesilmez. Sığmayan satırlar menünün içinde kayar. |
| **Boş hâl** | Yoktur: yapılacak iş yoksa satır menüyle sarılmaz. |
| **Hata hâli** | Menü iş seçilince kapanır. Yarıda kalan işi `Toast` söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca** | Sağ tıkta basılan noktadan, uzun basışta ve butonla menü butonundan büyür. | `motion.open` `motion.fade` |
| **Kapanınca** | Çıktığı yere doğru daha hızlı küçülür. Açılırken kapatılırsa bulunduğu yerden döner. | `motion.close` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="context-menu.css" %}
```css
/* Açılınca */
.context-menu__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.context-menu__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}

/* Kapanınca */
.context-menu[data-closing] {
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

{% endtab %}

{% endtabs %}

## Metin

- Butonun adı "More for" ile başlar ve satırın adını taşır.
- Satırlar fiille başlar.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *More for Class 4B* | *Options* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Class 4B, button
>
> More for Class 4B, button, collapsed

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Önce satıra, sonra menü butonuna gider. |
| <kbd>Menü tuşu ya da Shift ve F10</kbd> | Odaktaki satırın menüsünü açar. |
| <kbd>Yukarı ve Aşağı ok</kbd> | Menünün satırları arasında gezer. |
| <kbd>Escape</kbd> | Menüyü kapatır. Odak açıldığı yere döner: satıra ya da butona. |

- Hiçbir iş yalnızca sağ tıkla ya da uzun basışla yapılmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ContextMenuExample.tsx" %}
```tsx
import { useState } from 'react';
import { ClassIcon, EditIcon, TrashIcon } from '@tofygo/icons';
import { AlertDialog, Card, ContextMenu, List, ListItem, Text } from '@tofygo/react';

export default function Example() {
  const [classes, setClasses] = useState(['Class 4A', 'Class 4B', 'Class 5A']);
  const [last, setLast] = useState('');
  // Silinen sınıf geri gelmez: menüdeki iş önce sorar.
  const [leaving, setLeaving] = useState('');
  const [asking, setAsking] = useState(false);
  return (
    <Card>
      <List label="Classes" divided>
        {classes.map((name) => (
          <ContextMenu
            key={name}
            label={`More for ${name}`}
            items={[
              { id: 'rename', label: 'Rename', icon: EditIcon, onPress: () => setLast(`Rename ${name}`) },
              { id: 'delete', label: 'Delete class', icon: TrashIcon, tone: 'danger', onPress: () => (setLeaving(name), setAsking(true)) },
            ]}
          >
            <ListItem title={name} icon={ClassIcon} onPress={() => setLast(`Open ${name}`)} />
          </ContextMenu>
        ))}
      </List>
      {last !== '' && <Text tone="soft">{last}</Text>}
      <AlertDialog
        open={asking}
        onOpenChange={setAsking}
        title={`Delete ${leaving}?`}
        description="Its reports are deleted too. This cannot be undone."
        confirmLabel="Delete class"
        cancelLabel="Keep class"
        onConfirm={() => setClasses(classes.filter((name) => name !== leaving))}
      />
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ContextMenuExample.tsx" %}
```tsx
import { useState } from 'react';
import { ClassIcon, EditIcon, TrashIcon } from '@tofygo/icons';
import { AlertDialog, Card, ContextMenu, List, ListItem, Text } from '@tofygo/react-native';

export default function Example() {
  const [classes, setClasses] = useState(['Class 4A', 'Class 4B', 'Class 5A']);
  const [last, setLast] = useState('');
  // Silinen sınıf geri gelmez: menüdeki iş önce sorar.
  const [leaving, setLeaving] = useState('');
  const [asking, setAsking] = useState(false);
  return (
    <Card>
      <List label="Classes" divided>
        {classes.map((name) => (
          <ContextMenu
            key={name}
            label={`More for ${name}`}
            items={[
              { id: 'rename', label: 'Rename', icon: EditIcon, onPress: () => setLast(`Rename ${name}`) },
              { id: 'delete', label: 'Delete class', icon: TrashIcon, tone: 'danger', onPress: () => (setLeaving(name), setAsking(true)) },
            ]}
          >
            <ListItem title={name} icon={ClassIcon} onPress={() => setLast(`Open ${name}`)} />
          </ContextMenu>
        ))}
      </List>
      {last !== '' && <Text tone="soft">{last}</Text>}
      <AlertDialog
        open={asking}
        onOpenChange={setAsking}
        title={`Delete ${leaving}?`}
        description="Its reports are deleted too. This cannot be undone."
        confirmLabel="Delete class"
        cancelLabel="Keep class"
        onConfirm={() => setClasses(classes.filter((name) => name !== leaving))}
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
| `children` (zorunlu) | `ReactNode` |  | Üzerinde menü açılan parça. |
| `label` (zorunlu) | `string` |  | Menünün ve görünen butonun adı. |
| `items` (zorunlu) | `readonly MenuEntry[]` |  | Menüdeki işler, ayraçlar ve başlıklar. |
| `size` | `'sm' \| 'md'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

Doğrudan okuduğu anlamsal değerler: `space.xs`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>DropdownMenu</strong></td><td>Bir butondan açılan işler listesi.</td><td><a href="dropdown-menu.md">dropdown-menu.md</a></td><td></td></tr><tr><td><strong>SwipeActions</strong></td><td>iOS ve Android’de satırı kaydırınca çıkan ve satırdaki menüde de duran en fazla iki iş.</td><td><a href="swipe-actions.md">swipe-actions.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr><tr><td><strong>Table</strong></td><td>Aynı türden kayıtları sütunlarla yan yana gösterir; dar kapta her satır bir kart olur.</td><td><a href="table.md">table.md</a></td><td></td></tr></tbody></table>
