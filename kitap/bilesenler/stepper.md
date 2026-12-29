---
description: "Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra."
icon: compass
tone: success
keywords:
  - "Stepper"
  - "adımlar adım göstergesi sihirbaz"
  - "wizard steps progress setup onboarding"
  - "Gezinme"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Stepper

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Gezinme](grup-gezinme.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 8 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/stepper--belge) |

## Ne zaman kullanılır

- İş iki ile beş adımda biter ve sırası bellidir: sınıf kurmak.
- Kullanan kaç adım kaldığını bilmek ister.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=stepper--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=stepper--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Bir dersin soruları ilerliyorsa: [LessonProgress](lesson-progress.md)
- Yalnızca bir oran gösterilecekse: [ProgressBar](progress-bar.md)
- Bölümler arasında serbestçe geçilecekse: [Tabs](tabs.md)
- Dört becerinin ilerlemesiyse: [SkillProgress](skill-progress.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/few-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/few-yap.png" alt="Doğru: Üç adım var."></picture></figure>

{% hint style="success" %}
**Doğru.** Üç adım var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/few-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/few-yapma.png" alt="Yanlış: Sekiz adım var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sekiz adım var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çok adım işi olduğundan uzun gösterir. Beşten çoğu birleştirilir ya da ikiye bölünür.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/verbs-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/verbs-yap.png" alt="Doğru: Adımlar yapılacak işi söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Adımlar yapılacak işi söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/verbs-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/verbs-yapma.png" alt="Yanlış: Adımlar &quot;Step 1&quot;, &quot;Step 2&quot;."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Adımlar "Step 1", "Step 2".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sayı zaten dairede yazıyor. Ad, adımda ne yapılacağını söyler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/not-a-lesson-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/not-a-lesson-yap.png" alt="Doğru: Kurulum için kullanılıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Kurulum için kullanılıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/not-a-lesson-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/not-a-lesson-yapma.png" alt="Yanlış: Dersin soruları için kullanılıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Dersin soruları için kullanılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk derste adım saymaz. Sorular LessonProgress ile, beceriler patiyle gösterilir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stepper/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stepper/parcalar.png" alt="Stepper bileşeninin numaralı parçaları: 1 Biten adım, 2 Bulunulan adım, 3 Çizgi, 4 Adımın adı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Biten adım.** Dolu daire ve tik.
2. **Bulunulan adım.** Kalın kenar ve sayı.
3. **Çizgi.** Adım bitince sonrakine doğru dolar.
4. **Adımın adı.** Yatay sırada, dar kapta yalnızca bulunulan adımın adı yazar.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Daire | Yazı | Varsayılan |
| --- | --- | --- | --- |
| **md** | 32 px | 18 px kalın | Her ekranda |
| **lg** | 40 px | 20 px kalın, yetişkinde 18 px kalın |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dikey** | `orientation="vertical"` adımları alt alta dizer. Her adımın adı ve açıklaması dar ekranda da görünür. Açıklaması olan ya da telefonda baştan okunacak kurulumda kullanılır. |
| **Dar kap** | Daireler tek sırada kalır, altında yalnızca bulunulan adımın adı ve "Step 2 of 4" yazar. |
| **Geniş kap** | 600 px’ten genişte her adımın adı kendi dairesinin altındadır. Buna pencere değil adımların kendi eni karar verir. |
| **Geri dönmek** | Adımlara basılmaz. Geri ve ileri, ekranın butonlarıyla gidilir; doldurulan bilgi silinmez. |
| **Bitiş** | `done` verilince bütün daireler dolar ve "Done" yazar. |
| **Uzun metin** | Adımın adı alt satıra iner, daireler aynı hizada kalır. |
| **Boş hâl** | Yoktur: adımı olmayan kurulumda bileşen konmaz. |
| **Hata hâli** | Adım hatayı göstermez. Eksik alan kendi mesajını taşır ve ileri gidilmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Adım bitince** | Dolgu belirir, tik büyüyerek oturur. | `motion.state` `motion.check` |
| **Sonraki adıma geçince** | Çizgi yeni adıma doğru dolar. | `motion.progress` |
| **Azaltılmış harekette** | Son hâl doğrudan belirir. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="stepper.css" %}
```css
/* Adım bitince */
.stepper__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.stepper[data-selected] .stepper__fill {
  opacity: 1;
}

.stepper__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
}
```
{% endcode %}

{% code title="Çubuğun dolması" %}
```css
.bar {
  overflow: clip;
  inline-size: 16rem; /* token-dışı: örneğin ölçüsü */
  block-size: 20px; /* token-dışı: örneğin ölçüsü */
  border-radius: var(--tg-radius-bar);
  background-color: var(--tg-fill-progress-empty);
}

.bar__fill {
  block-size: 100%;
  border-radius: inherit;
  background-color: var(--tg-fill-progress-full);

  /* Genişlik değil konum canlanır: sayfa yeniden dizilmez. */
  transform: translateX(calc((var(--ratio) - 1) * 100%));
  transition: transform var(--tg-motion-progress);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, settleFrom, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Adım bitince
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check])} />
```
{% endcode %}

{% code title="Çubuğun dolması" %}
```tsx
import { useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Button, Stack, transition, useTokens } from '@tofygo/react-native';

export default function Bar() {
  const t = useTokens();
  const [done, setDone] = useState(2);

  return (
    <Stack gap="sm">
      <View
        accessibilityRole="progressbar"
        accessibilityLabel="Lesson"
        accessibilityValue={{ min: 0, max: 10, now: done }}
        // token-dışı: örneğin ölçüsü
        style={{ width: 256, height: 20, overflow: 'hidden', borderRadius: t.radius.bar, backgroundColor: t.fill.progress.empty }}
      >
        <Animated.View
          style={[
            // Genişlik değil konum canlanır: ekran yeniden dizilmez.
            { height: '100%', borderRadius: t.radius.bar, backgroundColor: t.fill.progress.full, transform: [{ translateX: `${(done / 10 - 1) * 100}%` }] },
            transition(t.motion.progress, 'transform'),
          ]}
        />
      </View>
      <Button size="sm" variant="secondary" onPress={() => setDone(done === 10 ? 2 : done + 1)}>
        Next
      </Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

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
| `steps` (zorunlu) | `readonly { id: string; label: string; description?: string \| undefined }[]` |  | İlkinden sonuncuya. `label` adı, `description` altındaki tek cümle. |
| `current` (zorunlu) | `string` |  | Bulunulan adımın kimliği. Öncekiler bitmiş sayılır. |
| `done` | `boolean` |  | Hepsi bittiyse `true`. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Yön. `vertical` adımları alt alta dizer: her adımın adı ve açıklaması dar ekranda da görünür. |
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

<summary>Stepper okur: 26 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `stepper.border.ahead` | açık `#d7cbf7`, koyu `#5b4386` | `border.soft` |
| `stepper.border.current` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `stepper.circle.md` | 32 px | `size.control.xs` |
| `stepper.circle.lg` | 40 px | `size.control.sm` |
| `stepper.description` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `stepper.fill.ahead` | açık `#ffffff`, koyu `#3a2462` | `surface.raised` |
| `stepper.fill.current` | açık `#ffffff`, koyu `#3a2462` | `surface.raised` |
| `stepper.fill.done` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `stepper.gap` | 8 px | `space.xs` |
| `stepper.ink.ahead` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `stepper.ink.current` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `stepper.label.md` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `stepper.label.lg` | çocuk Atkinson Hyperlegible Next 700, 20/1.3, yetişkin Atkinson Hyperlegible Next 700, 18/1.3 | `type.question` |
| `stepper.line` | 4 px | `ref.size.4` |
| `stepper.line-color.empty` | açık `#d7cbf7`, koyu `#5b4386` | `fill.progress.empty` |
| `stepper.line-color.full` | açık `#8350da`, koyu `#b596e9` | `fill.progress.full` |
| `stepper.mark` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `stepper.number.md` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `stepper.number.lg` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `stepper.position` | Atkinson Hyperlegible Next 700, 15/1.4 | `type.helper-strong` |
| `stepper.side-gap` | 16 px | `space.sm` |
| `stepper.step-gap` | 24 px | `space.md` |
| `stepper.text.ahead` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `stepper.text.description` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `stepper.text.label` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `stepper.text-gap` | 2 px | `ref.size.2` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `line-width.selected` `motion.progress` `radius.bar` `radius.full` `size.content.narrow` `space.sm`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>LessonProgress</strong></td><td>Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.</td><td><a href="lesson-progress.md">lesson-progress.md</a></td><td></td></tr><tr><td><strong>ProgressBar</strong></td><td>Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.</td><td><a href="progress-bar.md">progress-bar.md</a></td><td></td></tr><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="skill-progress.md">skill-progress.md</a></td><td></td></tr><tr><td><strong>Tabs</strong></td><td>Aynı ekranın bölümleri arasında, ekrandan ayrılmadan geçiş.</td><td><a href="tabs.md">tabs.md</a></td><td></td></tr></tbody></table>
