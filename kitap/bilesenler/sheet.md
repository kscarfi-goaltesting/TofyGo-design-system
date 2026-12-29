---
description: "Ekranın altından gelen, parmakla aşağı çekilerek kapanan panel."
icon: layer-group
tone: welcome
keywords:
  - "Sheet"
  - "alttan panel alt panel çekmece"
  - "bottom sheet drawer modal"
  - "Açılır katman"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Sheet

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Açılır katman](grup-acilir-katman.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 3 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/sheet--belge) |

## Ne zaman kullanılır

- Bulunulan ekrana bağlı bir liste ya da seçim gösterilecekse.
- Telefonda başparmağın yetişeceği yerde birkaç seçenek sunulacaksa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=sheet--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=sheet--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Bir karar isteniyorsa: [Dialog](dialog.md)
- Bir butona bağlı kısa bir açıklamaysa: [Popover](popover.md)
- İçerik başlı başına bir sayfaysa yeni ekran açın: [ScreenTransition](screen-transition.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sheet/one-layer-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sheet/one-layer-yap.png" alt="Doğru: Panelin içinde tek bir iş var."></picture></figure>

{% hint style="success" %}
**Doğru.** Panelin içinde tek bir iş var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sheet/one-layer-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sheet/one-layer-yapma.png" alt="Yanlış: Panel içinden ikinci bir panel açılıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Panel içinden ikinci bir panel açılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Üst üste iki panelde çocuk nereye döneceğini bilemez. İkinci adım gerekiyorsa içeriği değiştirin.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sheet/short-first-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sheet/short-first-yap.png" alt="Doğru: İçerik kısaysa panel de kısa."></picture></figure>

{% hint style="success" %}
**Doğru.** İçerik kısaysa panel de kısa.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sheet/short-first-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sheet/short-first-yapma.png" alt="Yanlış: Tek cümle için bütün ekran kaplanıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Tek cümle için bütün ekran kaplanıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Arkadaki ekran göründükçe çocuk nerede olduğunu bilir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sheet/title-says-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sheet/title-says-yap.png" alt="Doğru: Başlık içeriği söylüyor: &quot;New words&quot;."></picture></figure>

{% hint style="success" %}
**Doğru.** Başlık içeriği söylüyor: "New words".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sheet/title-says-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sheet/title-says-yapma.png" alt="Yanlış: Başlık &quot;Options&quot; ya da &quot;Menu&quot;."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Başlık "Options" ya da "Menu".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Panel ekranın bir bölümünü kapatır. Başlık, neden geldiğini tek bakışta anlatmalı.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sheet/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sheet/parcalar.png" alt="Sheet bileşeninin numaralı parçaları: 1 Tutamak, 2 Başlık, 3 Kapatma, 4 İçerik, 5 Butonlar"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Tutamak.** Panelin çekilebildiğini gösterir. Bütün başlık satırı tutulabilir.
2. **Başlık.** Panelin adı.
3. **Kapatma.** Çekemeyen ya da çekmeyi bilmeyen için her zaman vardır.
4. **İçerik.** Uzarsa panelin içinde kayar.
5. **Butonlar.** İsteğe bağlıdır. İçerik kayarken altta kalır.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boy** | `md` ekranın yarısını, `lg` onda dokuzunu, `full` tamamını geçmez. Kısa içerikte panel kısalır. |
| **Çekme** | Üçte biri indiyse ya da hızla atıldıysa kapanır, yoksa yerine döner. Uygulama kapatmazsa panel yine yerine çıkar. |
| **Kapanırken** | Son göründüğü hâliyle iner. Seçim aynı anda temizlense de içerik gözün önünde değişmez. |
| **Geniş pencere** | En çok 680 px genişler ve altta ortalı durur. |
| **Ekran klavyesi** | Panel klavyenin üstüne çıkar. |
| **Dar kap** | Panel ekranın genişliğini doldurur. Kenar boşluğu 24 pikselde kalır. |
| **Uzun metin** | İçerik kayar. Başlık, kapatma butonu ve alttaki butonlar yerinde durur. |
| **Boş hâl** | Kısa içerikte panel kısalır. Liste boşsa içine `EmptyState` konur. |
| **Hata hâli** | İş yarıda kalırsa panel açık kalır. Nedeni içine konan `Alert` söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca** | Alttan kayarak gelir, perde koyulaşır. | `motion.sheet` `motion.fade` |
| **Çekilirken** | Parmağı izler. Bırakılınca kapanır ya da yerine döner. | `motion.open` |
| **Kapanınca** | Aşağı iner ve silinir. Açılırken kapatılırsa bulunduğu yerden döner. | `motion.close` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="sheet.css" %}
```css
/* Çekilirken */
.sheet__panel {
  transform: translateY(var(--y));
  transition: transform var(--tg-motion-open);
}

/* Kapanınca */
.sheet[data-closing] {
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
import { transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Çekilirken
<Animated.View
  style={[
    { transform: [{ translateY: y }] },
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

- Başlık en çok üç kelimedir.
- Kapatma için ayrıca "Close" yazan bir buton konmaz, sağ üstte zaten vardır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *New words* | *Here are all the words you learned* |
| Yetişkin | *Choose a class* | *Options* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> New words, dialog

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Yalnızca panelin içinde gezer. |
| <kbd>Escape</kbd> | Paneli kapatır. Web’de odak onu açan butona döner. |
| <kbd>Yukarı ve Aşağı ok</kbd> | Uzun içerikteyken içeriği kaydırır. |

- Klavyeyle açılınca odak halkası panelin kenarında görünür.
- Çekerek yapılan tek iş kapatmadır ve butonla da yapılır.
- Android geri tuşu ve iOS’ta iki parmakla Z çizmek paneli kapatır.
- Kapanınca telefonda okuyucunun odağını sistem döndürür. Bileşen de açan butonu gösterir; gerçek cihazda elle denenir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SheetExample.tsx" %}
```tsx
import { useState } from 'react';
import { ListIcon } from '@tofygo/icons';
import { Button, List, ListItem, Sheet } from '@tofygo/react';

const words = [
  { word: 'suitcase', meaning: 'You put your clothes in it.' },
  { word: 'ticket', meaning: 'You show it on the train.' },
  { word: 'map', meaning: 'It shows the streets.' },
];

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" icon={ListIcon} onPress={() => setOpen(true)}>
        New words
      </Button>
      <Sheet open={open} onOpenChange={setOpen} title="New words" size="md" actions={<Button onPress={() => setOpen(false)}>Start</Button>}>
        <List label="Words" divided>
          {words.map(({ word, meaning }) => (
            <ListItem key={word} title={word} description={meaning} />
          ))}
        </List>
      </Sheet>
    </>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SheetExample.tsx" %}
```tsx
import { useState } from 'react';
import { ListIcon } from '@tofygo/icons';
import { Button, List, ListItem, Sheet } from '@tofygo/react-native';

const words = [
  { word: 'suitcase', meaning: 'You put your clothes in it.' },
  { word: 'ticket', meaning: 'You show it on the train.' },
  { word: 'map', meaning: 'It shows the streets.' },
];

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" icon={ListIcon} onPress={() => setOpen(true)}>
        New words
      </Button>
      <Sheet open={open} onOpenChange={setOpen} title="New words" size="md" actions={<Button onPress={() => setOpen(false)}>Start</Button>}>
        <List label="Words" divided>
          {words.map(({ word, meaning }) => (
            <ListItem key={word} title={word} description={meaning} />
          ))}
        </List>
      </Sheet>
    </>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `open` (zorunlu) | `boolean` |  | Açık mı? Verilirse siz yönetirsiniz. |
| `onOpenChange` (zorunlu) | `(open: boolean) => void` |  | Açılınca `true`, kapanınca `false` ile çalışır. |
| `title` (zorunlu) | `string` |  | Panelin adı. Ekran okuyucu panel açılınca okur. |
| `children` (zorunlu) | `ReactNode` |  | Panelin içeriği. |
| `description` | `string` |  | Başlığın altındaki kısa açıklama. |
| `actions` | `ReactNode` |  | Altta sabit duran butonlar. |
| `size` | `'md' \| 'lg' \| 'full'` | `'lg'` | En büyük yükseklik: ekranın yarısı, onda dokuzu ya da tamamı. |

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

<summary>Sheet okur: 3 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `sheet.tallest.full` | 1 |  |
| `sheet.tallest.md` | 0.5 |  |
| `sheet.tallest.lg` | 0.9 | `overlay.tallest` |

</details>

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Dialog</strong></td><td>Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere.</td><td><a href="dialog.md">dialog.md</a></td><td></td></tr><tr><td><strong>Popover</strong></td><td>Bir butonun yanında açılan, ekranı kapatmayan küçük bilgi paneli.</td><td><a href="popover.md">popover.md</a></td><td></td></tr><tr><td><strong>DropdownMenu</strong></td><td>Bir butondan açılan işler listesi.</td><td><a href="dropdown-menu.md">dropdown-menu.md</a></td><td></td></tr></tbody></table>
