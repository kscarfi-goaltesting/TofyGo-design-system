---
description: "Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur."
icon: pen-to-square
tone: calm
keywords:
  - "TextField"
  - "yazı alanı metin kutusu giriş alanı"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# TextField

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=text-field--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=text-field--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 9 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/text-field--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bir satırı geçmeyen yazı için: sınıf adı, e-posta, kelime.
- Yazılacak şey önceden bilinmiyorsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Birkaç cümle yazılacaksa: [Textarea](textarea.md)
- Az sayıda hazır seçenek varsa: [RadioGroup](radio-group.md)
- Sayı seçilecekse: [NumberInput](number-input.md)
- Liste süzülecekse: [SearchField](search-field.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text-field/label-stays-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text-field/label-stays-yap.png" alt="Yap: Etiket kutunun üstünde."></picture></figure>

{% hint style="success" %}
**Yap.** Etiket kutunun üstünde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text-field/label-stays-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text-field/label-stays-yapma.png" alt="Yapma: Etiket yok, yalnızca örnek yazı var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Etiket yok, yalnızca örnek yazı var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Örnek yazı ilk harfte silinir. Yazan kişi ne istendiğini unutunca dönüp bakamaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text-field/say-the-fix-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text-field/say-the-fix-yap.png" alt="Yap: Mesaj ne yapılacağını söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Mesaj ne yapılacağını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text-field/say-the-fix-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text-field/say-the-fix-yapma.png" alt="Yapma: Mesaj yalnızca &quot;geçersiz&quot; diyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Mesaj yalnızca "geçersiz" diyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Suçlayan kelime yardım etmez. Kısa bir örnek hatayı hemen düzelttirir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text-field/width-fits-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text-field/width-fits-yap.png" alt="Yap: Birim kutunun içinde yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Birim kutunun içinde yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text-field/width-fits-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text-field/width-fits-yapma.png" alt="Yapma: Birim etikette unutulmuş, sayı çıplak."></picture></figure>

{% hint style="danger" %}
**Yapma.** Birim etikette unutulmuş, sayı çıplak.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yazan kişi 12’nin dakika mı kelime mi olduğunu o an görmeli.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text-field/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text-field/parcalar.png" alt="TextField bileşeninin numaralı parçaları: 1 Etiket, 2 Kutu, 3 Yazı, 4 Mesaj"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Hep görünür. Ne yazılacağını söyler.
2. **Kutu.** Boyu, aynı boydaki butonla aynıdır.
3. **Yazı.** En az 16 px. Küçük olsa iPhone sayfayı büyütürdü.
4. **Mesaj.** İkonu ve cümlesi vardır, yalnızca renkle anlatmaz.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **xs** | 32 px | 12 px | 8 px | 16 px |  |
| **sm** | 40 px | 14 px | 12 px | 16 px |  |
| **md** | 48 px | 16 px | 16 px | 18 px | Her ekranda |
| **lg** | 56 px | 16 px | 16 px | 18 px |  |
| **xl** | 64 px | 16 px | 20 px | 20 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Kabının genişliğini doldurur. Uzun etiket ikinci satıra iner. |
| **Uzun yazı** | Kutu uzamaz, yazı içinde kayar. Uzun metin için Textarea vardır. |
| **Sınır** | `maxLength` verilince kalan harf sayısı altta yazar. Alan dolunca ekran okuyucu bunu bir kez söyler. |
| **Hata hâli** | `status="danger"` ile kırmızı kenar, ikon ve `message` birlikte gelir. Çocuk ekranında aynı işi sarı `not-yet` görür. Kutu kıpırdamaz, yazı silinmez. |
| **Kapalı ve salt okunur** | Salt okunur yazı seçilip kopyalanır. Kapalı alan seçilmez. |
| **Form sıfırlanınca** | Web’de alan ilk yazısına döner. Bunu `name` alan bütün alanlar yapar. Dışarıdan yönetilen alan ilk değerini `onChange` ile ister. |
| **Uyarı zamanı** | `onBlur` alandan çıkınca çalışır. Uyarıyı orada göster; yazarken çıkan uyarı kişiyi böler. |
| **Boş hâl** | `placeholder` yalnızca örnek gösterir, etiketin yerini tutmaz. Yazınca kaybolur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Sonuç gelince** | Cümle kutunun altından iner ve belirir, ikonu bir kez oturur. Kenarın rengi geçişle değişir. | `motion.place` `motion.fade` `motion.state` |
| **Düzelince** | Cümle geldiği yere döner ve solar. | `motion.close` |
| **Alana girince** | Odak halkası anında gelir; geçiş beklemez. |  |

{% tabs %}

{% tab title="React" %}

{% code title="text-field.css" %}
```css
/* Sonuç gelince */
.text-field__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.text-field[data-selected] .text-field__fill {
  opacity: 1;
}

.text-field__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Düzelince */
.text-field[data-closing] {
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

- Etiket bir addır: "Class name".
- Örnek, gerçek bir örnektir ve açıkça örnek olduğu anlaşılır.
- Mesaj önce ne yapılacağını söyler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Write the word you hear.* | *Invalid input* |
| Yetişkin | *E-posta adresinde @ olmalı.* | *Hata: geçersiz biçim* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Class name, text field
>
> Class name, text field, Write a name first.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Alana gelir. |
| <kbd>Enter</kbd> | `onSubmit` verilmişse yazıyı gönderir. |

- Mesaj ve yardım yazısı alanla birlikte okunur.
- Çocuktan ad, okul, adres ve telefon istenmez. Bu alanlar yalnızca yetişkin ekranındadır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="TextFieldExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Stack, TextField } from '@tofygo/react';

export default function Example() {
  const [name, setName] = useState('');
  const [asked, setAsked] = useState(false);
  const missing = asked && name.trim() === '';

  return (
    <Stack gap="sm">
      <TextField
        label="Class name"
        description="Your students see this name."
        value={name}
        onChange={setName}
        onSubmit={() => setAsked(true)}
        status={missing ? 'danger' : undefined}
        message={missing ? 'Write a name first, like Class 4B.' : undefined}
      />
      <Button onPress={() => setAsked(true)}>Save</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="TextFieldExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Stack, TextField } from '@tofygo/react-native';

export default function Example() {
  const [name, setName] = useState('');
  const [asked, setAsked] = useState(false);
  const missing = asked && name.trim() === '';

  return (
    <Stack gap="sm">
      <TextField
        label="Class name"
        description="Your students see this name."
        value={name}
        onChange={setName}
        onSubmit={() => setAsked(true)}
        status={missing ? 'danger' : undefined}
        message={missing ? 'Write a name first, like Class 4B.' : undefined}
      />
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
| `label` (zorunlu) | `string` |  | Alanın adı. Hep görünür; kaybolan yer tutucu etiketin yerine geçmez. |
| `value` | `string` |  | Yazılan. Verilirse siz yönetirsiniz. |
| `defaultValue` | `string` | `''` | İlk yazı. |
| `onChange` | `(value: string) => void` |  | Her harfte yeni yazıyla çalışır. |
| `onBlur` | `(value: string) => void` |  | Alandan çıkınca, yazılanla çalışır. Uyarı yazarken değil burada gösterilir. |
| `onSubmit` | `(value: string) => void` |  | Klavyede Enter'a ya da "Bitti"ye basılınca. |
| `placeholder` | `string` |  | Örnek değer. Etiketin ya da kuralın yerine geçmez. |
| `kind` | `'text' \| 'email' \| 'phone' \| 'url'` | `'text'` | Doğru klavyeyi açar. |
| `autoComplete` | `string` |  | Kayıtlı bilgiyle doldurma: "email", "given-name". Çocuk ekranında verilmez. |
| `maxLength` | `number` |  | En çok harf sayısı. |
| `icon` | `IconData` |  | Alanın başındaki ikon. |
| `suffix` | `string` |  | Değerin birimi: "words". |
| `lang` | `'en' \| 'tr'` |  | Yazılacak dil. Yazım denetimi ve ekran okuyucu bunu kullanır. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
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

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Textarea</strong></td><td>Birkaç cümlelik yazı alır ve yazı geldikçe uzar.</td><td><a href="textarea.md">textarea.md</a></td><td></td></tr><tr><td><strong>PasswordField</strong></td><td>Şifreyi gizli yazdırır, istenince gösterir.</td><td><a href="password-field.md">password-field.md</a></td><td></td></tr><tr><td><strong>SearchField</strong></td><td>Bir listede ad ya da kelime aratır; yazdıkça sonuç gelir.</td><td><a href="search-field.md">search-field.md</a></td><td></td></tr><tr><td><strong>Fieldset</strong></td><td>İlgili alanları tek başlık altında toplar ve hepsini birlikte kapatabilir.</td><td><a href="fieldset.md">fieldset.md</a></td><td></td></tr></tbody></table>
