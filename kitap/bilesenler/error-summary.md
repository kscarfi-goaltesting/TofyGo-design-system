---
description: "Formun üstünde düzeltilecekleri sayar, her satır kişiyi kendi alanına götürür."
icon: pen-to-square
tone: calm
keywords:
  - "ErrorSummary"
  - "hata özeti form hataları"
  - "form errors summary validation list"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ErrorSummary

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin | [Storybook'ta 4 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/error-summary--belge) |

## Ne zaman kullanılır

- Gönderilen formda iki ya da daha çok alan düzeltilecekse.
- Sunucu, sayfada alanı olmayan bir hata döndürdüyse.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=error-summary--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=error-summary--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Tek hata varsa: odak alana gider, cümle orada okunur: [FieldMessage](field-message.md)
- Form bileşenini kullanıyorsanız: listeyi o çizer: [Form](form.md)
- Haber bir forma ait değilse: [Alert](alert.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/error-summary/same-sentence-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/error-summary/same-sentence-yap.png" alt="Doğru: Listedeki cümle alanın altındakiyle aynı."></picture></figure>

{% hint style="success" %}
**Doğru.** Listedeki cümle alanın altındakiyle aynı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/error-summary/same-sentence-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/error-summary/same-sentence-yapma.png" alt="Yanlış: Aynı hata iki yerde iki ayrı cümle."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Aynı hata iki yerde iki ayrı cümle.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi listede okuduğunu alanda arar. Aynı cümleyi görünce doğru yerde olduğunu anlar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/error-summary/above-fields-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/error-summary/above-fields-yap.png" alt="Doğru: Liste alanların üstünde."></picture></figure>

{% hint style="success" %}
**Doğru.** Liste alanların üstünde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/error-summary/above-fields-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/error-summary/above-fields-yapma.png" alt="Yanlış: Liste butonun altında, gözden uzakta."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Liste butonun altında, gözden uzakta.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Üstteki liste önce okunur ve sırayla aşağı götürür. Alttaki, düzeltilecek yerin ters yönündedir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/error-summary/only-many-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/error-summary/only-many-yap.png" alt="Doğru: Tek hatada yalnızca alanın kendi cümlesi."></picture></figure>

{% hint style="success" %}
**Doğru.** Tek hatada yalnızca alanın kendi cümlesi.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/error-summary/only-many-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/error-summary/only-many-yapma.png" alt="Yanlış: Tek hata için bir liste."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Tek hata için bir liste.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Tek satırlık liste fazladan bir duraktır. Aynı cümle iki kez okunur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/error-summary/what-to-do-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/error-summary/what-to-do-yap.png" alt="Doğru: Satır ne yapılacağını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Satır ne yapılacağını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/error-summary/what-to-do-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/error-summary/what-to-do-yapma.png" alt="Yanlış: Satır yalnızca geçersiz diyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Satır yalnızca geçersiz diyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi listeye bakıp ne yapacağını bilmek ister. "Geçersiz" sözü bir adım vermez.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/error-summary/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/error-summary/parcalar.png" alt="ErrorSummary bileşeninin numaralı parçaları: 1 İkon, 2 Başlık, 3 Alansız satır, 4 Alanın adı, 5 Cümle, 6 Ok"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **İkon.** Ünlem. Rengi göremeyen de hatayı biçiminden tanır.
2. **Başlık.** Kaç şeyin düzeltileceğini söyler. Kutunun ekran okuyucudaki adı da odur.
3. **Alansız satır.** Sayfada düzelteceği alan yoktur. Basılmaz, başta durur ve kalın yazılır.
4. **Alanın adı.** Alanın ekrandaki adıyla aynıdır.
5. **Cümle.** Alanın altında yazan cümlenin aynısı.
6. **Ok.** Satırın bir yere götürdüğünü gösterir. Alan düzelince yerine tik gelir.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Satıra basınca** | Odak alana gider, ekran alanı görünür yere getirir. `Form` içinde bunu form yapar; tek başına kullanınca `onSelect` alanın adını verir. |
| **Sıra** | Satırlar alanların sayfadaki sırasındadır. Alanı olmayan hata başta durur. |
| **Bir alan düzelince** | Satırı yerinde kalır, yeşile döner ve tik alır; başlıktaki sayı azalır. Alttaki alanlar yazarken yerinden oynamaz. |
| **Hepsi düzelince** | Kutu aynı boyda yeşile döner ve "All fixed" der. Form kabul edilince kalkar. |
| **Dar kap** | Düzen değişmez: ad üstte, cümle altında, ok satırın sonundadır. |
| **Uzun metin** | Ad ve cümle alt satıra iner, kesilmez. Satırın dokunma yüksekliği 48 pikselden az olmaz. |
| **Boş hâl** | `errors` boşsa hiçbir şey çizilmez. Koşula bağlaman gerekmez. |
| **Hata hâli** | Bileşenin kendisi hata hâlidir. Çocuk ekranında kullanılmaz: orada tek alan ve sarı `not-yet` vardır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Liste gelir** | Önce yeri kayarak açılır, sonra kutu yukarıdan iner. | `motion.slide` `delay.answer` `motion.open` `motion.fade` |
| **Bir alan düzelir** | Satırın zemini yeşile döner, ok yerini tike bırakır. Hiçbir satır yer değiştirmez. | `motion.state` |
| **Satıra basılır** | Satır yerinden oynamaz, zemini değişir. | `motion.press-in` `motion.press-out` |

{% tabs %}

{% tab title="React" %}

{% code title="error-summary.css" %}
```css
/* Liste gelir */
.error-summary__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

.error-summary__panel {
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: translateY(calc(var(--tg-offset-enter) * -1));
  }
}

/* Bir alan düzelir */
.error-summary__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.error-summary[data-selected] .error-summary__fill {
  opacity: 1;
}

/* Satıra basılır */
.error-summary:active .error-summary__tone {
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
import { animate, fade, rise, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Liste gelir
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>

<Animated.View style={animate([rise(-t.offset.enter), t.motion.open], [fade, t.motion.fade])} />

// Bir alan düzelir
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

// Satıra basılır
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

- Başlık kaç şey olduğunu söyler, kişiyi suçlamaz.
- Satır alanın adıyla başlar, ne yapılacağıyla biter.
- Alanı olmayan hatada çıkış yolu da yazılır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *2 things to fix* | *Form submission failed!* |
| Yetişkin | *Class name. Write a name.* | *Name is a required field.* |
| Yetişkin | *This class is full. Ask your school for more seats.* | *Error 409.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> 3 things to fix, group
>
> Class name Write a name., button
>
> Class name Write a name. Fixed, button
>
> All fixed

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Satırları sırayla gezer. Basılmayan satırda durmaz. |
| <kbd>Enter ya da Boşluk</kbd> | Satırın alanına götürür. |

- `Form` içinde gönderince odak kutuya taşınır ve adı okunur. Tek başına çizilen listede başlık bir kez duyurulur.
- Native’de ekran okuyucunun imleci başlığa gider. Oradan sağa kaydırınca satırlar okunur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ErrorSummaryExample.tsx" %}
```tsx
import { useRef, useState } from 'react';
import { Button, ErrorSummary, Stack, TextField, type TextFieldProps } from '@tofygo/react';

/** Form bileşeni bunu kendisi yapar. Kendi form altyapın varsa listeyi böyle bağla. */
export default function Example() {
  const [values, setValues] = useState({ name: '', teacher: '' });
  const [asked, setAsked] = useState(false);
  const fields = { name: useRef<{ focus: () => void }>(null), teacher: useRef<{ focus: () => void }>(null) };

  const errors = [
    { name: 'name', label: 'Class name', message: values.name ? '' : 'Write a name.' },
    { name: 'teacher', label: 'Second teacher', message: values.teacher ? '' : 'Write one name.' },
  ].filter(({ message }) => asked && message);
  const field = (name: keyof typeof values): Partial<TextFieldProps> => {
    const error = errors.find((problem) => problem.name === name);
    return {
      ref: fields[name] as never,
      value: values[name],
      onChange: (value: string) => setValues((all) => ({ ...all, [name]: value })),
      ...(error && { status: 'danger', message: error.message }),
    };
  };
  return (
    <Stack align="stretch">
      <ErrorSummary errors={errors} onSelect={(name) => fields[name as keyof typeof fields].current?.focus()} />
      <TextField label="Class name" {...field('name')} />
      <TextField label="Second teacher" {...field('teacher')} />
      <Button onPress={() => setAsked(true)}>Save</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ErrorSummaryExample.tsx" %}
```tsx
import { useRef, useState } from 'react';
import { Button, ErrorSummary, Stack, TextField, type TextFieldProps } from '@tofygo/react-native';

/** Form bileşeni bunu kendisi yapar. Kendi form altyapın varsa listeyi böyle bağla. */
export default function Example() {
  const [values, setValues] = useState({ name: '', teacher: '' });
  const [asked, setAsked] = useState(false);
  const fields = { name: useRef<{ focus: () => void }>(null), teacher: useRef<{ focus: () => void }>(null) };

  const errors = [
    { name: 'name', label: 'Class name', message: values.name ? '' : 'Write a name.' },
    { name: 'teacher', label: 'Second teacher', message: values.teacher ? '' : 'Write one name.' },
  ].filter(({ message }) => asked && message);
  const field = (name: keyof typeof values): Partial<TextFieldProps> => {
    const error = errors.find((problem) => problem.name === name);
    return {
      ref: fields[name] as never,
      value: values[name],
      onChange: (value: string) => setValues((all) => ({ ...all, [name]: value })),
      ...(error && { status: 'danger', message: error.message }),
    };
  };
  return (
    <Stack align="stretch">
      <ErrorSummary errors={errors} onSelect={(name) => fields[name as keyof typeof fields].current?.focus()} />
      <TextField label="Class name" {...field('name')} />
      <TextField label="Second teacher" {...field('teacher')} />
      <Button onPress={() => setAsked(true)}>Save</Button>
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
| `errors` (zorunlu) | `readonly FormProblem[]` |  | Hatalar, formdaki sırayla. `message` alanın altındaki cümleyle aynıdır. `fixed` yazılan satır yerinde kalır ve tik alır. |
| `title` | `string` |  | Başlık. Verilmezse kaç şeyin kaldığını yazar: "2 things to fix". Hepsi düzelince her zaman "All fixed" yazar. |
| `onSelect` | `(name: string) => void` |  | Satıra basılınca alanın adıyla çalışır. `Form` içinde verilmez, odağı form taşır. |

### FormProblem

Düzeltilecek tek şey: alanın `name` değeri ve altında yazan cümle.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `name` (zorunlu) | `string` |  |  |
| `message` (zorunlu) | `string` |  |  |
| `label` | `string` |  | Alanın ekrandaki adı. Listede cümlenin önünde durur: iki boş alan aynı cümleyle karışmaz. |
| `hasField` | `boolean` |  | Sayfada bu adla bir alan var mı? Form kendisi yazar. Alanı olmayan hatanın satırı basılmaz, yalnızca okunur. |
| `fixed` | `boolean` |  | Düzeldi: satırı listede kalır ve tik alır. Listeden çıkarılsaydı yazılan alan parmağın altında yukarı kayardı. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLDivElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>ErrorSummary okur: 7 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `error-summary.bleed` | 8 px | `inner.sm` |
| `error-summary.gap` | 8 px | `space.xs` |
| `error-summary.max-width` | 680 px | `size.content.default` |
| `error-summary.padding` | 16 px | `space.sm` |
| `error-summary.pressed` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `error-summary.radius` | 16 px | `radius.inner` |
| `error-summary.row-padding` | 4 px | `inner.xs` |

</details>

Doğrudan okuduğu anlamsal değerler: `border.correct` `border.danger` `delay.answer` `fill.correct.subtle` `fill.danger.subtle` `line-width.control` `line-width.focus` `motion.fade` `motion.open` `motion.state` `offset.enter` `size.touch` `space.md` `text.on-correct-subtle` `text.on-danger-subtle` `type.card.narrow` `type.helper` `type.label`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Form</strong></td><td>Birlikte gönderilen alanları denetler, hatayı alanına götürür, kaydın sonucunu söyler.</td><td><a href="form.md">form.md</a></td><td></td></tr><tr><td><strong>FieldMessage</strong></td><td>Kendi kurduğunuz alanın altında sonucu ikon ve tek cümleyle söyler.</td><td><a href="field-message.md">field-message.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr><tr><td><strong>Alert</strong></td><td>Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır.</td><td><a href="alert.md">alert.md</a></td><td></td></tr></tbody></table>
