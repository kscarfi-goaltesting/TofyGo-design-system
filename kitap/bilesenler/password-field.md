---
description: "Şifreyi gizli yazdırır, istenince gösterir."
icon: pen-to-square
tone: calm
keywords:
  - "PasswordField"
  - "şifre parola"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# PasswordField

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=password-field--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=password-field--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/password-field--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Ebeveyn ya da öğretmen hesabına girerken.
- Yeni bir şifre belirlenirken: `purpose="new"` ve `rules` ile.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Çocuk giriş yapacaksa: çocuk şifre yazmaz, kod girer: [PinInput](pin-input.md)
- Kısa bir sayı kodu isteniyorsa: [PinInput](pin-input.md)
- Yazılan gizli değilse: [TextField](text-field.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/password-field/rules-first-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/password-field/rules-first-yap.png" alt="Yap: Kurallar yazmadan önce görünüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Kurallar yazmadan önce görünüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/password-field/rules-first-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/password-field/rules-first-yapma.png" alt="Yapma: Kural ancak gönderince söyleniyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Kural ancak gönderince söyleniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi şifresini üç kez yeniden yazmaz. Kuralı görerek bir kez yazar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/password-field/one-field-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/password-field/one-field-yap.png" alt="Yap: Tek alan ve göster butonu var."></picture></figure>

{% hint style="success" %}
**Yap.** Tek alan ve göster butonu var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/password-field/one-field-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/password-field/one-field-yapma.png" alt="Yapma: Aynı şifre iki kez yazdırılıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Aynı şifre iki kez yazdırılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Göster butonu yazım hatasını yakalar. İkinci alan yalnızca işi iki katına çıkarır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/password-field/few-rules-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/password-field/few-rules-yap.png" alt="Yap: İki kural var: uzunluk ve sayı."></picture></figure>

{% hint style="success" %}
**Yap.** İki kural var: uzunluk ve sayı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/password-field/few-rules-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/password-field/few-rules-yapma.png" alt="Yapma: Altı kural var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Altı kural var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çok kural kısa ve zor hatırlanan şifre doğurur. Uzunluk tek başına daha güvenlidir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/password-field/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/password-field/parcalar.png" alt="PasswordField bileşeninin numaralı parçaları: 1 Etiket, 2 Göster, 3 Kurallar"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Hangi şifre olduğunu söyler.
2. **Göster.** Yazılanı açar ve kapatır. Odak yerinde kalır.
3. **Kurallar.** Baştan görünür, yazdıkça işaretlenir.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **sm** | 40 px | 14 px | 12 px | 16 px |  |
| **md** | 48 px | 16 px | 16 px | 18 px | Yetişkin |
| **lg** | 56 px | 16 px | 16 px | 18 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Yapıştırma** | Engellenmez. Şifre yöneticisi doldurur ve yenisini önerir. |
| **Göster** | Alan açılınca yazı düz yazıya döner. Ekran okuyucu bunu bir cümleyle söyler. |
| **Kurallar** | Doğruluğunu uygulama hesaplar ve `met` ile verir. Bileşen şifreyi hiçbir yere göndermez. |
| **Uyarı zamanı** | `onBlur` alandan çıkınca çalışır. Uyarıyı orada göster; yazarken çıkan uyarı kişiyi böler. |
| **Dar kap** | Kabının genişliğini doldurur. Göster butonu sonda kalır, kurallar alt alta iner. |
| **Uzun metin** | Şifre tek satırda kalır, yazdıkça kayar. Göster butonu hep görünür. |
| **Boş hâl** | Kurallar yazmadan önce de görünür, hiçbiri işaretli değildir. |
| **Hata hâli** | `status="danger"` ile kırmızı kenar, ikon ve `message` birlikte gelir. Yazılan silinmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Kural sağlanınca** | Boş yuvarlak solar, yeşil onay oturur. | `motion.fade` `motion.check` |

{% tabs %}

{% tab title="React" %}

{% code title="password-field.css" %}
```css
/* Kural sağlanınca */
.password-field__mark {
  animation:
    tg-settle var(--tg-motion-check) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, settleFrom, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Kural sağlanınca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check], [fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Kural ne yapılacağını söyler: "One number".
- Hata cümlesi suçlamaz ve bir sonraki adımı yazar.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *This is not your password. Try again.* | *Invalid credentials* |
| Yetişkin | *At least 10 letters* | *Password too weak* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Password, secure edit text
>
> Show password, button
>
> The password is visible.
>
> At least 10 letters, done

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Alana, sonra göster butonuna gelir. |
| <kbd>Enter</kbd> | Alandayken gönderir, butondayken gösterir ya da gizler. |

- Kuralın durumu renkle değil, boş yuvarlak ve onayla ayrılır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="PasswordFieldExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, PasswordField, Stack } from '@tofygo/react';

export default function Example({ onSave }: { onSave?: (password: string) => void }) {
  const [text, setText] = useState('');
  const rules = [
    { id: 'length', label: 'At least 10 letters', met: text.length >= 10 },
    { id: 'number', label: 'One number', met: /\d/.test(text) },
  ];
  const ready = rules.every((rule) => rule.met);
  const save = () => ready && onSave?.(text);
  return (
    <Stack gap="md" align="stretch">
      <PasswordField label="New password" purpose="new" value={text} onChange={setText} rules={rules} onSubmit={save} />
      <Button disabled={!ready} onPress={save}>
        Save password
      </Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="PasswordFieldExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, PasswordField, Stack } from '@tofygo/react-native';

export default function Example({ onSave }: { onSave?: (password: string) => void }) {
  const [text, setText] = useState('');
  const rules = [
    { id: 'length', label: 'At least 10 letters', met: text.length >= 10 },
    { id: 'number', label: 'One number', met: /\d/.test(text) },
  ];
  const ready = rules.every((rule) => rule.met);
  const save = () => ready && onSave?.(text);
  return (
    <Stack gap="md" align="stretch">
      <PasswordField label="New password" purpose="new" value={text} onChange={setText} rules={rules} onSubmit={save} />
      <Button disabled={!ready} onPress={save}>
        Save password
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
| `value` | `string` |  | Şimdiki değer. Verilirse siz yönetirsiniz. |
| `defaultValue` | `string` | `''` | İlk değer. Sonrasını bileşen kendisi yönetir. |
| `onChange` | `(value: string) => void` |  | Her harfte yeni yazıyla çalışır. |
| `onBlur` | `(value: string) => void` |  | Alandan çıkınca, yazılanla çalışır. Uyarı yazarken değil burada gösterilir. |
| `onSubmit` | `(value: string) => void` |  | Enter’a basılınca çalışır. |
| `purpose` | `'current' \| 'new'` | `'current'` | Girişte `current`, yeni şifrede `new`: şifre yöneticisi doğru öneriyi yapar. |
| `rules` | `readonly { id: string; label: string; met: boolean }[]` |  | Yeni şifrenin kuralları. Yazdıkça işaretlenir. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `name` | `string` |  | Formdaki adı. `Form` hatayı bu ada göre alana götürür; web'de gönderilen değerin de adıdır. |
| `hideLabel` | `boolean` |  | Etiketi görünmez yapar, ekran okuyucuya bırakır. Yalnızca anlamı çevresinden belli olan alanda. |
| `description` | `string` |  | Etiketin altındaki kısa açıklama. Yazmaya başlamadan önce okunur. |
| `message` | `string` |  | Alanın altındaki cümle. `status` ile birlikte sonucu ve ne yapılacağını söyler. |
| `status` | `'default' \| 'correct' \| 'not-yet' \| 'danger'` | `'default'` | Alanın sonucu. Kenar rengiyle birlikte ikon da değişir. Hata yetişkinde `danger`, çocukta `not-yet` olur. |
| `optional` | `boolean` |  | Boş bırakılabiliyorsa etiketin yanına "optional" yazar. Zorunlu alan yıldızla işaretlenmez. |
| `disabled` | `boolean` |  | Şu an kullanılamıyor. Yazısı okunur kalır. |
| `readOnly` | `boolean` |  | Değer okunur ve kopyalanır, değiştirilmez. |
| `shape` | `'rounded' \| 'pill'` | `markanın seçtiği biçim` | Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir. |
| `name` | `string` |  | Form gönderilince değerin adı. Form sıfırlanınca alan ilk değerine döner. Yalnızca React. |
| `form` | `string` |  | Bağlı olduğu formun kimliği, form dışındaysa. Yalnızca React. |
| `required` | `boolean` |  | Tarayıcının zorunlu alan denetimi. Yalnızca React. |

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

<summary>PasswordField okur: 4 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `field.gap` | 8 px | `space.xs` |
| `password-field.ring` | 20 px | `ref.size.20` |
| `password-field.ring-border` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `password-field.rule-gap` | 4 px | `inner.xs` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.fade` `radius.full` `text.default` `text.soft` `type.helper`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr><tr><td><strong>PinInput</strong></td><td>Kısa bir kodu karakter karakter gösteren tek alan.</td><td><a href="pin-input.md">pin-input.md</a></td><td></td></tr><tr><td><strong>Fieldset</strong></td><td>İlgili alanları tek başlık altında toplar ve hepsini birlikte kapatabilir.</td><td><a href="fieldset.md">fieldset.md</a></td><td></td></tr></tbody></table>
