---
description: "Sayıyı büyük tuşlarla yazdırır, telefonun klavyesini açmaz."
icon: pen-to-square
tone: calm
keywords:
  - "NumberPad"
  - "sayı tuşları tuş takımı rakam"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# NumberPad

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=number-pad--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=number-pad--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 3 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/number-pad--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Çocuk bir soruya sayıyla cevap veriyorsa.
- Ebeveyn kapısında çarpma sorusu cevaplanıyorsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Yetişkin bir ayarı değiştiriyorsa: [NumberInput](number-input.md)
- Uzunluğu belli bir kod yazılacaksa: [PinInput](pin-input.md)
- Birkaç hazır cevap varsa: [AnswerGroup](answer-group.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-pad/one-check-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-pad/one-check-yap.png" alt="Yap: Onay tuşu tuş takımının içinde."></picture></figure>

{% hint style="success" %}
**Yap.** Onay tuşu tuş takımının içinde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-pad/one-check-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-pad/one-check-yapma.png" alt="Yapma: Hem onay tuşu hem ayrı bir buton var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Hem onay tuşu hem ayrı bir buton var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekranda tek ana buton olur. İki tane olunca çocuk hangisine basacağını bilemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-pad/limit-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-pad/limit-yap.png" alt="Yap: Cevap iki rakamsa sınır iki."></picture></figure>

{% hint style="success" %}
**Yap.** Cevap iki rakamsa sınır iki.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-pad/limit-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-pad/limit-yapma.png" alt="Yapma: Sınır yok, çocuk uzun bir sayı yazabiliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sınır yok, çocuk uzun bir sayı yazabiliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sınır yanlış dokunuşları yutar. Cevap da taşmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-pad/big-keys-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-pad/big-keys-yap.png" alt="Yap: Tuşlar en az 56 px yüksek."></picture></figure>

{% hint style="success" %}
**Yap.** Tuşlar en az 56 px yüksek.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-pad/big-keys-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-pad/big-keys-yapma.png" alt="Yapma: Tuşlar küçültülmüş ve sıkışık."></picture></figure>

{% hint style="danger" %}
**Yapma.** Tuşlar küçültülmüş ve sıkışık.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sekiz yaşındaki bir çocuk küçük tuşta komşusuna basar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-pad/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-pad/parcalar.png" alt="NumberPad bileşeninin numaralı parçaları: 1 Etiket, 2 Gösterge, 3 Rakamlar, 4 Onay"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Neyin yazıldığını söyler.
2. **Gösterge.** Yazılan sayı. Bağlı klavyeden de yazılır.
3. **Rakamlar.** Telefondaki sırayla: 1 sol üstte.
4. **Onay.** `onSubmit` verilirse gelir. Sayı yazılınca açılır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Tuş | En geniş | Köşe | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **md** | 56 px | 280 px | 20 px | 28 px kalın | Her ekranda |
| **lg** | 64 px | 320 px | 24 px | 28 px kalın |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Telefonun klavyesi** | Açılmaz. Göstergeye dokununca da tuşlar ekranda kalır. |
| **Bağlı klavye** | Rakamlar, silme tuşu ve Enter çalışır. |
| **Boş hâl** | Henüz rakam yokken silme ve onay tuşu kapalıdır. |
| **Dar kap** | Tuşlar kapla birlikte daralır. Geniş yerde en çok 280 ya da 320 px olur, başparmağın yanında kalır. |
| **Uzun metin** | `maxLength` dolunca yeni rakam eklenmez. Gösterge taşmaz. |
| **Hata hâli** | Yanlış sayıyı bileşen bilmez. Sonucu uygulama, göstergenin yakınında bir cümleyle söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Tuşa basınca** | Tuş 2 px iner ve bir ton koyulaşır, bırakınca döner. | `motion.press-in` `motion.press-out` `motion.trace` |

{% tabs %}

{% tab title="React" %}

{% code title="number-pad.css" %}
```css
/* Tuşa basınca */
.number-pad {
  transition: transform var(--tg-motion-press-out);
}

.number-pad:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.number-pad__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.number-pad:active .number-pad__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Tuşa basınca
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
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Etiket cevabın ne olduğunu söyler.
- Onay tuşunda yazı yoktur, adı "Check" diye okunur.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Your answer* | *Enter a number* |
| Yetişkin | *What is 7 times 8?* | *Verification* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Your answer, edit text, 24
>
> 7, button
>
> 247
>
> Check, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Rakamlar</kbd> | Göstergeye yazar. Odak bir tuştayken de çalışır. |
| <kbd>Silme</kbd> | Son rakamı siler. |
| <kbd>Enter</kbd> | Göstergedeyken onaylar, tuştayken o tuşa basar. |

- Her tuştan sonra yeni sayı okunur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="NumberPadExample.tsx" %}
```tsx
import { useState } from 'react';
import { NumberPad } from '@tofygo/react';

export default function Example({ onAnswer }: { onAnswer?: (count: number) => void }) {
  const [answer, setAnswer] = useState('');
  return <NumberPad label="How many trains?" maxLength={2} value={answer} onChange={setAnswer} onSubmit={(text) => onAnswer?.(Number(text))} />;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="NumberPadExample.tsx" %}
```tsx
import { useState } from 'react';
import { NumberPad } from '@tofygo/react-native';

export default function Example({ onAnswer }: { onAnswer?: (count: number) => void }) {
  const [answer, setAnswer] = useState('');
  return <NumberPad label="How many trains?" maxLength={2} value={answer} onChange={setAnswer} onSubmit={(text) => onAnswer?.(Number(text))} />;
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Ne yazıldığı: "Your answer". |
| `value` | `string` |  | Yazılan rakamlar. Verilirse siz yönetirsiniz. |
| `defaultValue` | `string` | `''` | İlk rakamlar. |
| `onChange` | `(value: string) => void` |  | Rakam eklenince ya da silinince bütün yazıyla çalışır. |
| `maxLength` | `number` |  | En çok kaç rakam. |
| `onSubmit` | `(value: string) => void` |  | Verilirse son tuş onaylar. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLInputElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `ref` | `React.Ref<TextInputInstance>` |  | Yazı alanına ulaşır: `ref.current?.focus()`. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>NumberPad okur: 16 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `number-pad.disabled.fill` | açık `#efe8fb`, koyu `#3a2462` | `fill.disabled` |
| `number-pad.disabled.text` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `number-pad.fill` | açık `#e3ddfc`, koyu `#5b4386` | `fill.secondary.default` |
| `number-pad.gap` | 8 px | `space.xs` |
| `number-pad.key.md` | 56 px | `size.control.lg` |
| `number-pad.key.lg` | 64 px | `size.control.xl` |
| `number-pad.max-width.md` | 280 px | `ref.size.280` |
| `number-pad.max-width.lg` | 320 px | `ref.size.320` |
| `number-pad.pressed` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `number-pad.radius.md` | 20 px | `radius.control.lg` |
| `number-pad.radius.lg` | 24 px | `radius.control.xl` |
| `number-pad.submit.fill` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `number-pad.submit.pressed` | açık `#7345c4`, koyu `#a98ae0` | `fill.primary.pressed` |
| `number-pad.submit.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `number-pad.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-secondary` |
| `number-pad.type` | Atkinson Hyperlegible Next 700, 28/1.2 | `type.number` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ParentGate</strong></td><td>Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere.</td><td><a href="parent-gate.md">parent-gate.md</a></td><td></td></tr><tr><td><strong>NumberInput</strong></td><td>Bir sayıyı yazarak ya da iki butonla değiştirten alan.</td><td><a href="number-input.md">number-input.md</a></td><td></td></tr><tr><td><strong>PinInput</strong></td><td>Kısa bir kodu karakter karakter gösteren tek alan.</td><td><a href="pin-input.md">pin-input.md</a></td><td></td></tr><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="answer-group.md">answer-group.md</a></td><td></td></tr></tbody></table>
