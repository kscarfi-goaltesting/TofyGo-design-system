---
description: "Birlikte gönderilen alanları denetler, hatayı alanına götürür, kaydın sonucunu söyler."
icon: pen-to-square
tone: calm
keywords:
  - "Form"
  - "form gönderme doğrulama hata"
  - "form submit validation errors"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Form

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/form--belge) |

## Ne zaman kullanılır

- Birkaç alan tek butonla gönderilecekse.
- Hangi alanın düzeltileceği gönderince gösterilecekse.
- Kayıt sunucuda sürerken ve bitince kişiye haber verilecekse.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=form--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=form--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Çocuk bir soruyu cevaplıyorsa: [AnswerGroup](answer-group.md)
- Seçim dokununca hemen geçerliyse: [Switch](switch.md)
- Yalnızca birbirine ait alanlar gruplanacaksa: [Fieldset](fieldset.md)
- Telefonda klavye butonu örtmesin diye ekran kurulacaksa: form onun içine girer: [KeyboardAwareForm](keyboard-aware-form.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/form/button-open-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/form/button-open-yap.png" alt="Doğru: Buton hep basılabilir, eksik olanı form söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Buton hep basılabilir, eksik olanı form söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/form/button-open-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/form/button-open-yapma.png" alt="Yanlış: Alanlar dolana kadar buton kapalı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Alanlar dolana kadar buton kapalı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kapalı buton neyin eksik olduğunu söylemez. Kişi tek tek arar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/form/one-column-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/form/one-column-yap.png" alt="Doğru: Alanlar alt alta, tek sütun."></picture></figure>

{% hint style="success" %}
**Doğru.** Alanlar alt alta, tek sütun.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/form/one-column-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/form/one-column-yapma.png" alt="Yanlış: Alanlar yan yana, dar ve sıkışık."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Alanlar yan yana, dar ve sıkışık.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Göz tek yolda aşağı iner. Yan yana duran alanlardan biri kolayca atlanır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/form/short-button-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/form/short-button-yap.png" alt="Doğru: Buton ne olacağını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Buton ne olacağını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/form/short-button-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/form/short-button-yapma.png" alt="Yanlış: Buton &quot;Submit&quot; diyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Buton "Submit" diyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi basmadan önce sonucu bilmek ister. "Submit" bilgisayarın sözüdür.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/form/mark-optional-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/form/mark-optional-yap.png" alt="Doğru: Boş bırakılabilen alan işaretli."></picture></figure>

{% hint style="success" %}
**Doğru.** Boş bırakılabilen alan işaretli.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/form/mark-optional-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/form/mark-optional-yapma.png" alt="Yanlış: Zorunlu alanlarda yıldız var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Zorunlu alanlarda yıldız var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Alanların çoğu zorunludur. Azınlığı söylemek ekranı sadeleştirir, yıldızın anlamını sormaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/form/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/form/parcalar.png" alt="Form bileşeninin numaralı parçaları: 1 Hata listesi, 2 Alanlar, 3 Sonuç cümlesi, 4 Butonlar"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Hata listesi.** İki ya da daha çok hatada gelir, kayıt kabul edilene kadar durur. Satırı alanına götürür.
2. **Alanlar.** Hatası olan alan kendi cümlesini altında taşır.
3. **Sonuç cümlesi.** Kayıt sürüyor, bitti ya da olmadı. Basılan butonun hemen üstündedir.
4. **Butonlar.** Gönderen buton `submit` alır. Yanındaki vazgeçme butonu `quiet` olur.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Ne zaman denetler** | Gönderince. Yazarken hata göstermez; daha önce gösterdiği hata, alan düzelir düzelmez kalkar ve listedeki satırı yeşile döner. |
| **Odak** | Tek hatada odak alana gider. Birden çok hatada listeye gider ve kaç şeyin düzeltileceği okunur. |
| **Alanın bağı** | Alana `name` verin: hata cümlesi, sonuç rengi ve odak o adla bulunur. Adı olmayan alan da boş ya da yarım kalınca formu durdurur. |
| **Kendi kurduğunuz alan** | `useFormError(name, focus, label)` hatayı verir, odağı ve listedeki adı bağlar. |
| **Kayıt sürerken** | `onSubmit` bir Promise dönerse buton bekler ve ikinci basış kaydı yinelemez. Alanlar açık kalır, yazılan kaybolmaz. |
| **Kaydederken yazan söz** | "Saving…" yazar. İş kaydetmek değilse `savingMessage` ne yapıldığını söyler: "Sending the code…". |
| **Sonucu ekran söylüyorsa** | Kaydedilen form katlanıyor ya da yerini başka bir ekrana bırakıyorsa `savedMessage=""` verilir. Sonucu gelen parça duyurur. |
| **Kapalı bölümdeki alan** | Hatalı alan kapalı bir `Accordion` ya da `Collapsible` içindeyse bölüm kendiliğinden açılır, sonra alana gidilir. |
| **Sunucunun hatası** | `onSubmit` hatayı döndürebilir: `return { code: 'This code is taken.' }`. Hata durum olarak geliyorsa `errors` verilir. |
| **Zorunlu alan** | Web’de `required` yazılan ama boş kalan alan `validate` olmadan da bulunur. Native’de `required` yoktur, `validate` yazılır. |
| **Dar kap** | Alanlar kabın eninde durur, butonlar sığmazsa alt alta iner. |
| **Uzun metin** | Sonuç cümlesi alt satıra iner, butonlar aşağı kayar. Liste sayfayla birlikte kayar. |
| **Boş hâl** | Boş form hatasız açılır. Kişi daha bir şey yapmadan kırmızı görmez. |
| **Hata hâli** | Kaydedilemezse yazılanlar durur, buton yeniden açılır ve cümle ne yapılacağını söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Sonuç gelir** | Yeri kayarak açılır, cümle butonun üstünden iner, ikonu bir kez oturur. | `motion.slide` `motion.place` `motion.fade` |
| **Sonuç değişir** | Eskisi hemen kalkar, yenisi iner. | `motion.place` `motion.fade` |
| **Yeniden yazılır** | "Saved" sözü çekilir: ekrandaki artık kaydedilen hâl değildir. | `motion.close` |

{% tabs %}

{% tab title="React" %}

{% code title="form.css" %}
```css
/* Sonuç gelir */
.form__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

.form__item {
  transform: translateY(var(--y));
  transition: transform var(--tg-motion-place);
}

.form__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Sonuç değişir */
.form__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Yeniden yazılır */
.form[data-closing] {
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

// Sonuç gelir
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>

<Animated.View
  style={[
    { transform: [{ translateY: y }] },
    transition(t.motion.place, 'transform'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />

// Sonuç değişir
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

// Yeniden yazılır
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

- Buton işi adıyla söyler: kaydet, davet et, sınıfı aç.
- Hata cümlesi ne yapılacağını söyler.
- Kaydedilemeyince önce yazılanların durduğu söylenir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Save the class* | *Submit* |
| Yetişkin | *Not saved. What you wrote is still here. Try again.* | *An unexpected error occurred.* |
| Yetişkin | *Write a name.* | *This field is required!* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> New class, form
>
> 2 things to fix, group
>
> Saved.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Alanları, sonra butonları sırayla gezer. |
| <kbd>Enter</kbd> | Tek satırlık alanda formu gönderir. Çok satırlı alanda yeni satır açar. |

- Formun adı `label` ile verilir. Ekran okuyucu formu bu adla listeler.
- Sonuç cümlesi sürekli duran bir `status` bölgesidir: gelince okunur, odak butonda kalır.
- Sayfa hatayla açıldıysa odak yerinden oynamaz. Sayfanın başlığına da hata olduğunu yazın.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="FormExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Form, Select, TextField } from '@tofygo/react';

const levels = [
  { value: 'starters', label: 'Starters' },
  { value: 'movers', label: 'Movers' },
];

interface NewClass {
  name: string;
  level: string;
}

export default function Example({ onSave }: { onSave?: (value: NewClass) => Promise<void> }) {
  const [name, setName] = useState('');
  const [level, setLevel] = useState('');
  return (
    <Form
      label="New class"
      validate={() => ({ name: name.trim() ? undefined : 'Write a name.', level: level ? undefined : 'Pick a level.' })}
      onSubmit={() => onSave?.({ name, level })}
      actions={<Button submit>Save the class</Button>}
    >
      <TextField label="Class name" name="name" value={name} onChange={setName} />
      <Select label="Level" name="level" options={levels} value={level} onChange={setLevel} />
    </Form>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="FormExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Form, Select, TextField } from '@tofygo/react-native';

const levels = [
  { value: 'starters', label: 'Starters' },
  { value: 'movers', label: 'Movers' },
];

interface NewClass {
  name: string;
  level: string;
}

export default function Example({ onSave }: { onSave?: (value: NewClass) => Promise<void> }) {
  const [name, setName] = useState('');
  const [level, setLevel] = useState('');
  return (
    <Form
      label="New class"
      validate={() => ({ name: name.trim() ? undefined : 'Write a name.', level: level ? undefined : 'Pick a level.' })}
      onSubmit={() => onSave?.({ name, level })}
      actions={<Button submit>Save the class</Button>}
    >
      <TextField label="Class name" name="name" value={name} onChange={setName} />
      <Select label="Level" name="level" options={levels} value={level} onChange={setLevel} />
    </Form>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Formun adı: "New class". Ekranda görünmez, ekran okuyucu söyler. |
| `children` (zorunlu) | `ReactNode` |  | Alanlar. Hatası gösterilecek alanın `name` değeri olur. |
| `onSubmit` (zorunlu) | `() => void \| FormErrors \| Promise<void \| FormErrors>` |  | Denetimden geçen form gönderilince çalışır. Promise dönerse bitene kadar `savingMessage`, sonra `savedMessage` ya da `failedMessage` yazar. Sunucunun bulduğu hata döndürülür: `return { code: 'This code is taken.' }`. |
| `actions` | `ReactNode` |  | Alttaki butonlar. Gönderen buton `submit` alır: `<Button submit>Save</Button>`. |
| `validate` | `() => FormErrors` |  | Yanlış alanların adını ve cümlesini verir. Gönderince çalışır. Sonra yalnızca düzelen alanın hatası kaybolur, yazarken yeni hata çıkmaz. |
| `errors` | `FormErrors` |  | Hataları sunucu durum olarak veriyorsa: `useActionState`, sayfayla gelen cevap. Nesne değişince yenileri yazılır. |
| `phase` | `'idle' \| 'saving' \| 'saved' \| 'failed'` |  | Kaydın hâli. Verilirse siz yönetirsiniz. |
| `savingMessage` | `string` |  | Kaydedilirken görünen söz: "Sending the code…". Verilmezse "Saving…" |
| `savedMessage` | `string` |  | Kaydedilince görünen söz. Verilmezse "Saved." Sonucu ekranın kendisi söylüyorsa boş verilir: söz çıkmaz. |
| `failedMessage` | `string` |  | Kaydedilemeyince görünen cümle. Verilmezse hazır metin. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLFormElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Form okur: 2 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `form.actions-gap` | 16 px | `space.sm` |
| `form.gap` | 24 px | `space.md` |

</details>

Doğrudan okuduğu anlamsal değerler: `type.helper`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ErrorSummary</strong></td><td>Formun üstünde düzeltilecekleri sayar, her satır kişiyi kendi alanına götürür.</td><td><a href="error-summary.md">error-summary.md</a></td><td></td></tr><tr><td><strong>FieldMessage</strong></td><td>Kendi kurduğunuz alanın altında sonucu ikon ve tek cümleyle söyler.</td><td><a href="field-message.md">field-message.md</a></td><td></td></tr><tr><td><strong>Fieldset</strong></td><td>İlgili alanları tek başlık altında toplar ve hepsini birlikte kapatabilir.</td><td><a href="fieldset.md">fieldset.md</a></td><td></td></tr><tr><td><strong>KeyboardAwareForm</strong></td><td>iOS ve Android’de klavye açılınca odaktaki alanı ve ana butonu görünür tutan form kabı.</td><td><a href="keyboard-aware-form.md">keyboard-aware-form.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr></tbody></table>
