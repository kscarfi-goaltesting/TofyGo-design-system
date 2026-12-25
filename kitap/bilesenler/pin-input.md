---
description: "Kısa bir kodu karakter karakter gösteren tek alan."
icon: pen-to-square
tone: calm
keywords:
  - "PinInput"
  - "doğrulama kodu tek kullanımlık kod"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# PinInput

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=pin-input--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=pin-input--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/pin-input--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Çocuk öğretmeninin verdiği sınıf kodunu yazıyorsa.
- Yetişkin mesajla gelen kodu ya da ebeveyn kodunu giriyorsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Uzun ya da uzunluğu belli olmayan bir şey yazılacaksa: [TextField](text-field.md)
- Yetişkin şifre girecekse: [PasswordField](password-field.md)
- Çocuk bir sorunun cevabını sayıyla verecekse: [NumberPad](number-pad.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pin-input/where-is-it-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pin-input/where-is-it-yap.png" alt="Yap: Kodun nerede olduğu yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Kodun nerede olduğu yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pin-input/where-is-it-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pin-input/where-is-it-yapma.png" alt="Yapma: Yalnızca &quot;Code&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yalnızca "Code" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk kodu ezbere bilmez. Kimden isteyeceğini bilirse beklemeden sorar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pin-input/no-button-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pin-input/no-button-yap.png" alt="Yap: Son karakterden sonra kendiliğinden devam ediyor."></picture></figure>

{% hint style="success" %}
**Yap.** Son karakterden sonra kendiliğinden devam ediyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pin-input/no-button-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pin-input/no-button-yapma.png" alt="Yapma: Kod dolunca ayrıca bir butona basılıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Kod dolunca ayrıca bir butona basılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kod dolduğunda yapılacak başka iş yoktur. `onComplete` fazladan bir dokunuşu kaldırır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pin-input/keep-the-code-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pin-input/keep-the-code-yap.png" alt="Yap: Yanlış kod yerinde duruyor ve ne yapılacağı yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Yanlış kod yerinde duruyor ve ne yapılacağı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pin-input/keep-the-code-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pin-input/keep-the-code-yapma.png" alt="Yapma: Yanlış kod silinip alan boşalıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yanlış kod silinip alan boşalıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk çoğu zaman tek karakteri yanlış yazar. Kod durursa yalnızca onu düzeltir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pin-input/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pin-input/parcalar.png" alt="PinInput bileşeninin numaralı parçaları: 1 Etiket, 2 Açıklama, 3 Kutular"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Hangi kod olduğunu söyler.
2. **Açıklama.** Kodun nerede bulunduğunu yazar.
3. **Kutular.** Yalnızca görünüş. Arkada tek bir gerçek alan var.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Genişlik | Köşe | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **lg** | 56 px | 48 px | 16 px | 28 px kalın | Her ekranda |
| **xl** | 64 px | 56 px | 16 px | 28 px kalın |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Yapıştırma** | "12-34 56" yapıştırılınca altı rakam yerine oturur. |
| **Harfler** | `kind="letters"` harfleri büyütür. Türkçe ı ve İ de I sayılır. |
| **İmleç** | Hangi kutuya dokunulursa dokunulsun yazı sona eklenir. Silme de sondan başlar. |
| **Dar ekran** | Kutular birlikte daralır, alt satıra inmez. |
| **Mesajla gelen kod** | Telefon onu yalnızca yetişkin ekranında önerir. |
| **Uzun metin** | Yoktur: uzunluğu `length` belirler, fazlası yazılmaz. Etiket ve mesaj alt satıra iner. |
| **Boş hâl** | Bütün kutular boş çizilir, sıradaki kutu odağı gösterir. |
| **Hata hâli** | Çocuk ekranında `status="not-yet"`, yetişkin ekranında `status="danger"` ile kutuların kenarı ve `message` gelir. Kod silinmez, kişi düzeltir. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Karakter yazılınca** | Kutusuna küçükten büyüğe gelip oturur. | `motion.check` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="pin-input.css" %}
```css
/* Karakter yazılınca */
.pin-input__mark {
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

// Karakter yazılınca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check], [fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Açıklama kodun kimde ya da nerede olduğunu söyler.
- Sonuç cümlesi suçlamaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Not yet. Look once more.* | *Wrong code* |
| Yetişkin | *We sent a code to your phone.* | *Enter OTP* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Class code, edit text. Your teacher has it. 4 digits
>
> Parent code, secure edit text. 4 digits

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Alana bir kez gelir. Kutular ayrı durak değildir. |
| <kbd>Silme</kbd> | Son karakteri siler. |

- Tek alan olduğu için okuyucu yazılanı bir kez söyler, her kutuda durmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="PinInputExample.tsx" %}
```tsx
import { useState } from 'react';
import { PinInput } from '@tofygo/react';

export default function Example({ openClass }: { openClass?: (code: string) => Promise<boolean> }) {
  const [status, setStatus] = useState<'default' | 'correct' | 'not-yet'>('default');
  const check = async (code: string) => setStatus((await openClass?.(code)) ? 'correct' : 'not-yet');
  return (
    <PinInput
      label="Class code"
      description="Your teacher has it."
      kind="letters"
      length={6}
      status={status}
      message={status === 'correct' ? 'You are in!' : status === 'not-yet' ? 'Not yet. Look once more.' : undefined}
      onChange={() => setStatus('default')}
      onComplete={(code) => void check(code)}
    />
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="PinInputExample.tsx" %}
```tsx
import { useState } from 'react';
import { PinInput } from '@tofygo/react-native';

export default function Example({ openClass }: { openClass?: (code: string) => Promise<boolean> }) {
  const [status, setStatus] = useState<'default' | 'correct' | 'not-yet'>('default');
  const check = async (code: string) => setStatus((await openClass?.(code)) ? 'correct' : 'not-yet');
  return (
    <PinInput
      label="Class code"
      description="Your teacher has it."
      kind="letters"
      length={6}
      status={status}
      message={status === 'correct' ? 'You are in!' : status === 'not-yet' ? 'Not yet. Look once more.' : undefined}
      onChange={() => setStatus('default')}
      onComplete={(code) => void check(code)}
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
| `length` | `4 \| 5 \| 6` | `4` | Kaç karakter. Verilmezse 4. |
| `value` | `string` |  | Yazılan kod. Verilirse siz yönetirsiniz. |
| `defaultValue` | `string` |  | İlk değer. Sonrasını bileşen kendisi yönetir. |
| `onChange` | `(value: string) => void` |  | Her hanede yeni kodla çalışır. |
| `onComplete` | `(value: string) => void` |  | Son karakter yazılınca bir kez. |
| `kind` | `'digits' \| 'letters'` | `'digits'` | `letters` sınıf kodlarında harf ve rakam kabul eder. |
| `secret` | `boolean` |  | Karakterleri gizler. |
| `size` | `'lg' \| 'xl'` | `'lg'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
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

<summary>PinInput okur: 20 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `field.border` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `field.border-hover` | açık `#7345c4`, koyu `#b596e9` | `border.control-hover` |
| `field.correct-border` | açık `#2f6b3b`, koyu `#57b269` | `border.correct` |
| `field.danger-border` | açık `#c62838`, koyu `#ff8e93` | `border.danger` |
| `field.disabled-border` | açık `#d7cbf7`, koyu `#5b4386` | `border.disabled` |
| `field.disabled-fill` | açık `#efe8fb`, koyu `#3a2462` | `fill.disabled` |
| `field.disabled-text` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `field.fill` | açık `#ffffff`, koyu `#3a2462` | `surface.raised` |
| `field.not-yet-border` | açık `#765e04`, koyu `#ffd966` | `border.not-yet` |
| `field.read-only-fill` | açık `#efe8fb`, koyu `#241640` | `surface.sunken` |
| `field.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `pin-input.dot` | 12 px | `ref.size.12` |
| `pin-input.gap` | 8 px | `space.xs` |
| `pin-input.height.lg` | 56 px | `size.control.lg` |
| `pin-input.height.xl` | 64 px | `size.control.xl` |
| `pin-input.radius.lg` | 16 px | `radius.field.lg` |
| `pin-input.radius.xl` | 16 px | `radius.field.xl` |
| `pin-input.type` | Atkinson Hyperlegible Next 700, 28/1.2 | `type.number` |
| `pin-input.width.lg` | 48 px | `size.touch` |
| `pin-input.width.xl` | 56 px | `size.control.lg` |

</details>

Doğrudan okuduğu anlamsal değerler: `border.focus` `line-width.control` `line-width.focus` `motion.check` `motion.fade` `offset.focus` `radius.full`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr><tr><td><strong>PasswordField</strong></td><td>Şifreyi gizli yazdırır, istenince gösterir.</td><td><a href="password-field.md">password-field.md</a></td><td></td></tr><tr><td><strong>NumberPad</strong></td><td>Sayıyı büyük tuşlarla yazdırır, telefonun klavyesini açmaz.</td><td><a href="number-pad.md">number-pad.md</a></td><td></td></tr><tr><td><strong>ParentGate</strong></td><td>Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere.</td><td><a href="parent-gate.md">parent-gate.md</a></td><td></td></tr></tbody></table>
