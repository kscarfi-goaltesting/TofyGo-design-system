---
description: "Aynı soruya birden çok cevap verilebilen kutular."
icon: pen-to-square
tone: calm
keywords:
  - "CheckboxGroup"
  - "onay kutuları çoklu seçim"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# CheckboxGroup

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=checkbox-group--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=checkbox-group--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/checkbox-group--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bir soruya hiç, bir ya da birkaç cevap verilebiliyorsa.
- Seçenek sayısı iki ile yedi arasındaysa ve hepsi birden görünsün isteniyorsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Yalnızca biri seçilebiliyorsa: [RadioGroup](radio-group.md)
- Tek bir evet ya da hayır soruluyorsa: [Checkbox](checkbox.md)
- Seçenekler dokunulunca listeyi süzüyorsa: [Chip](chip.md)
- Yediden çok seçenek varsa: [MultiSelect](multi-select.md)
- Bir sorunun şıklarıysa: [AnswerGroup](answer-group.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox-group/ask-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox-group/ask-yap.png" alt="Yap: Grubun adı bir soru ya da istek."></picture></figure>

{% hint style="success" %}
**Yap.** Grubun adı bir soru ya da istek.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox-group/ask-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox-group/ask-yapma.png" alt="Yapma: Grubun adı yok, kutular ortada duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Grubun adı yok, kutular ortada duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu "Songs, checkbox" der ve durur. Kişi neyi seçtiğini bilemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox-group/say-how-many-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox-group/say-how-many-yap.png" alt="Yap: Kaç tane seçileceği başta yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Kaç tane seçileceği başta yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox-group/say-how-many-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox-group/say-how-many-yapma.png" alt="Yapma: Sınır ancak yanlış yapınca söyleniyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sınır ancak yanlış yapınca söyleniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kural sonradan gelirse kişi yaptığını bozmak zorunda kalır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox-group/short-list-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox-group/short-list-yap.png" alt="Yap: Seçenekler kısa ve benzer uzunlukta."></picture></figure>

{% hint style="success" %}
**Yap.** Seçenekler kısa ve benzer uzunlukta.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox-group/short-list-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox-group/short-list-yapma.png" alt="Yapma: Bir seçenek iki soruyu birden taşıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bir seçenek iki soruyu birden taşıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kutular göz ucuyla taranır. Uzun satır ötekileri görünmez yapar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox-group/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox-group/parcalar.png" alt="CheckboxGroup bileşeninin numaralı parçaları: 1 Soru, 2 Kutu, 3 Seçenek"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Soru.** Grubun adıdır. Ekran okuyucu ilk kutudan önce onu söyler.
2. **Kutu.** Seçilince onay gelir.
3. **Seçenek.** Satırın tamamı basılır.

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
| **Sıra** | `onChange` seçilenleri dokunma sırasıyla değil, listenin sırasıyla verir. |
| **Listede olmayan seçim** | Süzülen ya da henüz gelmeyen seçenek seçili kalır. `onChange` ve form onu listeden önce verir. |
| **Dar kap** | Yatay dizi sığarsa tek satırdır, sığmazsa hepsi alt alta iner. Bir satırda iki, altında bir seçenek kalmaz. |
| **Hata hâli** | `message` grubun altına gelir. `not-yet` ve `danger` seçimin tamamını çerçeveler, `correct` yalnızca seçilenleri yeşile boyar. |
| **Salt okunur** | Seçim görünür ve okunur, dokunuş değiştirmez. |
| **Uzun metin** | Seçeneğin adı alt satıra iner. Kutu ilk satırın hizasında kalır. |
| **Boş hâl** | Hiçbir kutu seçili olmayabilir, `onChange` boş liste verir. Seçenek yoksa grup konmaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Kutu işaretlenince** | Checkbox ile aynı: onay damga gibi oturur. | `motion.state` `motion.check` |
| **Sonuç gelince** | Cümle kutuların altından iner ve belirir. Düzelince geldiği yere döner. | `motion.place` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="checkbox-group.css" %}
```css
/* Kutu işaretlenince */
.checkbox-group__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.checkbox-group[data-selected] .checkbox-group__fill {
  opacity: 1;
}

.checkbox-group__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
}

/* Sonuç gelince */
.checkbox-group__mark {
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

// Kutu işaretlenince
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check])} />

// Sonuç gelince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Grubun adı soru ya da istek cümlesidir.
- Seçenekler aynı türden kelimelerle kurulur: hepsi ad ya da hepsi eylem.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *What do you like?* | *Select preferences* |
| Yetişkin | *Send me* | *Notification types* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> What do you like?, group. Songs, checkbox, checked
>
> Send me, group. Pick at least one. Weekly report, checkbox, not checked

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Sıradaki kutuya geçer. |
| <kbd>Boşluk</kbd> | Kutuyu işaretler ya da işareti kaldırır. |

- iOS grubun adını söylemez. Orada soru ayrı bir yazı olarak okunur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="CheckboxGroupExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, CheckboxGroup, Stack } from '@tofygo/react';

const days = [
  { value: 'mon', label: 'Monday' },
  { value: 'wed', label: 'Wednesday' },
  { value: 'fri', label: 'Friday' },
];

export default function Example({ onSave }: { onSave?: (days: string[]) => void }) {
  const [picked, setPicked] = useState<string[]>([]);
  const [asked, setAsked] = useState(false);
  const missing = asked && picked.length === 0;
  return (
    <Stack gap="md" align="stretch">
      <CheckboxGroup
        label="Which days do you want to play?"
        options={days}
        value={picked}
        onChange={setPicked}
        status={missing ? 'not-yet' : 'default'}
        message={missing ? 'Pick at least one day.' : undefined}
      />
      <Button onPress={() => (picked.length ? onSave?.(picked) : setAsked(true))}>Save my days</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="CheckboxGroupExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, CheckboxGroup, Stack } from '@tofygo/react-native';

const days = [
  { value: 'mon', label: 'Monday' },
  { value: 'wed', label: 'Wednesday' },
  { value: 'fri', label: 'Friday' },
];

export default function Example({ onSave }: { onSave?: (days: string[]) => void }) {
  const [picked, setPicked] = useState<string[]>([]);
  const [asked, setAsked] = useState(false);
  const missing = asked && picked.length === 0;
  return (
    <Stack gap="md" align="stretch">
      <CheckboxGroup
        label="Which days do you want to play?"
        options={days}
        value={picked}
        onChange={setPicked}
        status={missing ? 'not-yet' : 'default'}
        message={missing ? 'Pick at least one day.' : undefined}
      />
      <Button onPress={() => (picked.length ? onSave?.(picked) : setAsked(true))}>Save my days</Button>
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
| `options` (zorunlu) | `readonly ChoiceOption[]` |  | Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür. |
| `label` (zorunlu) | `string` |  | Alanın adı. Hep görünür; kaybolan yer tutucu etiketin yerine geçmez. |
| `value` | `readonly string[]` |  | Seçili değerler. Verilirse siz yönetirsiniz. |
| `defaultValue` | `readonly string[]` | `[]` | İlk seçili değerler. |
| `onChange` | `(value: string[]) => void` |  | Seçilenler, listedeki sırayla. Listede olmayan seçim silinmez, başta gelir. |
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

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Checkbox</strong></td><td>Tek bir evet ya da hayır sorar: kutu işaretliyse evet, boşsa hayır.</td><td><a href="checkbox.md">checkbox.md</a></td><td></td></tr><tr><td><strong>RadioGroup</strong></td><td>Birkaç seçenekten yalnızca birini seçtirir.</td><td><a href="radio-group.md">radio-group.md</a></td><td></td></tr><tr><td><strong>Chip</strong></td><td>Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket.</td><td><a href="chip.md">chip.md</a></td><td></td></tr><tr><td><strong>Fieldset</strong></td><td>İlgili alanları tek başlık altında toplar ve hepsini birlikte kapatabilir.</td><td><a href="fieldset.md">fieldset.md</a></td><td></td></tr></tbody></table>
