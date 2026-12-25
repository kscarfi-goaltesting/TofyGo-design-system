---
description: "Ebeveyne ya da öğretmene bir konuyu anlatan ve yapılacak tek işle biten rapor kartı."
icon: chart-simple
tone: notice
keywords:
  - "ReportCard"
  - "rapor kartı özet"
  - "Rapor"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ReportCard

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Rapor](grup-rapor.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=report-card--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=report-card--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/report-card--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bir çocuğun haftasını ebeveyne anlatırken.
- Sınıfın neye yeniden bakacağını öğretmene gösterirken.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Yalnızca ad ve değerler sıralanıyorsa: [DescriptionList](description-list.md)
- Çocuğun gördüğü bir ekransa: [PassportPage](passport-page.md)
- Satırlar sütun sütun okunuyorsa: [Table](table.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-card/one-step-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-card/one-step-yap.png" alt="Yap: Yapılacak iş tek ve belli."></picture></figure>

{% hint style="success" %}
**Yap.** Yapılacak iş tek ve belli.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-card/one-step-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-card/one-step-yapma.png" alt="Yapma: Üç öneri birden var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Üç öneri birden var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ebeveyn raporu ayakta okur. Üç öneriden hiçbiri yapılmaz, bir tanesi yapılır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-card/no-loss-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-card/no-loss-yap.png" alt="Yap: Neyin öğrenildiği yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Neyin öğrenildiği yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-card/no-loss-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-card/no-loss-yapma.png" alt="Yapma: Yüzde kaç düştüğü yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yüzde kaç düştüğü yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Düşüş haberi evde baskıya döner. Yaptığı işin adı ise konuşulacak bir şey verir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-card/no-compare-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-card/no-compare-yap.png" alt="Yap: Kart yalnızca bir çocuğu anlatıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Kart yalnızca bir çocuğu anlatıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-card/no-compare-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-card/no-compare-yapma.png" alt="Yapma: Çocuk sınıfla karşılaştırılıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Çocuk sınıfla karşılaştırılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Her çocuk ayrı yerden başlar. Sıralama ne öğrendiğini anlatmaz, yalnızca üzer.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/report-card/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/report-card/parcalar.png" alt="ReportCard bileşeninin numaralı parçaları: 1 Başlık, 2 Özet, 3 İçerik, 4 Yapılacak iş"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Başlık.** Kimin ya da neyin raporu olduğunu söyler.
2. **Özet.** Ne öğrenildiği, bir cümle. Rakamlardan önce okunur.
3. **İçerik.** Çubuklar, beceri patisi ya da kısa bir liste. Kartta bir tane olur.
4. **Yapılacak iş.** Kartın sonudur. Tek cümle ve isterse tek buton.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Köşe | İç boşluk | Varsayılan |
| --- | --- | --- | --- |
| **md** | 24 px | 24 px | Yetişkin |
| **lg** | 24 px | 32 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boylar** | `md` yan yana duran kartlar içindir. `lg` sayfanın ana raporudur, başlığı ve iç boşluğu büyüktür. |
| **Dar kap** | Buton yazısını bölmeden cümlenin yanına sığıyorsa orada durur. Sığmıyorsa alt satıra iner. |
| **Buton** | Sayfada tek rapor kartı varsa butonu ana butondur. Yan yana birkaç kart varsa yalnızca birinde buton olur. |
| **Yan yana kartlar** | Boyları eşitlenirse yapılacak işler hep en altta, aynı hizada kalır. |
| **Yüklenirken** | Başlık yazar; özetin, içeriğin ve yapılacak işin yerini sabit çizgiler tutar. İçerik uzunsa kart veri gelince uzar. |
| **Boş hâl** | Özet ve içerik verilmezse raporun ne zaman başlayacağı yazar. Yapılacak iş yine görünür. |
| **Uzun metin** | Başlık, özet ve yapılacak iş alt satıra iner. Kart uzar, hiçbir şey kesilmez. |
| **Hata hâli** | Kartın hata hâli yoktur. Rapor gelemezse kartın içine `Alert` konur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **İlk görünüşte** | Çubuklar ya da izler 60 ms arayla bir kez dolar. Sayılar baştan yazılıdır, saymaz. | `motion.progress` `delay.bar` |
| **Rapor yüklenince** | Özet, içerik ve yapılacak iş belirir, yer tutucu üstlerinden solar. Başlık yerinden oynamaz. | `motion.fade` `motion.close` |

{% tabs %}

{% tab title="React" %}

{% code title="report-card.css" %}
```css
/* Rapor yüklenince */
.report-card[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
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
import { transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Rapor yüklenince
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>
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

- Özet yapılan işi anlatır, çocuğu övmez ya da yermez.
- Yapılacak iş ne olduğunu ve ne kadar süreceğini söyler.
- "Behind", "dropped", "weak" ve düşüş yüzdesi yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Deniz can now follow a short talk about a city.* | *Deniz’s score dropped by 12% this week.* |
| Yetişkin | *Speaking with one word at a time, 10 minutes.* | *Deniz should practise more.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Deniz’s week, article
>
> Deniz’s week, heading level 2
>
> Next step, Speaking with one word at a time, 10 minutes.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Varsa kartın butonuna gelir. Kartın kendisi basılmaz. |

- Başlık ikinci düzeydir: sayfanın kendi başlığı birinci düzey olur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ReportCardExample.tsx" %}
```tsx
import { Button, ReportBars, ReportCard } from '@tofygo/react';

const minutes = [
  { id: 'reading', label: 'Reading', value: 25, valueLabel: '25 min' },
  { id: 'listening', label: 'Listening', value: 40, valueLabel: '40 min' },
  { id: 'speaking', label: 'Speaking', value: 10, valueLabel: '10 min' },
];

export default function Example({ loading, onOpenLesson }: { loading?: boolean; onOpenLesson?: () => void }) {
  return (
    <ReportCard
      title="Deniz’s week"
      summary="Deniz can now follow a short talk about a city."
      nextStep="Speaking with one word at a time, 10 minutes."
      action={
        <Button size="md" onPress={onOpenLesson}>
          Open lesson
        </Button>
      }
      loading={loading}
    >
      <ReportBars caption="Minutes this week" items={minutes} />
    </ReportCard>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ReportCardExample.tsx" %}
```tsx
import { Button, ReportBars, ReportCard } from '@tofygo/react-native';

const minutes = [
  { id: 'reading', label: 'Reading', value: 25, valueLabel: '25 min' },
  { id: 'listening', label: 'Listening', value: 40, valueLabel: '40 min' },
  { id: 'speaking', label: 'Speaking', value: 10, valueLabel: '10 min' },
];

export default function Example({ loading, onOpenLesson }: { loading?: boolean; onOpenLesson?: () => void }) {
  return (
    <ReportCard
      title="Deniz’s week"
      summary="Deniz can now follow a short talk about a city."
      nextStep="Speaking with one word at a time, 10 minutes."
      action={
        <Button size="md" onPress={onOpenLesson}>
          Open lesson
        </Button>
      }
      loading={loading}
    >
      <ReportBars caption="Minutes this week" items={minutes} />
    </ReportCard>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `title` (zorunlu) | `string` |  | Kimin neyi: "Deniz’s week". Kartın başlığı olur, ekran okuyucu kartı bununla söyler. |
| `nextStep` (zorunlu) | `string` |  | Yapılacak tek iş: "Next lesson: listening, 10 minutes." |
| `summary` | `string` |  | Ne öğrenildiği, bir cümle. |
| `children` | `ReactNode` |  | ReportBars, SkillProgress ya da liste. |
| `action` | `ReactNode` |  | O işi başlatan buton. |
| `loading` | `boolean` |  | Veri beklenirken `true`. Başlık yazar; özetin, içeriğin ve yapılacak işin yerini çizgiler tutar. |
| `emptyText` | `string` |  | Bilgi yokken görünen cümle. Verilirse `children` yerine yazılır. |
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

<summary>ReportCard okur: 16 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `card.basis` | 280 px | `ref.size.280` |
| `report-card.fill` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `report-card.gap` | 24 px | `space.md` |
| `report-card.next.fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `report-card.next.gap` | 16 px | `space.sm` |
| `report-card.next.name` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `report-card.next.padding` | 16 px | `space.sm` |
| `report-card.next.radius` | 16 px | `radius.inner` |
| `report-card.next.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-neutral` |
| `report-card.next.text-basis` | 240 px | `ref.size.240` |
| `report-card.next.text-gap` | 4 px | `inner.xs` |
| `report-card.next.type` | Atkinson Hyperlegible Next 700, 18/1.5 | `type.body-strong` |
| `report-card.padding.md` | 24 px | `space.md` |
| `report-card.padding.lg` | 32 px | `space.lg` |
| `report-card.radius` | 24 px | `radius.card` |
| `report-card.text-gap` | 8 px | `space.xs` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `measure` `motion.fade`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ReportBars</strong></td><td>Birkaç sayıyı yan yana koyup en büyüğünü öne çıkaran yatay çubuklar.</td><td><a href="report-bars.md">report-bars.md</a></td><td></td></tr><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="skill-progress.md">skill-progress.md</a></td><td></td></tr><tr><td><strong>ActivityRow</strong></td><td>Yapılmış tek bir işin satırı: ne, ne zaman ve sonucu kelimeyle.</td><td><a href="activity-row.md">activity-row.md</a></td><td></td></tr><tr><td><strong>DescriptionList</strong></td><td>Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer.</td><td><a href="description-list.md">description-list.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr></tbody></table>
