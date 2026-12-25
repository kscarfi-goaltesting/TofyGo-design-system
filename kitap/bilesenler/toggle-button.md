---
description: "Basınca açık kalan, yeniden basınca kapanan buton: altyazı, yavaş ses."
icon: hand-pointer
tone: accent
keywords:
  - "ToggleButton"
  - "aç kapat butonu basılı kalan buton"
  - "Eylem"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ToggleButton

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Eylem](grup-eylem.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=toggle-button--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=toggle-button--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 8 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/toggle-button--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bakılan şeyin bir özelliği hemen açılıp kapanacaksa: "Captions", "Slow".
- Açık olduğu, işin yanında hep görünecekse.
- İki ya da üç özellik birbirinden bağımsız açılacaksa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Ayarlar ekranında kalıcı bir tercihse: [Switch](switch.md)
- Seçeneklerden yalnızca biri açık olacaksa: [SegmentedControl](segmented-control.md)
- Bir listeyi süzüyorsa ya da konu seçtiriyorsa: [Chip](chip.md)
- Yazıya yer yoksa ve ikon tek başına anlaşılıyorsa: [IconButton](icon-button.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toggle-button/name-stays-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toggle-button/name-stays-yap.png" alt="Yap: Ad açılan şeyin adı: &quot;Captions&quot;."></picture></figure>

{% hint style="success" %}
**Yap.** Ad açılan şeyin adı: "Captions".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toggle-button/name-stays-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toggle-button/name-stays-yapma.png" alt="Yapma: Ad açılınca değişmiş: &quot;Hide captions&quot;."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ad açılınca değişmiş: "Hide captions".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Onay işareti "Hide captions" yanında durunca altyazı var mı yok mu anlaşılmaz. Durumu işaret söyler, ad yerinde kalır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toggle-button/icon-changes-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toggle-button/icon-changes-yap.png" alt="Yap: Açılınca ikon da değişiyor."></picture></figure>

{% hint style="success" %}
**Yap.** Açılınca ikon da değişiyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toggle-button/icon-changes-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toggle-button/icon-changes-yapma.png" alt="Yapma: Açılınca yalnızca renk değişiyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Açılınca yalnızca renk değişiyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Rengi ayırt edemeyen biri hangisinin açık olduğunu göremez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toggle-button/one-of-many-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toggle-button/one-of-many-yap.png" alt="Yap: İki hızdan biri SegmentedControl ile seçiliyor."></picture></figure>

{% hint style="success" %}
**Yap.** İki hızdan biri SegmentedControl ile seçiliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toggle-button/one-of-many-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toggle-button/one-of-many-yapma.png" alt="Yapma: İki hız iki ayrı buton, ikisi birden açık."></picture></figure>

{% hint style="danger" %}
**Yapma.** İki hız iki ayrı buton, ikisi birden açık.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** ToggleButton komşusunu kapatmaz. Biri açılınca öbürü kapanacaksa bu tek bir seçimdir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toggle-button/not-an-action-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toggle-button/not-an-action-yap.png" alt="Yap: Tek seferlik iş düz butonla başlıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Tek seferlik iş düz butonla başlıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toggle-button/not-an-action-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toggle-button/not-an-action-yapma.png" alt="Yapma: Tek seferlik iş açık kalan butonla başlıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Tek seferlik iş açık kalan butonla başlıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İş bitince buton açık kalır. Çocuk "şimdi ne açık?" diye arar, açık olan bir şey yoktur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toggle-button/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toggle-button/parcalar.png" alt="ToggleButton bileşeninin numaralı parçaları: 1 Zemin, 2 İkon, 3 Yazı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Zemin.** Kapalıyken kenarlı ve boş, açıkken dolu. Ölçüsü aynı boydaki butonla aynıdır.
2. **İkon.** Açılınca yerine onay işareti ya da `selectedIcon` gelir.
3. **Yazı.** Açılan şeyin adı. Açılınca değişmez.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | İkon | Varsayılan |
| --- | --- | --- | --- | --- | --- | --- |
| **xs** | 32 px | 12 px | 12 px | 15 px kalın | 24 px |  |
| **sm** | 40 px | 14 px | 16 px | 16 px kalın | 24 px |  |
| **md** | 48 px | 16 px | 20 px | 18 px kalın | 24 px | Yetişkin |
| **lg** | 56 px | 20 px | 28 px | 20 px kalın | 24 px | Çocuk |
| **xl** | 64 px | 24 px | 32 px | 20 px kalın | 24 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Genişliği yazısı kadardır ve kabını aşmaz. `fullWidth` verilirse kabı doldurur. |
| **Uzun metin** | Yazı ikinci satıra iner, kesilmez. İkon yazının başında, ortada kalır. |
| **Açılınca** | Kenarın yerini dolu zemin, ikonun yerini onay işareti alır. Genişlik değişmez, komşular kaymaz. |
| **Kapalıyken** | Açık olduğu onay işaretinden yine görünür. Klavyeyle gelinir ama basılmaz. Nedeni yakınında yazar. |
| **Boy** | Verilmezse kitle belirler: çocukta 56 px, yetişkinde 48 px. `xs` çocuk ekranında geliştiriciyi uyarır. |
| **Grubun içinde** | `ButtonGroup` içinde boyunu ve biçimini gruptan alır. Her buton kendi başına açılır. |
| **Boş hâl** | Yoktur: yazı ve ikon her zaman verilir. |
| **Hata hâli** | Yoktur. İstenen açılamadıysa buton yeniden kapanır, nedenini `Toast` söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | 2 px iner ve bir ton koyulaşır, bırakınca döner. | `motion.press-in` `motion.press-out` `motion.trace` |
| **Açılınca** | Zemin gelir. İkon silinir, yerine onay işareti oturur. | `motion.state` `motion.fade` `motion.check` |
| **Kapanınca** | Aynı yoldan döner: işaret silinir, ikon yerine gelir. | `motion.fade` `motion.state` |

{% tabs %}

{% tab title="React" %}

{% code title="toggle-button.css" %}
```css
/* Basınca */
.toggle-button {
  transition: transform var(--tg-motion-press-out);
}

.toggle-button:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.toggle-button__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.toggle-button:active .toggle-button__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

/* Açılınca */
.toggle-button__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.toggle-button[data-selected] .toggle-button__fill {
  opacity: 1;
}

.toggle-button__mark {
  animation:
    tg-settle var(--tg-motion-check) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Kapanınca */
.toggle-button__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.toggle-button[data-selected] .toggle-button__fill {
  opacity: 1;
}

.toggle-button__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, settleFrom, transition, useTokens } from '@tofygo/react-native';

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

// Açılınca
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check], [fade, t.motion.fade])} />

// Kapanınca
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Açılan şeyin adı, bir ya da iki kelime.
- "On", "off", "show", "hide" yazılmaz; durumu buton gösterir.
- Sonunda nokta olmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Captions* | *Turn captions on* |
| Çocuk | *Slow* | *Slow mode is off* |
| Yetişkin | *Meanings* | *Hide meanings* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Captions, toggle button, not pressed
>
> Captions, toggle button, pressed
>
> Telefonda: Captions, selected, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Butona gelir. Kapalı butona da gelir. |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | Açar ya da kapatır. |

- Okuyucu adı ve durumu ayrı söyler. İkisi birlikte değişirse anlam ters döner; bu yüzden ad yerinde kalır.
- Görünen yazı yetmiyorsa `accessibilityLabel` ver: "Captions for the film". Görünen yazı bu adın içinde geçmeli.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ToggleButtonExample.tsx" %}
```tsx
import { useState } from 'react';
import { TextIcon, TranslateIcon } from '@tofygo/icons';
import { Stack, Text, ToggleButton } from '@tofygo/react';

export default function Example() {
  const [big, setBig] = useState(false);
  const [meaning, setMeaning] = useState(true);

  return (
    <Stack gap="md">
      <Stack gap="xs">
        <Text size={big ? 'question' : 'body'}>The ferry is coming.</Text>
        {meaning && (
          <Text tone="soft" lang="tr">
            Vapur geliyor.
          </Text>
        )}
      </Stack>
      <Stack direction="horizontal" gap="xs" wrap>
        <ToggleButton icon={TextIcon} selected={big} onChange={setBig}>
          Big letters
        </ToggleButton>
        <ToggleButton icon={TranslateIcon} selected={meaning} onChange={setMeaning}>
          Meaning
        </ToggleButton>
      </Stack>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ToggleButtonExample.tsx" %}
```tsx
import { useState } from 'react';
import { TextIcon, TranslateIcon } from '@tofygo/icons';
import { Stack, Text, ToggleButton } from '@tofygo/react-native';

export default function Example() {
  const [big, setBig] = useState(false);
  const [meaning, setMeaning] = useState(true);

  return (
    <Stack gap="md">
      <Stack gap="xs">
        <Text size={big ? 'question' : 'body'}>The ferry is coming.</Text>
        {meaning && (
          <Text tone="soft" lang="tr">
            Vapur geliyor.
          </Text>
        )}
      </Stack>
      <Stack direction="horizontal" gap="xs" wrap>
        <ToggleButton icon={TextIcon} selected={big} onChange={setBig}>
          Big letters
        </ToggleButton>
        <ToggleButton icon={TranslateIcon} selected={meaning} onChange={setMeaning}>
          Meaning
        </ToggleButton>
      </Stack>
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
| `children` (zorunlu) | `TextContent` |  | Açılan şeyin adı. Açılınca değişmez: "Captions" kalır, "Hide captions" olmaz. |
| `icon` (zorunlu) | `IconData` |  | `@tofygo/icons` içinden bir ikon. |
| `selectedIcon` | `IconData` | `CheckIcon` | Açıkken görünen ikon. Verilmezse onay işaretidir: açık olduğu yalnızca renkle anlatılmaz. |
| `selected` | `boolean` |  | Açık mı? Verilirse siz yönetirsiniz. |
| `defaultSelected` | `boolean` | `false` | İlk hâli açık olsun mu? Sonrasını bileşen kendisi yönetir. |
| `onChange` | `(selected: boolean) => void` |  | Açılınca `true`, kapanınca `false` ile çalışır. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `child 'lg', adult 'md'` | Yükseklik: 32, 40, 48, 56, 64 px. `xs` yalnızca yetişkin ekranında. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |
| `fullWidth` | `boolean` |  | Kabın bütün genişliğini kaplar. |
| `shape` | `'rounded' \| 'pill'` | `markanın seçtiği biçim` | Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `accessibilityLabel` | `string` |  | Ekran okuyucunun söylediği ad. Verilmezse görünen yazı okunur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLButtonElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>ToggleButton okur: 3 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `toggle-button.fill` | açık `#e3ddfc`, koyu `#5b4386` | `fill.secondary.default` |
| `toggle-button.pressed` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `toggle-button.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-secondary` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Switch</strong></td><td>Bir özelliği açar ya da kapatır ve hemen uygular.</td><td><a href="switch.md">switch.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr><tr><td><strong>ButtonGroup</strong></td><td>Aynı şey üstünde çalışan butonları bir arada tutar: bitişik ya da aralıklı.</td><td><a href="button-group.md">button-group.md</a></td><td></td></tr><tr><td><strong>IconButton</strong></td><td>Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.</td><td><a href="icon-button.md">icon-button.md</a></td><td></td></tr><tr><td><strong>Chip</strong></td><td>Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket.</td><td><a href="chip.md">chip.md</a></td><td></td></tr></tbody></table>
