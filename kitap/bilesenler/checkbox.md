---
description: "Tek bir evet ya da hayır sorar: kutu işaretliyse evet, boşsa hayır."
icon: pen-to-square
tone: calm
keywords:
  - "Checkbox"
  - "onay kutusu işaret kutusu"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Checkbox

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=checkbox--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=checkbox--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 10 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/checkbox--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Kaydedince ya da gönderince uygulanan tek bir seçim için.
- Bir koşulu ya da izni kişinin kendi dokunuşuyla almak için.
- Bir listenin tamamını tek dokunuşla seçtirmek için.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Dokunduğu anda uygulanıyorsa: [Switch](switch.md)
- Birkaç kutu aynı soruya birlikte cevap veriyorsa: [CheckboxGroup](checkbox-group.md)
- Seçeneklerden yalnızca biri seçilebiliyorsa: [RadioGroup](radio-group.md)
- Bir sorunun şıkkıysa: [AnswerGroup](answer-group.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox/positive-label-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox/positive-label-yap.png" alt="Yap: Ad, işaretlenince ne olacağını söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Ad, işaretlenince ne olacağını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox/positive-label-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox/positive-label-yapma.png" alt="Yapma: Ad olumsuz kurulmuş."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ad olumsuz kurulmuş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Olumsuz cümlede işaret "evet, gelmesin" demek olur. Okuyan durup düşünür ve çoğu zaman ters kutuyu seçer.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox/starts-empty-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox/starts-empty-yap.png" alt="Yap: İzin kutusu boş geliyor."></picture></figure>

{% hint style="success" %}
**Yap.** İzin kutusu boş geliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox/starts-empty-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox/starts-empty-yapma.png" alt="Yapma: İzin kutusu işaretli geliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** İzin kutusu işaretli geliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İzin, kişinin kendi dokunuşudur. Önceden işaretlenmiş kutu Avrupa veri koruma kurallarında izin sayılmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox/one-question-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox/one-question-yap.png" alt="Yap: Her kutu tek şey soruyor."></picture></figure>

{% hint style="success" %}
**Yap.** Her kutu tek şey soruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox/one-question-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox/one-question-yapma.png" alt="Yapma: Bir kutu iki şeyi birden soruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bir kutu iki şeyi birden soruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi rapora evet, habere hayır demek isteyebilir. Tek kutu bu cevaba yer bırakmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox/say-what-is-missing-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox/say-what-is-missing-yap.png" alt="Yap: Buton açık, eksik kutunun altında ne yapılacağı yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Buton açık, eksik kutunun altında ne yapılacağı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox/say-what-is-missing-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox/say-what-is-missing-yapma.png" alt="Yapma: Buton kapalı, nedeni yazmıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Buton kapalı, nedeni yazmıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kapalı buton neyin beklendiğini söylemez. Uzun bir formda kişi boş kutuyu gözüyle arar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/checkbox/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/checkbox/parcalar.png" alt="Checkbox bileşeninin numaralı parçaları: 1 Kutu, 2 Ad, 3 Açıklama"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Kutu.** Boşken yalnızca kenarı var. İşaretlenince dolar ve onay gelir.
2. **Ad.** İşaretlenince ne olacağını söyler.
3. **Açıklama.** İsteğe bağlı. Nedeni ya da sonucu anlatır.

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
| **Dokunma** | Satırın tamamı basılır, yalnızca kutu değil. Satır her boyda en az 48 px yüksektir. |
| **Uzun metin** | Ad ve açıklama alt satıra iner. Kutu ilk satırın hizasında kalır. |
| **Geniş kap** | Yazı en çok 680 px yer kaplar. Satır geniş ekranda uzayıp gitmez. |
| **Yarım işaret** | `indeterminate` verilince onay yerine çizgi durur: listenin bir kısmı seçilidir. Dokununca `onChange(true)` gelir, çizgiyi ekran kaldırır. |
| **Gizli ad** | `hideLabel` adı ekrandan kaldırır, ekran okuyucu yine okur. Tablo satırındaki kutu böyledir. |
| **Hata hâli** | Çocuk ekranında `status="not-yet"`, yetişkin ekranında `status="danger"` ile kutunun kenarı ve `message` birlikte gelir. İkonu kutunun, cümlesi adın hizasındadır. |
| **Kapalıyken** | Yazı okunur kalır. Web’de Tab kapalı kutuyu atlar, native’de ekran okuyucu onu kapalı diye okur. |
| **Boy** | Verilmezse `md`. Kutu 24, 28 ya da 32 px olur. |
| **Dar kap** | Yazı kalan yere sarılır, kutu ezilmez. |
| **Boş hâl** | Boş kutu “hayır” demektir, eksik cevap değildir. Bir cevap şartsa `required` ve bir `message` verin. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | Satır 2 px iner, arkasına yumuşak bir ton gelir. | `motion.press-in` `offset.press` |
| **İşaretlenince** | Kutu dolar. Onay damga gibi eğik gelir, düz oturur. Yetişkin ekranında eğim yoktur. | `motion.state` `motion.check` `tilt.mark` |
| **İşaret kalkınca** | Onay ve dolgu birlikte solar. | `motion.fade` `motion.state` |
| **Sonuç gelince** | Cümle adın altından iner ve belirir. Düzelince geldiği yere döner. | `motion.place` `motion.fade` |
| **Bırakınca** | Satır yerine döner. Ton biraz geç silinir, iz bırakır. | `motion.press-out` `motion.trace` |

{% tabs %}

{% tab title="React" %}

{% code title="checkbox.css" %}
```css
/* Basınca */
.checkbox:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.checkbox:active .checkbox__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

/* İşaretlenince */
.checkbox__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.checkbox[data-selected] .checkbox__fill {
  opacity: 1;
}

.checkbox__mark {
  transition: transform var(--tg-motion-check);

  @starting-style {
    transform: rotate(calc(var(--tg-tilt-mark) * -1)) scale(var(--tg-scale-mark));
  }
}

/* İşaret kalkınca */
.checkbox__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.checkbox[data-selected] .checkbox__fill {
  opacity: 1;
}

.checkbox__mark[data-closing] {
  animation: tg-fade-out var(--tg-motion-fade) forwards;
}

/* Sonuç gelince */
.checkbox__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Bırakınca */
.checkbox {
  transition: transform var(--tg-motion-press-out);
}

.checkbox__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, fadeOut, settleFrom, transition, useTokens, type Keyframes } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Basınca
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

// İşaretlenince
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

// İşaret eğik ve küçük gelir, düz oturur.
const press: Keyframes = {
  from: { transform: [{ rotate: `${-t.tilt.mark}deg` }, { scale: t.scale.mark }] },
  to: { transform: [{ rotate: '0deg' }, { scale: 1 }] },
};

<Animated.View style={animate([press, t.motion.check])} />

// İşaret kalkınca
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

<Animated.View style={animate([fadeOut, t.motion.fade])} />

// Sonuç gelince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

// Bırakınca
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

- İşaretlenince ne olacağını söyler: "Email me a weekly report".
- Olumlu kurulur: "not" ve "don’t" geçmez.
- Adın sonunda nokta olmaz. Açıklama tam cümledir, nokta alır.
- Eksik kutunun cümlesi ne yapılacağını söyler, suçlamaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Show the words too* | *Don’t hide the words* |
| Çocuk | *I read it out loud* | *Reading completed* |
| Yetişkin | *Email me a weekly report* | *Reports* |
| Yetişkin | *Tick this box to go on.* | *This field is required.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Show the words too, checkbox, not checked
>
> Show the words too, checkbox, checked
>
> Whole class, checkbox, mixed
>
> I agree to the terms, checkbox, not checked. Tick this box to go on.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Kutuya gelir. Halka bütün satırı çevreler. |
| <kbd>Boşluk</kbd> | İşaretler ya da işareti kaldırır. Satır dokunuştaki gibi iner. |

- Boş, işaretli ve yarım kutu renkle değil biçimle ayrılır: boş kutu, onay, çizgi.
- Sonradan gelen `message` kendiliğinden okunur.
- Web’de gerçek bir onay kutusu vardır. Form gönderilince `name` ve `value` gider.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="CheckboxExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Checkbox, Stack } from '@tofygo/react';

export default function Example() {
  const [agreed, setAgreed] = useState(false);
  const [report, setReport] = useState(false);
  const [tried, setTried] = useState(false);
  const missing = tried && !agreed;

  return (
    <Stack gap="md">
      <Stack gap="xs">
        <Checkbox label="I agree to the terms" checked={agreed} onChange={setAgreed} status={missing ? 'danger' : 'default'} message={missing ? 'Tick this box to go on.' : undefined} />
        <Checkbox label="Email me a weekly report" description="One short email every Sunday." checked={report} onChange={setReport} />
      </Stack>
      <Button onPress={() => setTried(true)} fullWidth>
        Create account
      </Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="CheckboxExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Checkbox, Stack } from '@tofygo/react-native';

export default function Example() {
  const [agreed, setAgreed] = useState(false);
  const [report, setReport] = useState(false);
  const [tried, setTried] = useState(false);
  const missing = tried && !agreed;

  return (
    <Stack gap="md">
      <Stack gap="xs">
        <Checkbox label="I agree to the terms" checked={agreed} onChange={setAgreed} status={missing ? 'danger' : 'default'} message={missing ? 'Tick this box to go on.' : undefined} />
        <Checkbox label="Email me a weekly report" description="One short email every Sunday." checked={report} onChange={setReport} />
      </Stack>
      <Button onPress={() => setTried(true)} fullWidth>
        Create account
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
| `label` (zorunlu) | `string` |  | İşaretlenince ne olacağı. Olumsuz cümle kurulmaz. |
| `name` | `string` |  | Formdaki adı. `Form` hatayı bu ada göre alana götürür; web'de gönderilen değerin de adıdır. |
| `hideLabel` | `boolean` |  | Etiketi ekranda gizler, ekran okuyucu yine okur. Yalnızca ne seçildiği yanındaki satırdan belliyse. |
| `description` | `string` |  | Etiketin altındaki kısa açıklama. |
| `checked` | `boolean` |  | İşaretli mi? Verilirse siz yönetirsiniz. |
| `defaultChecked` | `boolean` | `false` | İlk hâli işaretli olsun mu? |
| `onChange` | `(checked: boolean) => void` |  | İşaretlenince `true`, kaldırılınca `false` ile çalışır. |
| `indeterminate` | `boolean` | `false` | Alt seçeneklerin bir kısmı işaretli. |
| `status` | `'default' \| 'correct' \| 'not-yet' \| 'danger'` | `'default'` | Sonuç. Düzeltilecek bir şey varsa yetişkinde `danger`, çocukta `not-yet`: ikon ve cümleyle birlikte görünür. |
| `message` | `string` |  | Sonucun cümlesi: ne olduğunu ve ne yapılacağını söyler. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |
| `value` | `string` |  | Form gönderilince giden değer. Verilmezse tarayıcı "on" gönderir. Yalnızca React. |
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
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Checkbox okur: 6 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `choice.bleed` | 8 px | `space.xs` |
| `choice.box.sm` | 24 px | `ref.size.24` |
| `choice.box.md` | 28 px | `ref.size.28` |
| `choice.box.lg` | 32 px | `ref.size.32` |
| `choice.gap` | 12 px | `inner.md` |
| `choice.radius` | 16 px | `radius.inner` |

</details>

Doğrudan okuduğu anlamsal değerler: `border.focus` `line-width.focus` `measure` `offset.focus` `type.helper`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>CheckboxGroup</strong></td><td>Aynı soruya birden çok cevap verilebilen kutular.</td><td><a href="checkbox-group.md">checkbox-group.md</a></td><td></td></tr><tr><td><strong>Switch</strong></td><td>Bir özelliği açar ya da kapatır ve hemen uygular.</td><td><a href="switch.md">switch.md</a></td><td></td></tr><tr><td><strong>RadioGroup</strong></td><td>Birkaç seçenekten yalnızca birini seçtirir.</td><td><a href="radio-group.md">radio-group.md</a></td><td></td></tr><tr><td><strong>Fieldset</strong></td><td>İlgili alanları tek başlık altında toplar ve hepsini birlikte kapatabilir.</td><td><a href="fieldset.md">fieldset.md</a></td><td></td></tr></tbody></table>
