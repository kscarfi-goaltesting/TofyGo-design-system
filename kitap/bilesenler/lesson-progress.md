---
description: "Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir."
icon: circle-question
tone: brand
keywords:
  - "LessonProgress"
  - "ders ilerlemesi soru sayısı"
  - "Soru"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# LessonProgress

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Soru](grup-soru.md) | React ve React Native | Çocuk |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=lesson-progress--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=lesson-progress--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/lesson-progress--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Soru ekranının en üstünde, dersin başından sonuna kadar.
- Kaç soru olduğu baştan belliyse.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Dört becerinin ilerlemesi gösterilecekse: [SkillProgress](skill-progress.md)
- Bir dosya ya da indirme beklenecekse: [ProgressBar](progress-bar.md)
- Adımların adı varsa: [Stepper](stepper.md)
- Yıldızlar gösterilecekse: [TaskStars](task-stars.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/lesson-progress/only-forward-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/lesson-progress/only-forward-yap.png" alt="Yap: Yanlıştan sonra çubuk yerinde."></picture></figure>

{% hint style="success" %}
**Yap.** Yanlıştan sonra çubuk yerinde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/lesson-progress/only-forward-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/lesson-progress/only-forward-yapma.png" alt="Yapma: Yanlıştan sonra çubuk geri gitmiş."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yanlıştan sonra çubuk geri gitmiş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kazanılan geri alınmaz. Çocuk denemekten korkmamalı.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/lesson-progress/numbers-not-percent-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/lesson-progress/numbers-not-percent-yap.png" alt="Yap: &quot;6 / 10&quot; yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** "6 / 10" yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/lesson-progress/numbers-not-percent-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/lesson-progress/numbers-not-percent-yapma.png" alt="Yapma: Yüzde yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yüzde yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sekiz yaşında çoğu çocuk yüzdeyi bilmez. Kalan soruyu ise sayabilir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/lesson-progress/one-bar-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/lesson-progress/one-bar-yap.png" alt="Yap: Ekranda tek çubuk."></picture></figure>

{% hint style="success" %}
**Yap.** Ekranda tek çubuk.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/lesson-progress/one-bar-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/lesson-progress/one-bar-yapma.png" alt="Yapma: Üst üste iki çubuk."></picture></figure>

{% hint style="danger" %}
**Yapma.** Üst üste iki çubuk.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İki ilerleme yan yana gelince hangisinin dersi anlattığı karışır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/lesson-progress/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/lesson-progress/parcalar.png" alt="LessonProgress bileşeninin numaralı parçaları: 1 Kapatma, 2 Çubuk, 3 Dolan kısım, 4 Pati izi, 5 Sayı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Kapatma.** `onClose` verilince çıkar. Soru ekranından buradan çıkılır.
2. **Çubuk.** 20 px yüksekliğinde. Boyu görevdeki soru sayısına bölünür.
3. **Dolan kısım.** Yalnızca ileri gider.
4. **Pati izi.** Biten her soru bir iz bırakır. Ondan çok soruda izin yerini ince bir çentik alır.
5. **Sayı.** "6 / 10" gibi. Yüzde yazılmaz.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Geri gitmez** | Daha küçük bir `value` gelirse çubuk olduğu yerde kalır. |
| **Pati izleri** | On soruya kadar her biten soru bir iz bırakır. Daha uzun görevde izler sıkışır; o zaman çubuk çentiklere bölünür. |
| **Yeni ders** | `lessonId` değişince çubuk baştan başlar. |
| **Kenar hizası** | Çarpı, altındaki içeriğin sol kenarıyla aynı dikey çizgidedir. Basılı tonu kenara taşar. |
| **Dar kap** | Çubuk kısalır, izleri onunla küçülür, sayı bütün kalır. Satırda kalan yeri alır ve 48 pikselin altına inmez. İki basamaklı sayı gelince çubuk zıplamaz. |
| **Uzun metin** | Yoktur: yalnızca sayı yazar. `label` görünmez, ekran okuyucu söyler. |
| **Boş hâl** | Derse başlarken çubuk boştur ve “0 / 10” yazar. |
| **Hata hâli** | Yoktur: yanlış cevap çubuğu geri götürmez, rengini değiştirmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Soru bitince** | Dolan kısım yeni yerine kayar. | `motion.progress` |
| **Yerine varınca** | Biten sorunun pati izi belirir. | `motion.notch` |
| **Azaltılmış harekette** | Çubuk kaymadan yeni hâlini alır. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="lesson-progress.css" %}
```css
/* Yerine varınca */
.lesson-progress__notch {
  animation: tg-fade var(--tg-motion-notch) backwards;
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
import { animate, fade, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Yerine varınca
<Animated.View style={animate([fade, t.motion.notch])} />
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

- Yanına söz yazılmaz. Sayı yeter.
- `label` yalnızca ekran okuyucu içindir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *6 / 10* | *60% complete* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Close, button
>
> Questions, 6 of 10, progress bar

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Kapatma butonuna geçer. Çubuk odak almaz. |
| <kbd>Enter ya da Boşluk</kbd> | Soru ekranını kapatır. |

- Yan yana duran sayı okuyucuya ikinci kez okunmaz.
- Her soruda ayrıca duyurulmaz; çocuk istediğinde bakar.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="LessonProgressExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, LessonProgress, Stack } from '@tofygo/react';

export default function Example() {
  const [done, setDone] = useState(3);
  return (
    <Stack gap="md">
      <LessonProgress value={done} total={8} />
      <Button onPress={() => setDone(Math.min(done + 1, 8))}>Next</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="LessonProgressExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, LessonProgress, Stack } from '@tofygo/react-native';

export default function Example() {
  const [done, setDone] = useState(3);
  return (
    <Stack gap="md">
      <LessonProgress value={done} total={8} />
      <Button onPress={() => setDone(Math.min(done + 1, 8))}>Next</Button>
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
| `value` (zorunlu) | `number` |  | Biten soru sayısı. |
| `total` (zorunlu) | `number` |  | Görevdeki soru sayısı. |
| `label` | `string` |  | Verilmezse "Questions" okunur. |
| `lessonId` | `string \| number` |  | Yeni göreve geçince değişir; çubuk baştan başlar. |
| `onClose` | `() => void` |  | Verilirse çubuğun solunda kapatma butonu çıkar: soru ekranından buradan çıkılır. |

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

<summary>LessonProgress okur: 13 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `lesson-progress.least` | 48 px | `ref.size.48` |
| `lesson-progress.print-share` | 0.8 |  |
| `progress.close-pull` | 16 px | `ref.size.16` |
| `progress.empty` | açık `#d7cbf7`, koyu `#5b4386` | `fill.progress.empty` |
| `progress.full` | açık `#8350da`, koyu `#b596e9` | `fill.progress.full` |
| `progress.height.lg` | 20 px | `ref.size.20` |
| `progress.notch.height` | 8 px | `ref.size.8` |
| `progress.notch.width` | 2 px | `ref.size.2` |
| `progress.notch-color` | açık `#7345c4`, koyu `#a98ae0` | `fill.primary.pressed` |
| `progress.print.size` | 16 px | `ref.size.16` |
| `progress.print.sway` | 2 px | `ref.size.2` |
| `progress.print-color` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `progress.radius` | 9999 px | `radius.bar` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.notch` `motion.progress` `scale.stamp` `space.xs` `space.sm` `text.default` `type.helper-strong`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="skill-progress.md">skill-progress.md</a></td><td></td></tr><tr><td><strong>ProgressBar</strong></td><td>Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.</td><td><a href="progress-bar.md">progress-bar.md</a></td><td></td></tr><tr><td><strong>Stepper</strong></td><td>Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra.</td><td><a href="stepper.md">stepper.md</a></td><td></td></tr></tbody></table>
