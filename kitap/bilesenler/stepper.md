---
description: "Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra."
icon: compass
tone: mint
keywords:
  - "Stepper"
  - "Gezinme"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Stepper

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Gezinme](grup-gezinme.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=stepper--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=stepper--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 7 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/stepper--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- İş iki ile beş adımda biter ve sırası bellidir: sınıf kurmak.
- Kullanan kaç adım kaldığını bilmek ister.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Bir dersin soruları ilerliyorsa: [LessonProgress](lesson-progress.md)
- Yalnızca bir oran gösterilecekse: [ProgressBar](progress-bar.md)
- Bölümler arasında serbestçe geçilecekse: [Tabs](tabs.md)
- Dört becerinin ilerlemesiyse: [PawProgress](paw-progress.md)

{% endcolumn %}
{% endcolumns %}

## Yap ve yapma

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/few-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/few-yap.webp" alt="Yap: Üç adım var."></picture></figure>

{% hint style="success" %}
**Yap.** Üç adım var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/few-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/few-yapma.webp" alt="Yapma: Sekiz adım var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sekiz adım var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çok adım işi olduğundan uzun gösterir. Beşten çoğu birleştirilir ya da ikiye bölünür.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/verbs-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/verbs-yap.webp" alt="Yap: Adımlar yapılacak işi söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Adımlar yapılacak işi söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/verbs-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/verbs-yapma.webp" alt="Yapma: Adımlar &quot;Step 1&quot;, &quot;Step 2&quot;."></picture></figure>

{% hint style="danger" %}
**Yapma.** Adımlar "Step 1", "Step 2".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sayı zaten dairede yazıyor. Ad, adımda ne yapılacağını söyler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/not-a-lesson-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/not-a-lesson-yap.webp" alt="Yap: Kurulum için kullanılıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Kurulum için kullanılıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/not-a-lesson-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/not-a-lesson-yapma.webp" alt="Yapma: Dersin soruları için kullanılıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Dersin soruları için kullanılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk derste adım saymaz. Sorular LessonProgress ile, beceriler patiyle gösterilir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/parcalar.webp" alt="Stepper bileşeninin numaralı parçaları: 1 Biten adım, 2 Bulunulan adım, 3 Çizgi, 4 Adımın adı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Biten adım.** Dolu daire ve tik.
2. **Bulunulan adım.** Kalın kenar ve sayı.
3. **Çizgi.** Adım bitince sonrakine doğru dolar.
4. **Adımın adı.** Dar kapta yalnızca bulunulan adımın adı yazar.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Daireler tek sırada kalır, altında yalnızca bulunulan adımın adı ve "Step 2 of 4" yazar. |
| **Geniş kap** | 600 px’ten genişte her adımın adı kendi dairesinin altındadır. |
| **Geri dönmek** | Adımlara basılmaz. Geri ve ileri, ekranın butonlarıyla gidilir; doldurulan bilgi silinmez. |
| **Bitiş** | `done` verilince bütün daireler dolar ve "Done" yazar. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Adım bitince** | Dolgu belirir, tik büyüyerek oturur. | `motion.state` `motion.check` |
| **Sonraki adıma geçince** | Çizgi yeni adıma doğru dolar. | `motion.progress` |
| **Azaltılmış harekette** | Son hâl doğrudan belirir. | `motion.reduced` |

## Metin

- Bir fiille başlar: "Add the children".
- En çok dört kelime.
- Açıklama bir örnek ya da kısa bir ipucudur.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Pick a city* | *City selection step* |
| Yetişkin | *Sınıfına ad ver* | *Sınıf bilgileri formu* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Get ready, list, 3 items
>
> Step 2 of 3, Try the microphone, You are here
>
> Step 1 of 3, Pick a city, Done

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Durmaz. Adımlar basılmaz, yalnızca okunur. |

- Bulunulan adım `aria-current="step"` taşır.
- Dar kapta yazmayan adlar da okunur.
- Durum renkle birlikte tik, kalın kenar ve kelimeyle anlatılır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="StepperExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, Stack, Stepper, TextField } from '@tofygo/react';

const steps = [
  { id: 'class', label: 'Name your class', description: 'Example: Class 4B' },
  { id: 'children', label: 'Add the children', description: 'Two letters are enough' },
  { id: 'letter', label: 'Print the letter', description: 'One page for each home' },
];

export default function Example() {
  const [at, setAt] = useState(0);
  const done = at === steps.length;

  return (
    <Card>
      <Stack gap="md">
        <Stepper label="Set up your class" steps={steps} current={steps[Math.min(at, 2)]!.id} done={done} />
        {at === 0 && <TextField label="Class name" />}
        <Button onPress={() => setAt(done ? 0 : at + 1)}>{done ? 'Start again' : 'Next'}</Button>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="StepperExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, Stack, Stepper, TextField } from '@tofygo/react-native';

const steps = [
  { id: 'class', label: 'Name your class', description: 'Example: Class 4B' },
  { id: 'children', label: 'Add the children', description: 'Two letters are enough' },
  { id: 'letter', label: 'Print the letter', description: 'One page for each home' },
];

export default function Example() {
  const [at, setAt] = useState(0);
  const done = at === steps.length;

  return (
    <Card>
      <Stack gap="md">
        <Stepper label="Set up your class" steps={steps} current={steps[Math.min(at, 2)]!.id} done={done} />
        {at === 0 && <TextField label="Class name" />}
        <Button onPress={() => setAt(done ? 0 : at + 1)}>{done ? 'Start again' : 'Next'}</Button>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Neyin adımları: "Set up". |
| `steps` (zorunlu) | `readonly { id: string; label: string; description?: string \| undefined }[]` |  | Adımlar, sırayla. |
| `current` (zorunlu) | `string` |  | Bulunulan adımın kimliği. Öncekiler bitmiş sayılır. |
| `done` | `boolean` |  | Hepsi bittiyse `true`. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLOListElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Stepper okur: 24 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `stepper.border.ahead` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `stepper.border.current` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `stepper.circle.lg` | 40 px | `size.control.sm` |
| `stepper.circle.md` | 32 px | `size.control.xs` |
| `stepper.description` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `stepper.fill.ahead` | açık `#ffffff`, koyu `#3a2462` | `surface.raised` |
| `stepper.fill.current` | açık `#ffffff`, koyu `#3a2462` | `surface.raised` |
| `stepper.fill.done` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `stepper.gap` | 8 px | `space.xs` |
| `stepper.ink.ahead` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `stepper.ink.current` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `stepper.label.lg` | çocuk Atkinson Hyperlegible Next 700, 20/1.3, yetişkin Atkinson Hyperlegible Next 700, 18/1.3 | `type.question` |
| `stepper.label.md` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `stepper.line` | 4 px |  |
| `stepper.line-color.empty` | açık `#d7cbf7`, koyu `#5b4386` | `fill.progress.empty` |
| `stepper.line-color.full` | açık `#8350da`, koyu `#b596e9` | `fill.progress.full` |
| `stepper.mark` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `stepper.number.lg` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `stepper.number.md` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `stepper.position` | Atkinson Hyperlegible Next 700, 15/1.4 | `type.helper-strong` |
| `stepper.text.ahead` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `stepper.text.description` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `stepper.text-gap` | 2 px |  |
| `stepper.text.label` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `line-width.selected` `motion.progress` `radius.full` `space.sm`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>LessonProgress</strong></td><td>Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.</td><td><a href="lesson-progress.md">lesson-progress.md</a></td><td></td></tr><tr><td><strong>ProgressBar</strong></td><td>Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.</td><td><a href="progress-bar.md">progress-bar.md</a></td><td></td></tr><tr><td><strong>PawProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="paw-progress.md">paw-progress.md</a></td><td></td></tr><tr><td><strong>Tabs</strong></td><td>Aynı ekranın bölümleri arasında, ekrandan ayrılmadan geçiş.</td><td><a href="tabs.md">tabs.md</a></td><td></td></tr></tbody></table>
