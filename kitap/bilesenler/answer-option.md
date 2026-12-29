---
description: "Sorunun bir şıkkı; dokunmak cevap vermektir."
icon: circle-question
tone: brand
keywords:
  - "AnswerOption"
  - "şık seçenek cevap"
  - "choice answer option quiz"
  - "Soru"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# AnswerOption

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Soru](grup-soru.md) | React ve React Native | Çocuk | [Storybook'ta 8 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/answer-option--belge) |

## Ne zaman kullanılır

- İki ile dört şıktan biri doğruysa.
- Şık bir kelime, kısa bir cümle ya da bir çizimse.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=answer-option--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=answer-option--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Soru şıkları, denemeleri ve sırasıyla birlikte kurulacaksa: [AnswerGroup](answer-group.md)
- Doğru cevabı olmayan bir seçimse: [RadioGroup](radio-group.md)
- Kelime ile çizim eşlenecekse: [MatchPair](match-pair.md)
- Birden çok şey seçilecekse: [CheckboxGroup](checkbox-group.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-option/similar-length-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-option/similar-length-yap.png" alt="Doğru: Şıklar benzer uzunlukta."></picture></figure>

{% hint style="success" %}
**Doğru.** Şıklar benzer uzunlukta.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-option/similar-length-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-option/similar-length-yapma.png" alt="Yanlış: Doğru şık ötekilerden uzun ve ayrıntılı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Doğru şık ötekilerden uzun ve ayrıntılı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk dinlediğini değil, en uzun yazıyı seçer.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-option/word-with-picture-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-option/word-with-picture-yap.png" alt="Doğru: Çizimin altında kelimesi var."></picture></figure>

{% hint style="success" %}
**Doğru.** Çizimin altında kelimesi var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-option/word-with-picture-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-option/word-with-picture-yapma.png" alt="Yanlış: Şıklarda yalnızca numara var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Şıklarda yalnızca numara var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Şık aynı zamanda öğretir. Çizim ile kelime birlikte akılda kalır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-option/no-trick-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-option/no-trick-yap.png" alt="Doğru: Sonuç bir işaret ve &quot;Not yet&quot;."></picture></figure>

{% hint style="success" %}
**Doğru.** Sonuç bir işaret ve "Not yet".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-option/no-trick-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-option/no-trick-yapma.png" alt="Yanlış: Denenmiş şık kapalı ve nedeni yazmıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Denenmiş şık kapalı ve nedeni yazmıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk hangi şıkkı denediğini ve ne olduğunu görmeli. Solgun bir kutu bunu anlatmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/answer-option/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/answer-option/parcalar.png" alt="AnswerOption bileşeninin numaralı parçaları: 1 Çizim, 2 Yazı, 3 Sonuç"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Çizim.** İsteğe bağlı. Yazısı yine durur.
2. **Yazı.** Atkinson, kalın. Öğretilen dildedir.
3. **Sonuç.** Bir kelime ve bir işaret: "Yes" ve tik.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **lg** | 64 px | 16 px | 16 px | 20 px kalın, yetişkinde 18 px kalın | Çocuk |
| **xl** | 72 px | 16 px | 16 px | 20 px kalın, yetişkinde 18 px kalın |  |
| **fill** | 56 px | 16 px | 16 px | 20 px kalın, yetişkinde 18 px kalın |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dokunma alanı** | Kutunun dört yanından 4 px taşar: kenara basan parmak da şıkkı seçer. İki şıkkın alanı arasında 8 px kalır, komşusu seçilmez. |
| **Dokununca** | Renk 100 ms içinde değişir, sonra işaret gelir. Şık, çizimi ve yazısı yerinden oynamaz. |
| **Sonucun yeri** | Alt alta dizilen şıkta satırın sağ ucundadır. Izgaradaki şıkta öbür kartlardaki gibi sağ üst köşeye basılır. |
| **Uzun yazı** | İkinci satıra iner, kutu uzar. Sonuç kelimesi yazının üstüne binmez. |
| **Koyu tema** | Bekleyen şık koyudur. Sonuçlanan şıkkın ışığı yanar: zemini açık yeşil ya da açık sarı, yazısı koyu olur. |
| **Denenmiş şık** | Bir daha seçilmez ama okunur. Öbür şıklar açık kalır. |
| **Boylar** | `lg` 64 px, `xl` 72 px. Kısa ekranda 56 ve 64 px’e iner, böylece bütün şıklar görünür. `fill` boyunu kabından alır, çizimli kartta kelimeden kalan yer çizimindir. |
| **Dar kap** | Kabını doldurur. Sonuç kelimesi sığmazsa yazının altına iner, ikon yerinde kalır. |
| **Boş hâl** | Yoktur: şıkkın her zaman bir yazısı vardır. Çizim verilmezse yeri kalmaz. |
| **Hata hâli** | Yanlış seçim “Not yet” der ve sarı görünür. Kırmızı, çarpı ve ceza yoktur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Doğruysa** | Tik eğik gelir, düz oturur. | `delay.answer` `motion.check` |
| **Henüz değilse** | Dönen ok bir tur atar ve durur. | `delay.answer` `motion.icon` |
| **Azaltılmış harekette** | İşaret dönmeden belirir. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="answer-option.css" %}
```css
/* Doğruysa */
.answer-option__mark {
  transition: transform var(--tg-motion-check);

  @starting-style {
    transform: rotate(calc(var(--tg-tilt-mark) * -1)) scale(var(--tg-scale-mark));
  }
}
```
{% endcode %}

{% code title="Bileşenle" %}
```tsx
<Icon icon={StarIcon} playKey={count} />
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { StarIcon } from '@tofygo/icons';
import { Icon, animate, useTokens, type Keyframes } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Doğruysa
// İşaret eğik ve küçük gelir, düz oturur.
const press: Keyframes = {
  from: { transform: [{ rotate: `${-t.tilt.mark}deg` }, { scale: t.scale.mark }] },
  to: { transform: [{ rotate: '0deg' }, { scale: 1 }] },
};

<Animated.View style={animate([press, t.motion.check, { delay: t.delay.answer }])} />

// Henüz değilse
<Icon icon={StarIcon} playKey={count} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Kısa yazılır, sonunda nokta olmaz.
- Bütün şıklar aynı biçimdedir: hepsi isim ya da hepsi cümle.
- "All of the above" gibi şık yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *an umbrella* | *The correct one is the umbrella* |
| Çocuk | *She is late.* | *none of these* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> an umbrella, radio button, not checked
>
> an umbrella Yes, radio button, checked
>
> a bicycle This one, radio button, not checked

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Ok tuşları</kbd> | Şıklar arasında gezer, cevap vermez. |
| <kbd>Boşluk</kbd> <kbd>Enter</kbd> | Odaktaki şıkkı cevap olarak verir. |

- Durum renk, işaret ve kelimeyle birlikte görünür. Gri tonda da ayrılır.
- Şıkkın yazısı kendi diliyle okunur: `lang` varsayılanı `en`. Sonuç sözü arayüzün dilindedir.
- Uygulamanın açtığı cevap seçili sayılmaz: çocuk onu seçmedi. "This one" sözü yeter.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="AnswerOptionExample.tsx" %}
```tsx
import { useState } from 'react';
import { AnswerOption, Button, Stack } from '@tofygo/react';

export default function Example() {
  const [answer, setAnswer] = useState<string | null>(null);
  const status = (value: string) => (answer !== value ? 'idle' : value === 'key' ? 'correct' : 'not-yet');
  return (
    <Stack gap="md">
      <AnswerOption value="hat" label="a hat" word="hat" status={status('hat')} onChoose={setAnswer} />
      <AnswerOption value="key" label="a key" word="key" status={status('key')} onChoose={setAnswer} />
      <Button variant="quiet" onPress={() => setAnswer(null)}>
        Start again
      </Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="AnswerOptionExample.tsx" %}
```tsx
import { useState } from 'react';
import { AnswerOption, Button, Stack } from '@tofygo/react-native';

export default function Example() {
  const [answer, setAnswer] = useState<string | null>(null);
  const status = (value: string) => (answer !== value ? 'idle' : value === 'key' ? 'correct' : 'not-yet');
  return (
    <Stack gap="md">
      <AnswerOption value="hat" label="a hat" word="hat" status={status('hat')} onChoose={setAnswer} />
      <AnswerOption value="key" label="a key" word="key" status={status('key')} onChoose={setAnswer} />
      <Button variant="quiet" onPress={() => setAnswer(null)}>
        Start again
      </Button>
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
| `value` (zorunlu) | `string` |  | Şıkkın kimliği. |
| `label` (zorunlu) | `string` |  | Şıkkın yazısı. Görselli şıkta da yazılır. |
| `status` | `'idle' \| 'selected' \| 'correct' \| 'not-yet' \| 'revealed' \| 'disabled'` | `'idle'` | Durum kenar, ikon ve kelimeyle birlikte görünür. `revealed`: cevap sakince gösterildi. |
| `onChoose` | `(value: string) => void` |  | Şıkka basılınca değeriyle çalışır. |
| `word` | `'letter' \| 'apple' \| 'backpack' \| 'ball' \| 'bench' \| 'bicycle' \| 'boots' \| 'bottle' \| 'bread' \| 'bus' \| 'camera' \| 'cheese' \| 'clock' \| 'flower' \| 'hat' \| 'ice-cream' \| 'key' \| 'lamp' \| 'map' \| 'orange' \| 'suitcase' \| 'tea' \| 'ticket' \| 'umbrella'` |  | Markanın hazır çizimi: `apple`. `source` verilirse o görünür. |
| `source` | `ImageSource` |  | Uygulamanın görseli. |
| `size` | `'lg' \| 'xl' \| 'fill'` | `'lg'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. `fill` boyunu kabından alır: çizim karta kalan yer kadardır, en az 48 px. |
| `layout` | `'list' \| 'grid'` | `'list'` | `grid` içinde çizim üstte, yazı altta durur. `AnswerGroup` kendisi verir. |
| `lang` | `'en' \| 'tr'` | `'en'` | Şıkkın dili. Verilmezse `en`: öğretilen dil. |
| `tabIndex` | `number` |  | Grubun tek Tab durağı. `AnswerGroup` kendisi verir. Yalnızca React. |
| `onFocus` | `() => void` |  | Klavye bu şıkka gelince çalışır. Grup, okların nerede olduğunu bununla izler. Yalnızca React. |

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

<summary>AnswerOption okur: 30 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `answer-option.art-size` | 48 px | `size.icon.lg` |
| `answer-option.border.correct` | açık `#2f6b3b`, koyu `#57b269` | `border.correct` |
| `answer-option.border.default` | açık `#d7cbf7`, koyu `#5b4386` | `border.soft` |
| `answer-option.border.disabled` | açık `#d7cbf7`, koyu `#5b4386` | `border.disabled` |
| `answer-option.border.hover` | `#9c86cc` | `border.soft-hover` |
| `answer-option.border.not-yet` | açık `#765e04`, koyu `#ffd966` | `border.not-yet` |
| `answer-option.border.selected` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `answer-option.fill.correct` | `#c8f0d0` | `fill.correct.subtle` |
| `answer-option.fill.default` | açık `#ffffff`, koyu `#3a2462` | `surface.raised` |
| `answer-option.fill.disabled` | açık `#efe8fb`, koyu `#241640` | `surface.sunken` |
| `answer-option.fill.not-yet` | `#ffecb3` | `fill.not-yet.subtle` |
| `answer-option.fill.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `answer-option.fill.selected` | açık `#efe8fb`, koyu `#4a3175` | `surface.selected` |
| `answer-option.gap` | 8 px | `space.xs` |
| `answer-option.height.lg` | 64 px | `ref.size.64` |
| `answer-option.height.short-lg` | 56 px | `size.control.lg` |
| `answer-option.height.short-xl` | 64 px | `size.control.xl` |
| `answer-option.height.xl` | 72 px | `ref.size.72` |
| `answer-option.height-share.lg` | 0.0875 |  |
| `answer-option.height-share.xl` | 0.1 |  |
| `answer-option.padding` | 16 px | `space.sm` |
| `answer-option.padding-block` | 8 px | `inner.sm` |
| `answer-option.picture-least` | 48 px | `ref.size.48` |
| `answer-option.picture-padding` | 20 px | `inner.xl` |
| `answer-option.picture-share` | 0.6 |  |
| `answer-option.picture-size` | 96 px | `ref.size.96` |
| `answer-option.picture-wide` | 160 px | `ref.size.160` |
| `answer-option.radius` | 16 px | `radius.field.lg` |
| `answer-option.reach` | 4 px | `ref.size.4` |
| `answer-option.type` | çocuk Atkinson Hyperlegible Next 700, 20/1.3, yetişkin Atkinson Hyperlegible Next 700, 18/1.3 | `type.question` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.answer` `inner.md` `line-width.control` `line-width.selected` `motion.fade` `text.default` `type.helper-strong`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="answer-group.md">answer-group.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="feedback-bar.md">feedback-bar.md</a></td><td></td></tr><tr><td><strong>QuestionHeader</strong></td><td>Soru cümlesi ve onu okuyan dinle butonu.</td><td><a href="question-header.md">question-header.md</a></td><td></td></tr><tr><td><strong>RadioGroup</strong></td><td>Birkaç seçenekten yalnızca birini seçtirir.</td><td><a href="radio-group.md">radio-group.md</a></td><td></td></tr></tbody></table>
