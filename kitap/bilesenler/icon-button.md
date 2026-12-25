---
description: "Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir."
icon: hand-pointer
tone: accent
keywords:
  - "IconButton"
  - "ikon butonu ikonlu düğme"
  - "Eylem"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# IconButton

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Eylem](grup-eylem.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=icon-button--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=icon-button--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 8 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/icon-button--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Yer darsa ve ikonu herkes biliyorsa: kapat, geri, dinle.
- Aynı iş her satırda tekrar ediyorsa: dinle, sil.
- Açılıp kapanan küçük bir seçim için: kelimeyi işaretle.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- İkonun anlamı tek başına belli değilse: [Button](button.md)
- Ekranın ana işiyse: [Button](button.md)
- Bir ses çalacaksa: [AudioButton](audio-button.md)
- Birden çok işi açacaksa: [DropdownMenu](dropdown-menu.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon-button/known-icons-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon-button/known-icons-yap.png" alt="Yap: Dinle ikonu: ses çıkaran her yerde aynı."></picture></figure>

{% hint style="success" %}
**Yap.** Dinle ikonu: ses çıkaran her yerde aynı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon-button/known-icons-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon-button/known-icons-yapma.png" alt="Yapma: Anlamı belirsiz ikon, yazısı yok."></picture></figure>

{% hint style="danger" %}
**Yapma.** Anlamı belirsiz ikon, yazısı yok.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk ikonu bilmiyorsa basmaz ya da deneyerek öğrenir. İkisi de yavaşlatır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon-button/name-the-thing-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon-button/name-the-thing-yap.png" alt="Yap: Adı &quot;Listen to apple&quot;."></picture></figure>

{% hint style="success" %}
**Yap.** Adı "Listen to apple".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon-button/name-the-thing-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon-button/name-the-thing-yapma.png" alt="Yapma: Adı &quot;button&quot; ya da &quot;icon&quot;."></picture></figure>

{% hint style="danger" %}
**Yapma.** Adı "button" ya da "icon".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu yalnızca adı söyler. Listede üç "Listen" birbirinden ayrılmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon-button/shape-shows-state-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon-button/shape-shows-state-yap.png" alt="Yap: Seçilince ikon da değişiyor."></picture></figure>

{% hint style="success" %}
**Yap.** Seçilince ikon da değişiyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon-button/shape-shows-state-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon-button/shape-shows-state-yapma.png" alt="Yapma: Seçilince yalnızca renk değişiyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Seçilince yalnızca renk değişiyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Rengi ayırt edemeyen biri seçili olanı göremez.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon-button/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon-button/parcalar.png" alt="IconButton bileşeninin numaralı parçaları: 1 Zemin, 2 İkon"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Zemin.** Kare ya da tam yuvarlak. Boyu, aynı boydaki butonla aynıdır.
2. **İkon.** Tek ikon. Basınca kendi hareketini bir kez oynar.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | İkon | Varsayılan |
| --- | --- | --- | --- | --- |
| **xs** | 32 px | 12 px | 24 px |  |
| **sm** | 40 px | 14 px | 24 px |  |
| **md** | 48 px | 16 px | 24 px | Yetişkin |
| **lg** | 56 px | 20 px | 24 px | Çocuk |
| **xl** | 64 px | 24 px | 24 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dokunma alanı** | Görünen boy 32 px bile olsa dokunma alanı 48 × 48 px’tir. |
| **İş sürerken** | `loading` ikonun yerine dört parmağı koyar. Buton küçülmez, ikinci dokunuş sayılmaz. |
| **Kapalıyken** | Klavyeyle gelinir ama basılmaz. Nedeni yakınında yazar. |
| **Boy** | Verilmezse kitle belirler: çocukta 56 px, yetişkinde 48 px. `xs` ve `danger` yalnızca yetişkin ekranındadır, çocuk ekranında geliştiriciyi uyarır. |
| **Dar kap** | Boyu değişmez, dar satırda ezilmez. |
| **Uzun metin** | Yoktur: adı görünmez, ekran okuyucu söyler. Uzun ad gerekiyorsa yazılı `Button` kullanılır. |
| **Boş hâl** | Yoktur: ikon ve ad her zaman verilir. |
| **Hata hâli** | Buton hatayı göstermez, yeniden basılır hâle döner. Nedenini yanındaki yazı ya da `Toast` söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | Buton 2 px iner, ikon kendi hareketini bir kez oynar. | `motion.press-in` `motion.icon` |
| **Bırakınca** | Yerine döner, zemin yavaşça açılır. | `motion.press-out` `motion.trace` |
| **`playing` sürerken** | İkonun hareketi tekrar eder: ses çalarken dalga. | `motion.icon` |

{% tabs %}

{% tab title="React" %}

{% code title="icon-button.css" %}
```css
/* Basınca */
.icon-button:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.icon-button:active .icon-button__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

/* Bırakınca */
.icon-button {
  transition: transform var(--tg-motion-press-out);
}

.icon-button__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}
```
{% endcode %}

{% code title="Bileşenle" %}
```tsx
<Icon icon={StarIcon} playKey={count} />
<Icon icon={StarIcon} playing={playing} />
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { StarIcon } from '@tofygo/icons';
import { Icon, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Basınca
<Animated.View
  style={[
    { transform: [{ translateY: pressed ? t.offset.press : 0 }] },
    transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
  ]}
/>

<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>

<Icon icon={StarIcon} playKey={count} />

// Bırakınca
<Animated.View
  style={[
    { transform: [{ translateY: pressed ? t.offset.press : 0 }] },
    transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
  ]}
/>

<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>

// playing sürerken
<Icon icon={StarIcon} playing={playing} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- `label` fiille başlar ve neyle ilgili olduğunu söyler.
- Seçim butonunda ad değişmez, durumu okuyucu söyler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Listen to apple* | *Sound icon* |
| Yetişkin | *Deniz için rapor aç* | *Ok ikonu* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Listen to apple, button
>
> Save this word, toggle button, pressed

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Butona gelir, odak halkası görünür. |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | Basar. |

- `label` zorunludur, tip onu ister.
- Fareyle gelen yetişkine adı göstermek için `Tooltip` ile sar.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="IconButtonExample.tsx" %}
```tsx
import { useState } from 'react';
import { BookBookmarkIcon, BookmarkIcon } from '@tofygo/icons';
import { Card, IconButton, Stack, Text } from '@tofygo/react';

export default function Example() {
  const [saved, setSaved] = useState(false);
  return (
    <Card>
      <Stack direction="horizontal" justify="between">
        <Text size="word">umbrella</Text>
        <IconButton icon={BookmarkIcon} selectedIcon={BookBookmarkIcon} label="Save umbrella" selected={saved} onPress={() => setSaved(!saved)} />
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="IconButtonExample.tsx" %}
```tsx
import { useState } from 'react';
import { BookBookmarkIcon, BookmarkIcon } from '@tofygo/icons';
import { Card, IconButton, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const [saved, setSaved] = useState(false);
  return (
    <Card>
      <Stack direction="horizontal" justify="between">
        <Text size="word">umbrella</Text>
        <IconButton icon={BookmarkIcon} selectedIcon={BookBookmarkIcon} label="Save umbrella" selected={saved} onPress={() => setSaved(!saved)} />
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
| `icon` (zorunlu) | `IconData` |  | `@tofygo/icons` içinden bir ikon: `icon={ListenIcon}`. |
| `label` (zorunlu) | `string` |  | Butonun adı. Görünmez, ekran okuyucu ve sesle kullanım için zorunludur. |
| `onPress` | `() => void` |  | Dokununca, Enter ya da boşlukla çalışır. Kapalıyken ve yüklenirken çalışmaz. |
| `variant` | `'primary' \| 'secondary' \| 'quiet' \| 'accent' \| 'danger'` | `'quiet'` | Görünüşü. Çocuk ekranında yazısız ikon yalnızca kapat, geri ve dinle için kullanılır. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `child 'lg', adult 'md'` | Yükseklik ve genişlik: 32, 40, 48, 56, 64 px. Dokunma alanı her boyda en az 48 px'tir. |
| `selected` | `boolean` |  | Verilirse buton açılıp kapanan bir seçim olur. |
| `selectedIcon` | `IconData` |  | Seçiliyken görünen ikon. Seçim yalnızca renkle anlatılmaz. |
| `playing` | `boolean` |  | Sürerken ikonun kendi hareketi döner. |
| `loading` | `boolean` |  | İş sürerken `true`. İkonun yerinde bekleme işareti durur, buton basılmaz. |
| `moment` | `'tap' \| 'press' \| 'select' \| 'back' \| 'switch-on' \| 'switch-off' \| 'step' \| 'hold' \| 'listen' \| 'danger' \| 'screen-change' \| 'notice' \| 'correct' \| 'not-yet' \| 'hint' \| 'your-turn' \| 'recorded' \| 'skill-reading' \| 'skill-listening' \| 'skill-speaking' \| 'skill-writing' \| 'ink' \| 'stamp' \| 'task-done' \| 'city-done' \| 'passport-open' \| 'card-flip' \| 'match' \| 'letter' \| 'object-found' \| 'character-hello' \| 'character-correct' \| 'character-not-yet' \| 'character-found' \| 'character-think' \| 'character-rest' \| 'character-jump' \| 'character-high-five' \| 'character-walk' \| 'app-open' \| 'signature' \| 'signature-short'` | `'tap'` | Dokununca istenen an. Bir önceki ekrana dönen butonda `back`, duyulacak bir ses başlatan butonda `listen`. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |
| `shape` | `'rounded' \| 'pill'` | `markanın seçtiği biçim` | Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLButtonElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>IconButton okur: 26 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `button.accent.fill` | `#ffd966` | `fill.accent.default` |
| `button.accent.pressed` | `#f5c94a` | `fill.accent.pressed` |
| `button.accent.text` | `#3a2462` | `text.on-accent` |
| `button.danger.fill` | açık `#c62838`, koyu `#ff8e93` | `fill.danger.default` |
| `button.danger.pressed` | açık `#a31c2f`, koyu `#ffb3b6` | `fill.danger.pressed` |
| `button.danger.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-danger` |
| `button.disabled.fill` | açık `#efe8fb`, koyu `#3a2462` | `fill.disabled` |
| `button.height.default` | çocuk 56 px, yetişkin 48 px | `button.height.lg` |
| `button.height.xs` | 32 px | `size.control.xs` |
| `button.height.sm` | 40 px | `size.control.sm` |
| `button.height.md` | 48 px | `size.control.md` |
| `button.height.lg` | 56 px | `size.control.lg` |
| `button.height.xl` | 64 px | `size.control.xl` |
| `button.primary.fill` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `button.primary.pressed` | açık `#7345c4`, koyu `#a98ae0` | `fill.primary.pressed` |
| `button.primary.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `button.quiet.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `button.radius.default` | çocuk 20 px, yetişkin 16 px | `button.radius.lg` |
| `button.radius.xs` | 12 px | `radius.control.xs` |
| `button.radius.sm` | 14 px | `radius.control.sm` |
| `button.radius.md` | 16 px | `radius.control.md` |
| `button.radius.lg` | 20 px | `radius.control.lg` |
| `button.radius.xl` | 24 px | `radius.control.xl` |
| `button.secondary.fill` | açık `#e3ddfc`, koyu `#5b4386` | `fill.secondary.default` |
| `button.secondary.pressed` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `button.secondary.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-secondary` |

</details>

Doğrudan okuduğu anlamsal değerler: `icon.default` `icon.disabled` `icon.primary` `line-width.control`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="button.md">button.md</a></td><td></td></tr><tr><td><strong>AudioButton</strong></td><td>Bir kelimeyi ya da cümleyi çalan büyük buton.</td><td><a href="audio-button.md">audio-button.md</a></td><td></td></tr><tr><td><strong>Tooltip</strong></td><td>Bir butona bağlı, bir cümlelik açıklama.</td><td><a href="tooltip.md">tooltip.md</a></td><td></td></tr><tr><td><strong>DropdownMenu</strong></td><td>Bir butondan açılan işler listesi.</td><td><a href="dropdown-menu.md">dropdown-menu.md</a></td><td></td></tr></tbody></table>
