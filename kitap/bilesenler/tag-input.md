---
description: "Yazarak eklenen kısa etiketler, yalnızca yetişkin ekranında."
icon: pen-to-square
tone: calm
keywords:
  - "TagInput"
  - "etiket ekleme etiket girişi"
  - "tags tokens keywords emails"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# TagInput

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin | [Storybook'ta 8 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/tag-input--belge) |

## Ne zaman kullanılır

- Kişi birkaç kısa şey yazacaksa: konu, öğrenci adı, e-posta.
- Liste önceden belli değilse ya da yalnızca öneri ise.
- Bir listeyi yapıştırıp ayırmak işe yarayacaksa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=tag-input--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=tag-input--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Seçenekler belli ve kısaysa: [CheckboxGroup](checkbox-group.md)
- Listeden tek şey seçilecekse: [Combobox](combobox.md)
- Uzun bir cümle yazılacaksa: [Textarea](textarea.md)
- Etiketler süzgeçse: [Chip](chip.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tag-input/short-tags-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tag-input/short-tags-yap.png" alt="Doğru: Etiketler bir iki kelime."></picture></figure>

{% hint style="success" %}
**Doğru.** Etiketler bir iki kelime.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tag-input/short-tags-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tag-input/short-tags-yapma.png" alt="Yanlış: Etiketler cümle uzunluğunda."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Etiketler cümle uzunluğunda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Etiketler göz atarak okunur. Uzun etiket satırı doldurur ve hangisinin nerede bittiği anlaşılmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tag-input/known-list-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tag-input/known-list-yap.png" alt="Doğru: Belli günler işaretleniyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Belli günler işaretleniyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tag-input/known-list-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tag-input/known-list-yapma.png" alt="Yanlış: Belli günler elle yazılıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Belli günler elle yazılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yazmak yavaştır ve aynı gün iki türlü yazılabilir. Seçenek belliyse kişi onu görüp seçmeli.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tag-input/say-limit-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tag-input/say-limit-yap.png" alt="Doğru: En çok kaç etiket olduğu baştan yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** En çok kaç etiket olduğu baştan yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tag-input/say-limit-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tag-input/say-limit-yapma.png" alt="Yanlış: Sınır ancak aşınca öğreniliyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sınır ancak aşınca öğreniliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi hangilerini yazacağını sınırı bilerek seçer. Sonradan öğrenirse baştan düşünür.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tag-input/many-only-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tag-input/many-only-yap.png" alt="Doğru: Tek değer için TextField."></picture></figure>

{% hint style="success" %}
**Doğru.** Tek değer için TextField.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tag-input/many-only-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tag-input/many-only-yapma.png" alt="Yanlış: Tek değer için etiket alanı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Tek değer için etiket alanı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Etiket kutusu birden çok şey beklendiğini söyler. Tek ad yazan kişi eksik bıraktığını sanır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/tag-input/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/tag-input/parcalar.png" alt="TagInput bileşeninin numaralı parçaları: 1 Etiket, 2 İpucu, 3 Eklenen, 4 Kaldır, 5 Alan"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Ne yazılacağı. Hep görünür.
2. **İpucu.** Enter ile eklendiğini söyler. Kendi açıklaman varsa yerini ona bırakır, okuyucu yine duyar.
3. **Eklenen.** Yazılanın eklenmiş hâli.
4. **Kaldır.** Yalnızca o etiketi kaldırır.
5. **Alan.** Sıradaki etiket burada yazılır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Etiketin boyu | Köşe | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **md** | 48 px | 32 px | 16 px | 18 px | Yetişkin |
| **lg** | 56 px | 40 px | 16 px | 18 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Ekleme** | Enter, virgül, noktalı virgül ve yeni satır etiketi bitirir. Alandan çıkınca yarım kalan yazı da eklenir. |
| **Yapıştırma** | Virgülle ya da satırla ayrılmış liste tek seferde ayrı etiketler olur. |
| **Hata hâli** | Aynı etiket eklenmez, nedeni alanın altında yazar. Büyük küçük harf ve Türkçe harf farkı sayılmaz. |
| **Sınır** | `max` dolunca yazılan silinmez. Yapıştırılan listeden sığmayanların hepsi alanda bekler. |
| **Öneri** | Web’de alanın altında bir listedir. Native’de sayfanın içinde en çok dört satırdır; klavye kapanmaz. |
| **Dar kap** | Sığmayan etiket alt satıra iner. Kutu alta doğru uzar, etiket kesilmez. Yazılacak yer ancak alana gelince açılır, altta boş satır durmaz. |
| **Uzun metin** | Kabından uzun etiket kendi içinde alt satıra iner. |
| **Boş hâl** | Etiket yokken `placeholder` ve altında “Press Enter after each one.” görünür. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Etiket eklenince ya da geri gelince** | Yerine küçükten büyüyüp oturur. Sonrakiler ona yer açar. | `motion.place` `motion.fade` |
| **Etiket kaldırılınca** | Küçülür ve solar. Boşalan satır kayarak kapanır. | `motion.close` `motion.slide` |
| **Etiketler yer değiştirince** | Aynı satırda kalan etiket yeni yerine kayar, satır değiştiren yeni yerinde belirir. Hızlı eklemede hareket yarıda kesilir, zıplamaz. | `motion.slide` `motion.fade` |
| **Öneri çıkınca** | Web’de liste alandan büyüyerek açılır. | `motion.open` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="tag-input.css" %}
```css
/* Etiket eklenince ya da geri gelince */
.tag-input__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Etiket kaldırılınca */
.tag-input__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

.tag-input[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}

/* Etiketler yer değiştirince */
.tag-input__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

.tag-input__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Öneri çıkınca */
.tag-input__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.tag-input__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, settleFrom, transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Etiket eklenince ya da geri gelince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

// Etiket kaldırılınca
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>

<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>

// Etiketler yer değiştirince
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />

// Öneri çıkınca
<Animated.View
  style={[
    { transformOrigin: origin, opacity: open ? 1 : 0, transform: [{ scale: open ? 1 : t.overlay.scale }] },
    transitions([open ? t.motion.open : t.motion.close, 'transform'], [t.motion.fade, 'opacity']),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Etiket çoğuldur: "Subjects".
- Yer tutucu tek bir şeyi söyler: "Type a subject".
- Sınır varsa açıklamada yazar.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Type a subject* | *Add tags…* |
| Yetişkin | *Up to three subjects.* | *Max: 3* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Subjects, edit text, Press Enter after each one.
>
> Added: Animals
>
> Removed: Animals
>
> Already on the list: Animals

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter ya da virgül</kbd> | Yazılanı ekler. |
| <kbd>Aşağı ok</kbd> | Önerilerde gezer. Enter işaretli öneriyi ekler. |
| <kbd>Geri</kbd> | Alan boşken son etiketi kaldırır. Basılı tutmak yalnızca yazıyı siler. |
| <kbd>Shift+Tab</kbd> | Etiketlere geçer. Hepsi tek Tab durağıdır. |
| <kbd>Sol ve sağ ok</kbd> | Etiketlerde gezer. |
| <kbd>Delete ya da Geri</kbd> | Odaktaki etiketi kaldırır, odak yanındakine geçer. |

- Son etiket kaldırılınca odak yazılan alana döner.
- Web’de `name` verilirse her etiket ayrı değer olarak gönderilir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="TagInputExample.tsx" %}
```tsx
import { useState } from 'react';
import { TagInput } from '@tofygo/react';

export default function Example() {
  const [subjects, setSubjects] = useState(['Animals', 'Food']);
  return (
    <TagInput
      label="Subjects"
      description="Children see games about these."
      placeholder="Type a subject"
      suggestions={['Animals', 'Colours', 'Family', 'Food', 'Music', 'Sports', 'Weather']}
      max={5}
      value={subjects}
      onChange={setSubjects}
    />
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="TagInputExample.tsx" %}
```tsx
import { useState } from 'react';
import { TagInput } from '@tofygo/react-native';

export default function Example() {
  const [subjects, setSubjects] = useState(['Animals', 'Food']);
  return (
    <TagInput
      label="Subjects"
      description="Children see games about these."
      placeholder="Type a subject"
      suggestions={['Animals', 'Colours', 'Family', 'Food', 'Music', 'Sports', 'Weather']}
      max={5}
      value={subjects}
      onChange={setSubjects}
    />
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Alanın adı. Hep görünür; kaybolan yer tutucu etiketin yerine geçmez. |
| `value` | `readonly string[]` |  | Etiketler. Verilirse siz yönetirsiniz. |
| `defaultValue` | `readonly string[]` |  | İlk etiketler. |
| `onChange` | `(value: string[]) => void` |  | Etiket eklenince ya da kaldırılınca bütün listeyle çalışır. |
| `suggestions` | `readonly string[]` |  | Yazarken önerilenler. |
| `max` | `number` |  | En çok kaç etiket. |
| `placeholder` | `string` |  | Boş alandaki örnek. Etiketin yerine geçmez. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `name` | `string` |  | Formdaki adı. `Form` hatayı bu ada göre alana götürür; web'de gönderilen değerin de adıdır. |
| `hideLabel` | `boolean` |  | Etiketi görünmez yapar, ekran okuyucuya bırakır. Yalnızca anlamı çevresinden belli olan alanda. |
| `description` | `string` |  | Etiketin altındaki kısa açıklama. Yazmaya başlamadan önce okunur. |
| `message` | `string` |  | Alanın altındaki cümle. `status` ile birlikte sonucu ve ne yapılacağını söyler. |
| `status` | `'default' \| 'correct' \| 'not-yet' \| 'danger'` | `'default'` | Alanın sonucu. Kenar rengiyle birlikte ikon da değişir. Hata yetişkinde `danger`, çocukta `not-yet` olur. |
| `optional` | `boolean` |  | Boş bırakılabiliyorsa etiketin yanına "optional" yazar. Zorunlu alan yıldızla işaretlenmez. |
| `disabled` | `boolean` |  | Şu an kullanılamıyor. Yazısı okunur kalır. |
| `readOnly` | `boolean` |  | Değer okunur ve kopyalanır, değiştirilmez. |
| `name` | `string` |  | Form gönderilince değerin adı. Form sıfırlanınca alan ilk değerine döner. Yalnızca React. |
| `form` | `string` |  | Bağlı olduğu formun kimliği, form dışındaysa. Yalnızca React. |
| `required` | `boolean` |  | Boşken form gönderilmez: `Form` bizim cümlemizi yazar, düz `form` tarayıcının uyarısını gösterir. Yalnızca React. |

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

<summary>TagInput okur: 15 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `chip.fill.disabled` | açık `#efe8fb`, koyu `#3a2462` | `fill.disabled` |
| `chip.fill.plain` | açık `#e3ddfc`, koyu `#5b4386` | `fill.secondary.default` |
| `chip.fill.plain-pressed` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `chip.radius` | 9999 px | `radius.tag` |
| `chip.text.disabled` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `chip.text.plain` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-secondary` |
| `chip.type.sm` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `chip.type.md` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `field.disabled-border` | açık `#d7cbf7`, koyu `#5b4386` | `border.disabled` |
| `tag-input.gap` | 8 px | `inner.sm` |
| `tag-input.input-width` | 80 px | `ref.size.80` |
| `tag-input.tag-height.md` | 32 px | `size.control.xs` |
| `tag-input.tag-height.lg` | 40 px | `size.control.sm` |
| `tag-input.tag-padding` | 12 px | `inner.md` |
| `tag-input.tag-padding-block` | 4 px | `inner.xs` |

</details>

Doğrudan okuduğu anlamsal değerler: `border.focus` `line-width.control` `line-width.focus` `offset.touch` `radius.tag` `size.touch`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Chip</strong></td><td>Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket.</td><td><a href="chip.md">chip.md</a></td><td></td></tr><tr><td><strong>Combobox</strong></td><td>Uzun bir listede yazarak seçim, yalnızca yetişkin ekranında.</td><td><a href="combobox.md">combobox.md</a></td><td></td></tr><tr><td><strong>CheckboxGroup</strong></td><td>Aynı soruya birden çok cevap verilebilen kutular.</td><td><a href="checkbox-group.md">checkbox-group.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr></tbody></table>
