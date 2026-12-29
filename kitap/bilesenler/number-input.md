---
description: "Bir sayıyı yazarak ya da iki butonla değiştirten alan."
icon: pen-to-square
tone: calm
keywords:
  - "NumberInput"
  - "sayı alanı adet artır azalt"
  - "number stepper quantity increment plus minus"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# NumberInput

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin | [Storybook'ta 4 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/number-input--belge) |

## Ne zaman kullanılır

- Yetişkin küçük bir sayıyı ayarlıyorsa: günlük süre, sınıf mevcudu.
- Tam değer önemliyse ve birkaç basışla ulaşılıyorsa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=number-input--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=number-input--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Yaklaşık bir değer yetiyorsa: [Slider](slider.md)
- Telefon ya da okul numarasıysa: o bir sayı değil, yazıdır: [TextField](text-field.md)
- Birkaç hazır değer yetiyorsa: [SegmentedControl](segmented-control.md)
- Çocuk sayı yazacaksa: [NumberPad](number-pad.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-input/right-step-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-input/right-step-yap.png" alt="Doğru: Adım işin ölçüsünde: 5 dakika."></picture></figure>

{% hint style="success" %}
**Doğru.** Adım işin ölçüsünde: 5 dakika.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-input/right-step-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-input/right-step-yapma.png" alt="Yanlış: Adım 1 dakika, 20 basış gerekiyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Adım 1 dakika, 20 basış gerekiyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Her basış bir dokunuştur. Doğru adım işi dört dokunuşta bitirir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-input/unit-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-input/unit-yap.png" alt="Doğru: Birim sayının yanında."></picture></figure>

{% hint style="success" %}
**Doğru.** Birim sayının yanında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-input/unit-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-input/unit-yapma.png" alt="Yanlış: Birim yazmıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Birim yazmıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** "Daily time 20" dakika mı, kelime mi? Kişi tahmin etmek zorunda kalır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-input/not-for-codes-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-input/not-for-codes-yap.png" alt="Doğru: Okul numarası düz yazı alanında."></picture></figure>

{% hint style="success" %}
**Doğru.** Okul numarası düz yazı alanında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-input/not-for-codes-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-input/not-for-codes-yapma.png" alt="Yanlış: Okul numarasının yanında artır butonu var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Okul numarasının yanında artır butonu var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Bir kodu bir artırmanın anlamı yoktur. Baştaki sıfır da kaybolur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/number-input/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/number-input/parcalar.png" alt="NumberInput bileşeninin numaralı parçaları: 1 Etiket, 2 Azalt, 3 Sayı, 4 Birim, 5 Artır"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Sayının ne olduğunu söyler.
2. **Azalt.** Bir adım geri. Alt sınırda kapanır.
3. **Sayı.** Elle de yazılır.
4. **Birim.** İsteğe bağlı. Sayıyla birlikte ortada durur.
5. **Artır.** Bir adım ileri. Üst sınırda kapanır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **xs** | 32 px | 12 px | 8 px | 16 px |  |
| **sm** | 40 px | 14 px | 12 px | 16 px |  |
| **md** | 48 px | 16 px | 16 px | 18 px | Yetişkin |
| **lg** | 56 px | 16 px | 16 px | 18 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Yazarken** | Alan karışmaz. Çıkınca ya da Enter ile değer okunur. |
| **Hata hâli** | Sınırın dışındaki sayı en yakın sınıra çekilir ve altına “Between 5 and 60” yazar. Başka bir nedeni `message` söyler. |
| **Boş hâl** | Alan silinince `onChange(null)` gelir. Boş ile sıfır ayrı şeylerdir. |
| **Dil** | Türkçede ondalık virgülle, İngilizcede noktayla yazılır. Öbürü de okunur. |
| **Form** | Form sayıyı her dilde aynı yazar: 2.5. Kişi alanda kendi dilinin yazımını görür. |
| **Genişlik** | En çok 240 px. İki buton birbirine yakın kalır. |
| **Dar kap** | Alan daralır, iki buton boyunu korur. Etiket alt satıra iner. |
| **Uzun metin** | Sayı kısadır. `unit` yazısını kısa tutun: “min”, “kg”. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Butona basınca** | Buton 2 px iner, tonu koyulaşır. | `motion.press-in` `motion.press-out` |

{% tabs %}

{% tab title="React" %}

{% code title="number-input.css" %}
```css
/* Butona basınca */
.number-input {
  transition: transform var(--tg-motion-press-out);
}

.number-input:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.number-input:active .number-input__tone {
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

// Butona basınca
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

- Birim kısadır ve küçük harfle yazılır: "minutes".
- Sınır önemliyse açıklamada baştan yazılır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Daily time* | *Enter value* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Daily time, 20 minutes, spin button
>
> Increase: Daily time, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Yukarı ve aşağı ok</kbd> | Bir adım artırır ya da azaltır. |
| <kbd>Enter</kbd> | Yazılan sayıyı kabul eder. |
| <kbd>Tab</kbd> | Alana gelir, sonra çıkar. Butonlara uğramaz: aynı işi ok tuşları yapar. |

- Butona basınca yeni değer okunur.
- Native’de ok tuşu yoktur: azalt ve artır butonları okuyucunun sırasında durur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="NumberInputExample.tsx" %}
```tsx
import { useState } from 'react';
import { NumberInput } from '@tofygo/react';

export default function Example() {
  const [minutes, setMinutes] = useState<number | null>(20);
  return <NumberInput label="Daily time" description="On school days." value={minutes} onChange={setMinutes} min={5} max={60} step={5} unit="minutes" />;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="NumberInputExample.tsx" %}
```tsx
import { useState } from 'react';
import { NumberInput } from '@tofygo/react-native';

export default function Example() {
  const [minutes, setMinutes] = useState<number | null>(20);
  return <NumberInput label="Daily time" description="On school days." value={minutes} onChange={setMinutes} min={5} max={60} step={5} unit="minutes" />;
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Alanın adı. Hep görünür; kaybolan yer tutucu etiketin yerine geçmez. |
| `value` | `number \| null` |  | Şimdiki sayı. Boş alan `null`. |
| `defaultValue` | `number \| null` |  | İlk sayı. |
| `onChange` | `(value: number \| null) => void` |  | Boşaltılınca `null` gelir. |
| `min` | `number` |  | Kabul edilen en küçük değer. |
| `max` | `number` |  | Kabul edilen en büyük değer. |
| `step` | `number` |  | Butona her basışta değişen miktar. |
| `unit` | `string` |  | Sayının birimi: "minutes". |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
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

<summary>NumberInput okur: 2 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `number-input.gap` | 4 px | `inner.xs` |
| `number-input.max-width` | 240 px | `ref.size.240` |

</details>

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Slider</strong></td><td>Bir aralıktan yaklaşık bir değeri kaydırarak seçtiren şerit.</td><td><a href="slider.md">slider.md</a></td><td></td></tr><tr><td><strong>NumberPad</strong></td><td>Sayıyı büyük tuşlarla yazdırır, telefonun klavyesini açmaz.</td><td><a href="number-pad.md">number-pad.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr></tbody></table>
