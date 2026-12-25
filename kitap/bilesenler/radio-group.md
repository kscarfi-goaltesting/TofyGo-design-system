---
description: "Birkaç seçenekten yalnızca birini seçtirir."
icon: pen-to-square
tone: calm
keywords:
  - "RadioGroup"
  - "radyo düğmesi tek seçim seçenekler"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# RadioGroup

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=radio-group--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=radio-group--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/radio-group--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- İki ile beş arasında seçenek varsa ve hepsi yan yana görülmeliyse.
- Seçeneklerin açıklaması varsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Birden çok cevap verilebiliyorsa: [CheckboxGroup](checkbox-group.md)
- Bir sorunun şıklarıysa: [AnswerGroup](answer-group.md)
- İki ile dört kısa seçenek aynı ekranda görünüm değiştiriyorsa: [SegmentedControl](segmented-control.md)
- Beşten çok seçenek varsa: [Select](select.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/radio-group/start-with-one-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/radio-group/start-with-one-yap.png" alt="Yap: En çok seçilen hazır geliyor."></picture></figure>

{% hint style="success" %}
**Yap.** En çok seçilen hazır geliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/radio-group/start-with-one-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/radio-group/start-with-one-yapma.png" alt="Yapma: Her seçenek boş, kişi her seferinde seçiyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her seçenek boş, kişi her seferinde seçiyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Hazır gelen seçenek çoğu kişiye bir dokunuş kazandırır. Karar gerçekten kişininse boş bırakılır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/radio-group/all-answers-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/radio-group/all-answers-yap.png" alt="Yap: Her cevaba yer var."></picture></figure>

{% hint style="success" %}
**Yap.** Her cevaba yer var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/radio-group/all-answers-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/radio-group/all-answers-yapma.png" alt="Yapma: Bazı çocuklara uyan seçenek yok."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bazı çocuklara uyan seçenek yok.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Radyo bir kez seçilince boşaltılamaz. Uyan seçenek yoksa çocuk yanlış birini seçer.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/radio-group/tell-apart-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/radio-group/tell-apart-yap.png" alt="Yap: Seçenekler farkını söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Seçenekler farkını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/radio-group/tell-apart-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/radio-group/tell-apart-yapma.png" alt="Yapma: Seçenekler sayı ve harf."></picture></figure>

{% hint style="danger" %}
**Yapma.** Seçenekler sayı ve harf.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** "Level A2" bir çocuğa bir şey anlatmaz. Kısa kelime ve açıklama anlatır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/radio-group/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/radio-group/parcalar.png" alt="RadioGroup bileşeninin numaralı parçaları: 1 Soru, 2 Yuvarlak, 3 Seçenek, 4 Açıklama"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Soru.** Grubun adıdır.
2. **Yuvarlak.** Seçilince dolar ve içine nokta gelir.
3. **Seçenek.** Satırın tamamı basılır.
4. **Açıklama.** İsteğe bağlı. İki seçeneğin farkını söyler.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Kutu | Yazı | Varsayılan |
| --- | --- | --- | --- | --- |
| **sm** | 48 px | 24 px | 16 px |  |
| **md** | 48 px | 28 px | 18 px | Her ekranda |
| **lg** | 56 px | 32 px | 18 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dokunma** | Satırın tamamı basılır ve en az 48 px yüksektir. |
| **Boş hâl** | `value={null}` hiçbirini seçmez. Seçildikten sonra kişi boşaltamaz. |
| **Salt okunur** | Seçim görünür ve okunur, dokunuş değiştirmez. |
| **Dar kap** | Yatay dizi sığarsa tek satırdır, sığmazsa hepsi alt alta iner. Bir satırda iki, altında bir seçenek kalmaz. |
| **Uzun metin** | Alt satıra iner. Yuvarlak ilk satırın hizasında kalır. |
| **Hata hâli** | `message` grubun altına gelir. `not-yet` ve `danger` seçimin tamamını çerçeveler, `correct` yalnızca seçileni yeşile boyar. Seçim silinmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Seçilince** | Yuvarlak dolar, nokta küçükten büyüğe gelip oturur. | `motion.state` `motion.check` |
| **Basınca** | Satır 2 px iner. | `motion.press-in` `motion.press-out` |
| **Sonuç gelince** | Cümle seçeneklerin altından iner ve belirir. Düzelince geldiği yere döner. | `motion.place` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="radio-group.css" %}
```css
/* Seçilince */
.radio-group__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.radio-group[data-selected] .radio-group__fill {
  opacity: 1;
}

.radio-group__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
}

/* Basınca */
.radio-group {
  transition: transform var(--tg-motion-press-out);
}

.radio-group:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

/* Sonuç gelince */
.radio-group__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, settleFrom, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Seçilince
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check])} />

// Basınca
<Animated.View
  style={[
    { transform: [{ translateY: pressed ? t.offset.press : 0 }] },
    transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
  ]}
/>

// Sonuç gelince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Soru cümlesiyle sorulur, seçenekler onun cevabıdır.
- Seçenekler aynı uzunlukta tutulur.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *How hard?* | *Difficulty level* |
| Yetişkin | *When should we send the report?* | *Report frequency* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> How hard?, radio group. Easy, radio button, checked, 1 of 3

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Gruba gelir ve seçili olanda durur. İkinci Tab gruptan çıkar. |
| <kbd>Ok tuşları</kbd> | Sıradaki seçeneğe geçer ve onu seçer. |
| <kbd>Boşluk</kbd> | Üzerinde durulan seçeneği seçer. |

- Seçili olan renkle değil, içindeki noktayla ayrılır.
- Native’de ok tuşu yoktur: okuyucu seçenekleri sırayla gezer, çift dokununca seçer.
- iOS grubun adını söylemez. Orada soru ayrı bir yazı olarak okunur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="RadioGroupExample.tsx" %}
```tsx
import { useState } from 'react';
import { RadioGroup } from '@tofygo/react';

const levels = [
  { value: 'easy', label: 'Easy', description: 'Short words.' },
  { value: 'medium', label: 'Medium', description: 'Short sentences.' },
  { value: 'hard', label: 'Hard', description: 'Short stories.' },
];

export default function Example() {
  const [level, setLevel] = useState('easy');
  return <RadioGroup label="How hard?" options={levels} value={level} onChange={setLevel} />;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="RadioGroupExample.tsx" %}
```tsx
import { useState } from 'react';
import { RadioGroup } from '@tofygo/react-native';

const levels = [
  { value: 'easy', label: 'Easy', description: 'Short words.' },
  { value: 'medium', label: 'Medium', description: 'Short sentences.' },
  { value: 'hard', label: 'Hard', description: 'Short stories.' },
];

export default function Example() {
  const [level, setLevel] = useState('easy');
  return <RadioGroup label="How hard?" options={levels} value={level} onChange={setLevel} />;
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `options` (zorunlu) | `readonly ChoiceOption[]` |  | Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür. |
| `label` (zorunlu) | `string` |  | Alanın adı. Hep görünür; kaybolan yer tutucu etiketin yerine geçmez. |
| `value` | `string \| null` |  | Seçili değer. Seçim yoksa `null`. |
| `defaultValue` | `string \| null` | `null` | İlk seçili değer. |
| `onChange` | `(value: string) => void` |  | Değer değişince yeni değerle çalışır. Boş başlayan seçim web'de form sıfırlanınca boşalır ama burada haber verilmez. Değeri uygulama tutuyorsa onu formun `onReset` olayında boşalt. |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Yatay dizi dar kapta alt alta iner. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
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
| `required` | `boolean` |  | Tarayıcının zorunlu alan denetimi. Yalnızca React. |

### ChoiceOption

Seçenekli alanlarda bir seçenek.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `value` (zorunlu) | `string` |  | Seçilince `onChange` ile gelen değer. |
| `label` (zorunlu) | `string` |  | Ekranda görünen ad. |
| `description` | `string` |  | Adın altındaki kısa açıklama. |
| `icon` | `IconData` |  | Adın yanındaki ikon. |
| `lang` | `string` |  | Etiket ekranın dilinden başka dildeyse o dil: "tr", "de". Ekran okuyucu onu o dilde söyler. |
| `disabled` | `boolean` |  | Şimdilik seçilemez. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLFieldSetElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>CheckboxGroup</strong></td><td>Aynı soruya birden çok cevap verilebilen kutular.</td><td><a href="checkbox-group.md">checkbox-group.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr><tr><td><strong>Select</strong></td><td>Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar.</td><td><a href="select.md">select.md</a></td><td></td></tr><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="answer-group.md">answer-group.md</a></td><td></td></tr></tbody></table>
