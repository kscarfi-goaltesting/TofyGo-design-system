---
description: "Birkaç sayıyı yan yana koyup en büyüğünü öne çıkaran yatay çubuklar."
icon: chart-simple
tone: notice
keywords:
  - "ReportBars"
  - "çubuk grafik karşılaştırma basılan satır sayılan kareler"
  - "bar chart graph statistics compare drill down"
  - "Rapor"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ReportBars

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Rapor](grup-rapor.md) | React ve React Native | Yetişkin | [Storybook'ta 10 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/report-bars--belge) |

## Ne zaman kullanılır

- Beceriler, soru türleri ya da günler gibi birkaç şeyin sayısı karşılaştırılırken.
- Raporda en çok neye bakılacağı bir bakışta görünsün diye.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=report-bars--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=report-bars--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Çocuğun dört becerisi gösteriliyorsa: [SkillProgress](skill-progress.md)
- Tek bir işin ne kadarı bittiği gösteriliyorsa: [ProgressBar](progress-bar.md)
- Sekizden çok satır varsa: [Table](table.md)
- Satırlar yalnızca bir listeyi açıyorsa, sayıları karşılaştırılmıyorsa: [Accordion](accordion.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/no-verdict-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/no-verdict-yap.png" alt="Doğru: Yalnızca en uzun çubuk koyu."></picture></figure>

{% hint style="success" %}
**Doğru.** Yalnızca en uzun çubuk koyu.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/no-verdict-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/no-verdict-yapma.png" alt="Yanlış: Çubukların arasında &quot;best&quot; ve &quot;worst&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Çubukların arasında "best" ve "worst" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Koyu çubuk göze nereye bakacağını söyler. Yargı kelimesi sayının kendisini gölgeler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/say-what-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/say-what-yap.png" alt="Doğru: Neyin sayıldığı yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Neyin sayıldığı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/say-what-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/say-what-yapma.png" alt="Yanlış: Yalnızca &quot;Results&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yalnızca "Results" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** On bir ne kadar iyi? Sayılan şey yazmıyorsa ebeveyn sayıyı not sanır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/no-children-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/no-children-yap.png" alt="Doğru: Satırlar soru türleri."></picture></figure>

{% hint style="success" %}
**Doğru.** Satırlar soru türleri.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/no-children-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/no-children-yapma.png" alt="Yanlış: Satırlar çocukların adları."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Satırlar çocukların adları.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk adıyla çizilen çubuk bir sıralamadır. Kimse sınıfın sonuncusu olarak görünmemeli.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-bars/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-bars/parcalar.png" alt="ReportBars bileşeninin numaralı parçaları: 1 Neyin sayısı, 2 Ad, 3 Çubuk, 4 Sayı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Neyin sayısı.** Çubukların neyi saydığını söyler. Birim burada yazar.
2. **Ad.** Dar kapta çubuğun üstünde, geniş kapta solundadır.
3. **Çubuk.** En uzunu belirgin mor, kalanı daha sakin bir tondadır.
4. **Sayı.** Çubuğun ya da son karenin yanında yazar. Bu yüzden eksen ve ızgara gerekmez.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Çubuk | Varsayılan |
| --- | --- | --- |
| **md** | 20 px | Yetişkin |
| **lg** | 28 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Ölçek** | En büyük sayı bütün yeri kaplar. `max` verilirse çubuklar ona göre uzar. |
| **Sayılan kareler** | `marks="count"` her işi küçük bir kareyle gösterir. Boş kareler ölçeği söyler. Beşinciden sonra aralık açılır, göz beşerli sayar. |
| **Ne zaman kare** | On ve altındaki tam sayılarda. Ölçek ondan büyükse ya da sayı kesirliyse satır yine çubukla çizilir. |
| **Amblemli çizim** | `marks="emblem"` kare yerine markanın amblemini basar. Amblem imzadır, sayı birimi değildir. Yeni ekranda `count` seçilir. |
| **Basılan satır** | `selected` verilince satırın tamamı bir butondur. Seçili satırın zemini ve kalın yazısı onu ayırır, koyu çubuk da ona geçer. |
| **Ayrıntı** | Yandaki kartta duruyorsa biri hep seçilidir. Yanda yer yoksa `detail` ayrıntıyı satırın altında açar, yeniden basınca kapanır. |
| **Eşitlik** | En büyük sayı iki satırda varsa ikisi de koyu olur. |
| **Boş hâl** | Satır yoksa “The bars start after the first lesson.” yazar. Sıfır olan satırda çubuk çizilmez, yalnızca 0 yazar. |
| **Küçük değer** | Sıfırdan büyük en küçük sayının çubuğu 8 px olur. Sıfırla karışmaz. |
| **Sıra** | Satırlar verildiği sırada çizilir. Çoktan aza sıralamak uygulamanın işidir. |
| **Uzun ad** | Alt satıra iner, kesilmez. Çubuklar yine aynı yerden başlar ve aynı ölçekte kalır. |
| **Boylar** | `md` kartın içindir. `lg` çubukları ve aralarını büyütür, sayfanın ana raporunda kullanılır. |
| **Dar kap** | Çubuklar kapla kısalır, oranları korunur. Kareler birlikte küçülür. Sayı bölünmez. |
| **Geniş kap** | 480 px’ten sonra ad 200 px’lik sütunda, çubuk hemen yanında durur. Kap genişledikçe yalnızca çubuk uzar. |
| **Hata hâli** | Yoktur. Sayılar gelemezse çubukların yerine `Alert` konur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **İlk açılışta** | Çubuklar 60 ms arayla soldan kayarak bir kez uzar. Azaltılmış harekette yerinde belirir. | `motion.progress` `motion.fade` `delay.bar` |
| **`marks` ile açılışta** | Kareler ya da amblemler soldan sağa birer birer gelir. | `motion.place` `motion.fade` `delay.bar` |
| **Satır açılınca** | Ayrıntı yerinde belirir, yükseklik canlanmaz. Üstünde kapanan satır basılanı yerinden oynatmaz. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="report-bars.css" %}
```css
/* İlk açılışta */
.report-bars {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* marks ile açılışta */
.report-bars {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Satır açılınca */
.report-bars {
  animation: tg-fade var(--tg-motion-fade) backwards;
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

{% code title="Sırayla gelme" %}
```css
.segments {
  display: flex;
  gap: var(--tg-space-xs);
}

.segment {
  inline-size: var(--tg-size-icon-md);
  aspect-ratio: 3 / 4;
  border-radius: 50%;
  background-color: var(--tg-fill-progress-full);
  animation: segment-land var(--tg-motion-place) both;

  /* Her parmak bir öncekinden biraz sonra basar. */
  animation-delay: calc(var(--segment) * var(--tg-delay-segment));
}

@keyframes segment-land {
  from {
    opacity: 0;
    transform: translateY(calc(var(--tg-offset-enter) * -1)) scale(var(--tg-scale-lifted));
  }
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

// İlk açılışta
<Animated.View style={animate([fade, t.motion.fade])} />

// marks ile açılışta
<Animated.View style={animate([fade, t.motion.fade])} />

// Satır açılınca
<Animated.View style={animate([fade, t.motion.fade])} />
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

{% code title="Sırayla gelme" %}
```tsx
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { animate, fade, useTokens, type Keyframes } from '@tofygo/react-native';

export default function Toes() {
  const t = useTokens();
  const land: Keyframes = {
    from: { transform: [{ translateY: -t.offset.enter }, { scale: t.scale.lifted }] },
    to: { transform: [{ translateY: 0 }, { scale: 1 }] },
  };

  return (
    <View style={{ flexDirection: 'row', gap: t.space.xs }}>
      {[0, 1, 2, 3].map((segment) => {
        // Her parmak bir öncekinden biraz sonra basar.
        const delay = segment * t.delay.segment;
        return (
          <Animated.View
            key={segment}
            style={[
              { width: t.size.icon.md, aspectRatio: 3 / 4, borderRadius: t.radius.full, backgroundColor: t.fill.progress.full },
              animate([land, t.motion.place, { delay }], [fade, t.motion.fade, { delay }]),
            ]}
          />
        );
      })}
    </View>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık sayılan şeyi ve kimin olduğunu söyler.
- Sayı kısa yazılır: "25 min". Kayıp ve yüzde düşüşü yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Minutes this week, Deniz* | *Performance* |
| Yetişkin | *Question types to look at again, Class 4B* | *Weakest areas* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Minutes this week, table
>
> Reading, 25 min
>
> Words in context, 5, toggle button, pressed
>
> Main idea, 3, button, collapsed

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Basılan satırlar arasında gezer. Basılmayan çubuklarda durmaz. |
| <kbd>Enter ya da Boşluk</kbd> | Satırı seçer ya da ayrıntısını açar. |

- Yalnızca okunan çubuklar web'de gerçek bir tablodur: ekran okuyucu satır satır gezer. Çubuklar ve kareler süstür, okunmaz.
- Basılan satırlar bir listedir. Her biri adını ve sayısını birlikte söyler.
- iOS ve Android'de her satır tek seferde okunur.
- Renk tek işaret değildir: çubuğun boyu ve yanındaki sayı aynı şeyi söyler. Seçili satır zemini ve kalın yazısıyla da ayrılır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ReportBarsExample.tsx" %}
```tsx
import { Card, ReportBars } from '@tofygo/react';

const minutes = { Reading: 25, Listening: 40, Speaking: 10, Writing: 0 };

export default function Example() {
  const items = Object.entries(minutes)
    .map(([label, value]) => ({ id: label, label, value, valueLabel: `${value} min` }))
    .sort((a, b) => b.value - a.value);
  return (
    <Card>
      <ReportBars caption="Minutes this week, Deniz" items={items} />
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ReportBarsExample.tsx" %}
```tsx
import { Card, ReportBars } from '@tofygo/react-native';

const minutes = { Reading: 25, Listening: 40, Speaking: 10, Writing: 0 };

export default function Example() {
  const items = Object.entries(minutes)
    .map(([label, value]) => ({ id: label, label, value, valueLabel: `${value} min` }))
    .sort((a, b) => b.value - a.value);
  return (
    <Card>
      <ReportBars caption="Minutes this week, Deniz" items={items} />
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
| `caption` (zorunlu) | `string` |  | Neyin sayısı: "Minutes this week". |
| `items` (zorunlu) | `readonly { id: string; label: string; value: number; valueLabel?: string \| undefined }[]` |  | Çubuklar: kimlik, ad ve değer. |
| `max` | `number` |  | Çubukların ölçeği. Verilmezse en büyük değer. |
| `marks` | `'bar' \| 'count'` | `'bar'` | Sayının çizimi. `count`: her biri küçük bir kare, bir bakışta sayılır. `emblem`: her biri bir amblem. Ölçek ondan büyükse ya da sayı kesirliyse yine çubuk çizilir. `emblem` eskidir, yerine `count` yazın. |
| `selected` | `string \| null` |  | Seçili satırın kimliği, yoksa `null`. Verilirse satırlar basılır. |
| `onSelectedChange` | `(id: string \| null) => void` |  | Satıra basılınca kimliğiyle çalışır. `detail` varken açık satıra yeniden basınca `null` verir. |
| `detail` | `(id: string) => ReactNode` |  | Seçili satırın hemen altında açılan parça. Ayrıntı yandaki kartta duruyorsa verilmez. |
| `loading` | `boolean` |  | Veri beklenirken `true`. Yeri baştan ayrılır, sayfa zıplamaz. |
| `emptyText` | `string` |  | Veri yokken görünen cümle. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>ReportBars okur: 39 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `report-bars.bar.md` | 20 px | `ref.size.20` |
| `report-bars.bar.lg` | 28 px | `ref.size.28` |
| `report-bars.bar-radius.md` | 8 px | `radius.mark` |
| `report-bars.bar-radius.lg` | 12 px | `radius.control.xs` |
| `report-bars.caption` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `report-bars.caption-gap` | 16 px | `space.sm` |
| `report-bars.count.empty` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `report-bars.count.five` | 8 px | `ref.size.8` |
| `report-bars.count.full` | açık `#8350da`, koyu `#b596e9` | `chart.first` |
| `report-bars.count.gap` | 4 px | `ref.size.4` |
| `report-bars.count.radius.md` | 4 px | `radius.inline` |
| `report-bars.count.radius.lg` | 8 px | `radius.mark` |
| `report-bars.count.size.md` | 20 px | `ref.size.20` |
| `report-bars.count.size.lg` | 28 px | `ref.size.28` |
| `report-bars.fill.first` | açık `#8350da`, koyu `#b596e9` | `chart.first` |
| `report-bars.fill.rest` | açık `#9c86cc`, koyu `#876eba` | `chart.rest` |
| `report-bars.label` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |
| `report-bars.label-gap` | 4 px | `inner.xs` |
| `report-bars.least` | 8 px | `ref.size.8` |
| `report-bars.name` | 200 px | `ref.size.200` |
| `report-bars.press.bleed` | 12 px | `ref.size.12` |
| `report-bars.press.border` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `report-bars.press.detail` | 16 px | `space.sm` |
| `report-bars.press.gap` | 8 px | `offset.touch` |
| `report-bars.press.padding` | 12 px | `ref.size.12` |
| `report-bars.press.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `report-bars.press.radius` | 16 px | `radius.inner` |
| `report-bars.press.selected` | açık `#efe8fb`, koyu `#4a3175` | `surface.selected` |
| `report-bars.press.selected-pressed` | açık `#e3ddfc`, koyu `#3a2462` | `surface.selected-pressed` |
| `report-bars.print.empty` | açık `#d7cbf7`, koyu `#5b4386` | `fill.progress.empty` |
| `report-bars.print.full` | açık `#8350da`, koyu `#b596e9` | `fill.progress.full` |
| `report-bars.print.gap` | 4 px | `inner.xs` |
| `report-bars.print.size.md` | 24 px | `ref.size.24` |
| `report-bars.print.size.lg` | 32 px | `ref.size.32` |
| `report-bars.print.value-gap` | 12 px | `inner.md` |
| `report-bars.row-gap.md` | 16 px | `space.sm` |
| `report-bars.row-gap.lg` | 20 px | `inner.xl` |
| `report-bars.space` | 16 px | `space.sm` |
| `report-bars.value` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.bar` `line-width.control` `line-width.selected` `motion.fade` `motion.place` `motion.progress` `size.touch` `text.default` `text.soft`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ReportCard</strong></td><td>Ebeveyne ya da öğretmene bir konuyu anlatan ve yapılacak tek işle biten rapor kartı.</td><td><a href="report-card.md">report-card.md</a></td><td></td></tr><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="skill-progress.md">skill-progress.md</a></td><td></td></tr><tr><td><strong>ProgressBar</strong></td><td>Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.</td><td><a href="progress-bar.md">progress-bar.md</a></td><td></td></tr><tr><td><strong>DescriptionList</strong></td><td>Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer.</td><td><a href="description-list.md">description-list.md</a></td><td></td></tr></tbody></table>
