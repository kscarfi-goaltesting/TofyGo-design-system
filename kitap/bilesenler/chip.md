---
description: "Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket."
icon: hand-pointer
tone: accent
keywords:
  - "Chip"
  - "süzgeç filtre seçilebilir etiket"
  - "Eylem"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Chip

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Eylem](grup-eylem.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=chip--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=chip--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 10 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/chip--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Çocuk birden çok konu seçecekse: "Animals", "Food".
- Bir listeyi süzmek için: sınıf, beceri, düzey.
- Seçilenleri gösterip tek tek kaldırtmak için.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Yalnızca bir seçenek seçilecekse ve seçenek beşten azsa: [SegmentedControl](segmented-control.md)
- Yalnızca durum söylenecekse: [Badge](badge.md)
- Ekranın ana işi başlatılacaksa: [Button](button.md)
- Bir sorunun cevabıysa: [AnswerGroup](answer-group.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/chip/short-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/chip/short-yap.png" alt="Yap: Konu tek kelime."></picture></figure>

{% hint style="success" %}
**Yap.** Konu tek kelime.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/chip/short-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/chip/short-yapma.png" alt="Yapma: Çipin içinde bir cümle var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Çipin içinde bir cümle var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çipler yan yana taranır. Cümle satırı tek başına kaplar, gözün ritmi bozulur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/chip/one-line-of-chips-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/chip/one-line-of-chips-yap.png" alt="Yap: Seçenekler alt satıra iniyor."></picture></figure>

{% hint style="success" %}
**Yap.** Seçenekler alt satıra iniyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/chip/one-line-of-chips-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/chip/one-line-of-chips-yapma.png" alt="Yapma: Seçenekler yana kayan bir şeritte saklı."></picture></figure>

{% hint style="danger" %}
**Yapma.** Seçenekler yana kayan bir şeritte saklı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk ekranda görmediği seçeneği aramaz. Yana kayan şeritte son konu hiç seçilmez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/chip/kind-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/chip/kind-yap.png" alt="Yap: Seçilen çip ve okunan çip farklı görünüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Seçilen çip ve okunan çip farklı görünüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/chip/kind-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/chip/kind-yapma.png" alt="Yapma: Dokunulmayan bilgi seçenek gibi duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Dokunulmayan bilgi seçenek gibi duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kenar "bana dokun" der. Dokununca hiçbir şey olmayan parça çocuğu şaşırtır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/chip/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/chip/parcalar.png" alt="Chip bileşeninin numaralı parçaları: 1 Zemin, 2 İkon, 3 Yazı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Zemin.** Tam yuvarlak. Kenarı yalnızca dokunulan çipte vardır.
2. **İkon.** Seçilince yerine onay işareti gelir. Çip genişlemez.
3. **Yazı.** Bir ya da iki kelime.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **sm** | 40 px | Tam yuvarlak | 16 px | 16 px kalın |  |
| **md** | 48 px | Tam yuvarlak | 20 px | 18 px kalın | Her ekranda |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Çipler alt satıra iner. Kendi kabından geniş olamaz. |
| **Uzun yazı** | Yazı çipin içinde alt satıra iner, kesilmez. Köşe aynı kalır. |
| **Seçilince** | Onay işareti ikonun yerine gelir. İkon yoksa yeri baştan ayrılmıştır, komşular kaymaz. |
| **Kaldırma** | Kaldırma butonu ayrı bir butondur. Seçimi değiştirmez. |
| **Boylar** | `md` 48, `sm` 40 px yüksektir. İkisinde de dokunma alanı 48 px olur, yerini çip kendi ayırır. Aradaki 8 px’i dizinin boşluğu verir. |
| **Boş hâl** | Yoktur: yazısız çip olmaz. Seçenek kalmadıysa sıranın yerine bir cümle yazılır. |
| **Hata hâli** | Çipin hata hâli yoktur. Seçim eksikse nedenini grubun altındaki yazı söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | 2 px iner ve bir ton koyulaşır, bırakınca döner. | `motion.press-in` `motion.press-out` |
| **Seçilince** | Zemin gelir, onay işareti oturur, ikonsuz çipte yazı yana kayar. | `motion.state` `motion.check` |

{% tabs %}

{% tab title="React" %}

{% code title="chip.css" %}
```css
/* Basınca */
.chip {
  transition: transform var(--tg-motion-press-out);
}

.chip:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.chip:active .chip__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

/* Seçilince */
.chip__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.chip[data-selected] .chip__fill {
  opacity: 1;
}

.chip__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, settleFrom, transition, useTokens } from '@tofygo/react-native';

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

// Seçilince
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Bir ya da iki kelime, sonunda nokta yok.
- Yan yana duran çipler aynı türden kelimedir: hepsi ad ya da hepsi fiil.
- Sayı yazılacaksa sona gelir: "Reading 4".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Animals* | *Tap here to choose animals* |
| Çocuk | *Food* | *FOOD!* |
| Yetişkin | *Class 4B* | *Filter by class 4B* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Animals, toggle button, pressed
>
> Remove Class 4B, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Çipe gelir. Kaldırma butonu ayrı bir duraktır. |
| <kbd>Enter ya da Boşluk</kbd> | Seçer, bırakır ya da işi başlatır. |

- Seçim renkten başka onay işaretiyle de belli olur.
- Grubun ne sorduğu üstündeki yazıda durur: "What do you like?"

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ChipExample.tsx" %}
```tsx
import { useState } from 'react';
import { CatIcon, PizzaIcon, RocketIcon } from '@tofygo/icons';
import { Button, Chip, Stack, Text } from '@tofygo/react';

const topics = [
  { id: 'animals', label: 'Animals', icon: CatIcon },
  { id: 'food', label: 'Food', icon: PizzaIcon },
  { id: 'space', label: 'Space', icon: RocketIcon },
];

export default function Example() {
  const [chosen, setChosen] = useState<string[]>([]);

  return (
    <Stack gap="md">
      <Text size="label">What do you like?</Text>
      <Stack direction="horizontal" gap="xs" wrap>
        {topics.map(({ id, label, icon }) => (
          <Chip key={id} icon={icon} selected={chosen.includes(id)} onChange={(on) => setChosen(on ? [...chosen, id] : chosen.filter((topic) => topic !== id))}>
            {label}
          </Chip>
        ))}
      </Stack>
      <Button disabled={chosen.length === 0}>Continue</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ChipExample.tsx" %}
```tsx
import { useState } from 'react';
import { CatIcon, PizzaIcon, RocketIcon } from '@tofygo/icons';
import { Button, Chip, Stack, Text } from '@tofygo/react-native';

const topics = [
  { id: 'animals', label: 'Animals', icon: CatIcon },
  { id: 'food', label: 'Food', icon: PizzaIcon },
  { id: 'space', label: 'Space', icon: RocketIcon },
];

export default function Example() {
  const [chosen, setChosen] = useState<string[]>([]);

  return (
    <Stack gap="md">
      <Text size="label">What do you like?</Text>
      <Stack direction="horizontal" gap="xs" wrap>
        {topics.map(({ id, label, icon }) => (
          <Chip key={id} icon={icon} selected={chosen.includes(id)} onChange={(on) => setChosen(on ? [...chosen, id] : chosen.filter((topic) => topic !== id))}>
            {label}
          </Chip>
        ))}
      </Stack>
      <Button disabled={chosen.length === 0}>Continue</Button>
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
| `children` (zorunlu) | `TextContent` |  | Bir ya da iki kelime. |
| `selected` | `boolean` |  | Seçilebilen çipte durum. Verilmezse ve `onChange` yoksa çip seçilmez. |
| `defaultSelected` | `boolean` | `false` | İlk hâli seçili olsun mu? |
| `onChange` | `(selected: boolean) => void` |  | Seçim değişince yeni hâliyle çalışır. |
| `onPress` | `() => void` |  | Seçim değil, tek seferlik iş. |
| `onRemove` | `() => void` |  | Verilirse sonunda kaldırma butonu çıkar. |
| `icon` | `IconData` |  | `@tofygo/icons` içinden bir ikon: `icon={ListenIcon}`. |
| `size` | `'sm' \| 'md'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |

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

<summary>Chip okur: 27 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `chip.border.default` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `chip.border.hover` | açık `#7345c4`, koyu `#b596e9` | `border.control-hover` |
| `chip.border.selected` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `chip.fill.default` | açık `#ffffff`, koyu `#3a2462` | `surface.raised` |
| `chip.fill.disabled` | açık `#efe8fb`, koyu `#3a2462` | `fill.disabled` |
| `chip.fill.plain` | açık `#e3ddfc`, koyu `#5b4386` | `fill.secondary.default` |
| `chip.fill.plain-pressed` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `chip.fill.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `chip.fill.selected` | açık `#efe8fb`, koyu `#4a3175` | `surface.selected` |
| `chip.fill.selected-pressed` | açık `#e3ddfc`, koyu `#3a2462` | `surface.selected-pressed` |
| `chip.gap` | 4 px | `inner.xs` |
| `chip.height.sm` | 40 px | `size.control.sm` |
| `chip.height.md` | 48 px | `size.control.md` |
| `chip.padding.sm` | 16 px | `inner.lg` |
| `chip.padding.md` | 20 px | `inner.xl` |
| `chip.padding-block` | 8 px | `inner.sm` |
| `chip.padding-icon.sm` | 8 px | `inner.sm` |
| `chip.padding-icon.md` | 12 px | `inner.md` |
| `chip.padding-remove.sm` | 4 px | `inner.xs` |
| `chip.padding-remove.md` | 8 px | `inner.sm` |
| `chip.radius` | 9999 px | `radius.tag` |
| `chip.remove-size` | 32 px | `ref.size.32` |
| `chip.text.default` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `chip.text.disabled` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `chip.text.plain` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-secondary` |
| `chip.type.sm` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `chip.type.md` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `line-width.focus` `motion.fade` `motion.state` `opacity.hidden` `radius.tag` `size.icon.sm` `size.touch`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr><tr><td><strong>Badge</strong></td><td>Bir şeyin durumunu ya da türünü bir iki kelimeyle söyleyen, dokunulmayan küçük etiket.</td><td><a href="badge.md">badge.md</a></td><td></td></tr><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="button.md">button.md</a></td><td></td></tr><tr><td><strong>CheckboxGroup</strong></td><td>Aynı soruya birden çok cevap verilebilen kutular.</td><td><a href="checkbox-group.md">checkbox-group.md</a></td><td></td></tr></tbody></table>
