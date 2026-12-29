---
description: "Birkaç cümlelik yazı alır ve yazı geldikçe uzar."
icon: pen-to-square
tone: calm
keywords:
  - "Textarea"
  - "çok satırlı yazı alanı not mesaj"
  - "multiline input message long text"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Textarea

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 11 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/textarea--belge) |

## Ne zaman kullanılır

- Çocuk bir iki cümle yazacaksa.
- Öğretmen sınıfa not bırakacaksa.
- Yetişkin bir sorunu kendi sözleriyle anlatacaksa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=textarea--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=textarea--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Cevap bir iki kelimeyse: [TextField](text-field.md)
- Çocuk bir kelimeyi harf harf kuracaksa: [SpellRow](spell-row.md)
- Cevap birkaç seçenekten biriyse: [AnswerGroup](answer-group.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/textarea/concrete-prompt-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/textarea/concrete-prompt-yap.png" alt="Doğru: Etiket tek bir şey soruyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Etiket tek bir şey soruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/textarea/concrete-prompt-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/textarea/concrete-prompt-yapma.png" alt="Yanlış: Etiket yalnızca &quot;yaz&quot; diyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Etiket yalnızca "yaz" diyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Boş sayfa çocuğu durdurur. Somut bir soru ilk kelimeyi buldurur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/textarea/room-for-answer-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/textarea/room-for-answer-yap.png" alt="Doğru: Kısa cevap tek satırlık alanda."></picture></figure>

{% hint style="success" %}
**Doğru.** Kısa cevap tek satırlık alanda.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/textarea/room-for-answer-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/textarea/room-for-answer-yapma.png" alt="Yanlış: Kısa cevap üç satırlık alanda."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kısa cevap üç satırlık alanda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kutunun boyu ne kadar yazılacağını anlatır. Büyük kutu, tek kelimeyi eksik gösterir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/textarea/limit-first-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/textarea/limit-first-yap.png" alt="Doğru: Kalan harf yazarken görünüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Kalan harf yazarken görünüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/textarea/limit-first-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/textarea/limit-first-yapma.png" alt="Yanlış: Sınır yazı bitince söyleniyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sınır yazı bitince söyleniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yazılanı sonradan silmek emek kaybıdır. Sınırı bilen kişi cümlesini baştan ona göre kurar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/textarea/label-stays-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/textarea/label-stays-yap.png" alt="Doğru: Soru etikette."></picture></figure>

{% hint style="success" %}
**Doğru.** Soru etikette.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/textarea/label-stays-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/textarea/label-stays-yapma.png" alt="Yanlış: Soru yer tutucuda."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Soru yer tutucuda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yer tutucu ilk harfte kaybolur. Çocuk ne sorulduğunu unutur ve yazdığını siler.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/textarea/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/textarea/parcalar.png" alt="Textarea bileşeninin numaralı parçaları: 1 Etiket, 2 Kutu, 3 Kalan harf"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Ne yazılacağını söyler. Yazmaya başlayınca da yerinde durur.
2. **Kutu.** Üç satırla başlar, yazıyla uzar. Sekiz satırdan sonrası içeride kayar.
3. **Kalan harf.** Yalnızca sınır varsa görünür. Kalanı yazıyla söyler.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Köşe | Yan boşluk | Dikey boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **md** | 16 px | 16 px | 8 px | 18 px | Her ekranda |
| **lg** | 16 px | 16 px | 12 px | 18 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Uzun metin** | Kutu her satırda uzar, sayfa birlikte aşağı iner. `maxRows` dolunca yazı kutunun içinde kayar. |
| **Tek satırla başlama** | `minRows` 1 ise kutu aynı boydaki TextField ile eşit yüksekliktedir. |
| **Sınır dolunca** | Yeni harf eklenmez. "The field is full." yazar ve ekran okuyucu bunu söyler. |
| **Enter** | Yeni satır açar, formu göndermez. Göndermek için ayrı bir buton gerekir. |
| **Kapalıyken** | Yazı okunur kalır ama değiştirilemez. Kopyalanması gerekiyorsa `readOnly` verin. |
| **Uyarı zamanı** | `onBlur` alandan çıkınca çalışır. Uyarıyı orada gösterin; yazarken çıkan uyarı kişiyi böler. |
| **Dar kap** | Kabının genişliğini doldurur. Satırlar daha çabuk dolar, kutu birlikte uzar. |
| **Boş hâl** | `minRows` kadar satır açık durur. `placeholder` örnek gösterir, yazınca kaybolur. |
| **Hata hâli** | Çocuk ekranında `status="not-yet"`, yetişkin ekranında `status="danger"` ile kenar, ikon ve `message` birlikte gelir. Yazılan silinmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Sonuç gelince** | Cümle kutunun altından iner ve belirir, ikonu bir kez oturur. Kenarın rengi geçişle değişir. | `motion.place` `motion.fade` `motion.state` |
| **Düzelince** | Cümle geldiği yere döner ve solar. | `motion.close` |
| **Yazı uzayınca** | Hareket yoktur; kutu yazıyla birlikte hemen uzar. |  |

{% tabs %}

{% tab title="React" %}

{% code title="textarea.css" %}
```css
/* Sonuç gelince */
.textarea__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.textarea[data-selected] .textarea__fill {
  opacity: 1;
}

.textarea__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Düzelince */
.textarea[data-closing] {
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
import { animate, fade, settleFrom, transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Sonuç gelince
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

// Düzelince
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

- Etiket soru ya da fiildir: "What did you see?", "Describe the problem".
- Açıklama ne kadar yazılacağını söyler, neyin yazılacağını değil.
- Yer tutucu cümlenin başını verir: "I saw a…".
- Sonuç cümlesi bir sonraki adımı söyler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *What did you see?* | *Write something here* |
| Çocuk | *Add one more sentence.* | *Your answer is too short!* |
| Yetişkin | *Describe the problem* | *Message* |
| Yetişkin | *Keep it under 80 characters.* | *Limit exceeded* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> What did you see?, text area, Two sentences are enough.
>
> Note to the class, text area, 50 characters left
>
> The field is full.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Alana gelir ve alandan çıkar. Sekme boşluğu yazmaz. |
| <kbd>Enter</kbd> | Yeni satır açar. |

- Kalan harf her tuşta söylenmez: yalnızca alana gelince ve sınır dolunca.
- Yazının dili ekranın dilinden farklıysa `lang` verin. Ekran okuyucu doğru sesle okur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="TextareaExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Stack, Textarea } from '@tofygo/react';

const sentences = (text: string) => text.split(/[.!?]+/).filter((part) => part.trim() !== '').length;

export default function Example() {
  const [story, setStory] = useState('');
  const [checked, setChecked] = useState(false);
  const enough = sentences(story) >= 2;

  return (
    <Stack gap="md">
      <Textarea
        label="What did you see?"
        description="Two sentences are enough."
        placeholder="I saw a…"
        lang="en"
        maxLength={200}
        value={story}
        onChange={(text) => {
          setStory(text);
          setChecked(false);
        }}
        status={checked ? (enough ? 'correct' : 'not-yet') : 'default'}
        message={checked ? (enough ? 'Your story has two sentences.' : 'Add one more sentence.') : undefined}
      />
      <Button onPress={() => setChecked(true)} fullWidth>
        Check
      </Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="TextareaExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Stack, Textarea } from '@tofygo/react-native';

const sentences = (text: string) => text.split(/[.!?]+/).filter((part) => part.trim() !== '').length;

export default function Example() {
  const [story, setStory] = useState('');
  const [checked, setChecked] = useState(false);
  const enough = sentences(story) >= 2;

  return (
    <Stack gap="md">
      <Textarea
        label="What did you see?"
        description="Two sentences are enough."
        placeholder="I saw a…"
        lang="en"
        maxLength={200}
        value={story}
        onChange={(text) => {
          setStory(text);
          setChecked(false);
        }}
        status={checked ? (enough ? 'correct' : 'not-yet') : 'default'}
        message={checked ? (enough ? 'Your story has two sentences.' : 'Add one more sentence.') : undefined}
      />
      <Button onPress={() => setChecked(true)} fullWidth>
        Check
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
| `label` (zorunlu) | `string` |  | Alanın adı. Hep görünür; kaybolan yer tutucu etiketin yerine geçmez. |
| `value` | `string` |  | Yazılan. Verilirse siz yönetirsiniz. |
| `defaultValue` | `string` | `''` | İlk yazı. |
| `onChange` | `(value: string) => void` |  | Her harfte yeni yazıyla çalışır. |
| `onBlur` | `(value: string) => void` |  | Alandan çıkınca, yazılanla çalışır. Uyarı yazarken değil burada gösterilir. |
| `placeholder` | `string` |  | Boş alandaki örnek. Etiketin yerine geçmez. |
| `minRows` | `number` | `3` | Boşken görünen satır sayısı. |
| `maxRows` | `number` | `8` | Bundan sonrası alanın içinde kayar. |
| `maxLength` | `number` |  | Sınır varsa kalan karakter yazıyla söylenir. |
| `lang` | `'en' \| 'tr'` |  | Yazılacak metnin dili. |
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
| `ref` | `Ref<HTMLTextAreaElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `ref` | `React.Ref<TextInputInstance>` |  | Yazı alanına ulaşır: `ref.current?.focus()`. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Textarea okur: 3 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `textarea.padding-block.md` | 8 px | `space.xs` |
| `textarea.padding-block.lg` | 12 px | `inner.md` |
| `textarea.type` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |

</details>

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr><tr><td><strong>SpellRow</strong></td><td>Harf dizme oyunu: çocuk kelimeyi dinler ve tepsideki harflerden kurar.</td><td><a href="spell-row.md">spell-row.md</a></td><td></td></tr><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="answer-group.md">answer-group.md</a></td><td></td></tr></tbody></table>
