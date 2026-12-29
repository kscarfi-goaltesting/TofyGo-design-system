---
description: "Tek harflik taş: dokununca kelimedeki yerine gider, geride yuvası kalır."
icon: gamepad
tone: success
keywords:
  - "LetterTile"
  - "harf taşı"
  - "letter spelling tile scrabble"
  - "Oyun"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# LetterTile

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Oyun](grup-oyun.md) | React ve React Native | Çocuk | [Storybook'ta 10 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/letter-tile--belge) |

## Ne zaman kullanılır

- Çocuk bir kelimeyi harf harf kurarken.
- Tek bir harf gösterilecekse.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=letter-tile--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=letter-tile--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Kelimenin tamamı kurulacaksa: [SpellRow](spell-row.md)
- Kelime parçaları seçilecekse: [Chip](chip.md)
- Çocuk yazıyla cevap verecekse: [TextField](text-field.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/letter-tile/keep-gap-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/letter-tile/keep-gap-yap.png" alt="Doğru: Giden harfin yuvası boş duruyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Giden harfin yuvası boş duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/letter-tile/keep-gap-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/letter-tile/keep-gap-yapma.png" alt="Yanlış: Giden harfin yeri kapanmış, taşlar kaymış."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Giden harfin yeri kapanmış, taşlar kaymış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Taşlar kayınca çocuk sıradaki harfi yeniden arar ve yanlış taşa basar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/letter-tile/one-letter-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/letter-tile/one-letter-yap.png" alt="Doğru: Her taşta tek harf var."></picture></figure>

{% hint style="success" %}
**Doğru.** Her taşta tek harf var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/letter-tile/one-letter-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/letter-tile/one-letter-yapma.png" alt="Yanlış: Taşlarda hece ve kelime var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Taşlarda hece ve kelime var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Taş harf boyundadır. Uzun parça taşar ve harf çalışması kelime çalışmasına döner.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/letter-tile/lower-case-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/letter-tile/lower-case-yap.png" alt="Doğru: Harfler kelimedeki gibi küçük."></picture></figure>

{% hint style="success" %}
**Doğru.** Harfler kelimedeki gibi küçük.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/letter-tile/lower-case-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/letter-tile/lower-case-yapma.png" alt="Yanlış: Harfler büyük, kelime küçük yazılıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Harfler büyük, kelime küçük yazılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk harfi kitapta gördüğü biçimiyle tanır. Büyük harften küçüğe çevirmek ikinci bir görevdir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/letter-tile/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/letter-tile/parcalar.png" alt="LetterTile bileşeninin numaralı parçaları: 1 Yuva, 2 Taş, 3 İşaret"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Yuva.** Taşın altındaki çukur. Harf gidince de yerinde kalır.
2. **Taş.** Harfi taşır ve yuvadan yuvaya uçar.
3. **İşaret.** Doğru harfte onay, henüz doğru olmayanda ok. Köşeden dışarı taşar, harfe değmez.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Genişlik | Köşe | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **lg** | 56 px | 48 px | 14 px | 28 px kalın | Çocuk |
| **xl** | 64 px | 56 px | 16 px | 36 px kalın |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boylar** | `lg` 48 × 56, `xl` 56 × 64 px. Boy kelimeye göre daralmaz. |
| **Büyük yazı** | Taş yazıyla birlikte büyür. Yan yana sığmayan taş alt satıra iner. |
| **Giden harf** | `placed` olunca taş kalkar. Odak yuvada kalır ama Tab sırası onu atlar. |
| **Doğru harf** | Yerinde kalır ve basılmaz. |
| **Dokunulmayan harf** | `onPress` verilmezse buton değil resim olarak okunur. |
| **Benzer harfler** | Yazı Atkinson’dır: büyük I, küçük l ve 1 birbirinden ayrılır. |
| **Dar kap** | Taş küçülmez. Yan yana sığmayan taş alt satıra iner. |
| **Uzun metin** | Yoktur: taşta tek harf durur. |
| **Boş hâl** | Harfi giden taşın yuvası kalır, öbür taşlar kaymaz. |
| **Hata hâli** | Yerini bulmayan harf sarıya döner ve “not yet” okunur. Kırmızı yoktur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | Taş yuvasıyla birlikte 2 px iner. | `motion.press-in` `motion.press-out` |
| **Denetlenince** | Renk gelir, işaret sağ üst köşeye eğik basılıp düz oturur. | `motion.state` `motion.check` `delay.answer` |

{% tabs %}

{% tab title="React" %}

{% code title="letter-tile.css" %}
```css
/* Basınca */
.letter-tile {
  transition: transform var(--tg-motion-press-out);
}

.letter-tile:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

/* Denetlenince */
.letter-tile__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.letter-tile[data-selected] .letter-tile__fill {
  opacity: 1;
}

.letter-tile__mark {
  transition: transform var(--tg-motion-check);

  @starting-style {
    transform: rotate(calc(var(--tg-tilt-mark) * -1)) scale(var(--tg-scale-mark));
  }
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, transition, useTokens, type Keyframes } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Basınca
<Animated.View
  style={[
    { transform: [{ translateY: pressed ? t.offset.press : 0 }] },
    transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
  ]}
/>

// Denetlenince
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

// İşaret eğik ve küçük gelir, düz oturur.
const press: Keyframes = {
  from: { transform: [{ rotate: `${-t.tilt.mark}deg` }, { scale: t.scale.mark }] },
  to: { transform: [{ rotate: '0deg' }, { scale: 1 }] },
};

<Animated.View style={animate([press, t.motion.check, { delay: t.delay.answer }])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Taşta kelimedeki harfin kendisi yazar.
- Yer sırayla söylenir: "Letter 2 of 5".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Letter b, in the word* | *Used letter* |
| Çocuk | *Letter r, not yet* | *Wrong letter* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Letter b, button
>
> Letter b, in the word, button, dimmed
>
> Letter r, not yet, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Sıradaki harfe geçer. Boş yuvayı atlar. |
| <kbd>Enter ya da Boşluk</kbd> | Harfi yerine gönderir. |

- Doğru ve henüz doğru olmayan harf renkten başka işaretle de ayrılır.
- Dokunma alanı her boyda en az 48 px’tir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="LetterTileExample.tsx" %}
```tsx
import { useState } from 'react';
import { LetterTile, Stack, Text } from '@tofygo/react';

const letters = ['h', 'a', 't'];

export default function Example() {
  const [picked, setPicked] = useState<readonly number[]>([]);

  return (
    <Stack gap="md">
      <Text size="question">{picked.map((index) => letters[index]).join('') || 'Touch a letter.'}</Text>
      <Stack direction="horizontal" gap="xs">
        {letters.map((letter, index) => (
          <LetterTile key={letter} letter={letter} status={picked.includes(index) ? 'placed' : 'idle'} onPress={() => setPicked([...picked, index])} />
        ))}
      </Stack>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="LetterTileExample.tsx" %}
```tsx
import { useState } from 'react';
import { LetterTile, Stack, Text } from '@tofygo/react-native';

const letters = ['h', 'a', 't'];

export default function Example() {
  const [picked, setPicked] = useState<readonly number[]>([]);

  return (
    <Stack gap="md">
      <Text size="question">{picked.map((index) => letters[index]).join('') || 'Touch a letter.'}</Text>
      <Stack direction="horizontal" gap="xs">
        {letters.map((letter, index) => (
          <LetterTile key={letter} letter={letter} status={picked.includes(index) ? 'placed' : 'idle'} onPress={() => setPicked([...picked, index])} />
        ))}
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
| `letter` (zorunlu) | `string` |  | Taşta yazan karakter: "c". Büyük ya da küçük, nasıl verilirse öyle çizilir. |
| `status` | `'idle' \| 'placed' \| 'correct' \| 'not-yet' \| 'disabled'` | `'idle'` | `placed`: harf kelimedeki yerine gitti, tepside boşluğu kaldı. |
| `onPress` | `() => void` |  | Verilirse taş buton olur. Doğru ve kapalı taş basılmaz. |
| `position` | `Place \| string` |  | Harfin yeri: `{ value: 2, total: 5 }`. Ekran okuyucu harften sonra "2 of 5" der. Kendi cümlenizi de verebilirsiniz. |
| `size` | `'lg' \| 'xl'` | `'lg'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

### Place

Sıradaki yer: üçüncü soru, toplam on. Cümlesini bileşen ekranın dilinde kurar.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `value` (zorunlu) | `number` |  |  |
| `total` (zorunlu) | `number` |  |  |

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

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SpellRow</strong></td><td>Harf dizme oyunu: çocuk kelimeyi dinler ve tepsideki harflerden kurar.</td><td><a href="spell-row.md">spell-row.md</a></td><td></td></tr><tr><td><strong>Chip</strong></td><td>Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket.</td><td><a href="chip.md">chip.md</a></td><td></td></tr><tr><td><strong>WordCard</strong></td><td>Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında.</td><td><a href="word-card.md">word-card.md</a></td><td></td></tr></tbody></table>
