---
description: "Bu haftanın yedi gününü damgalarla, bugüne kadarki toplam günü yazıyla gösterir."
icon: passport
tone: finale
keywords:
  - "VisitedDays"
  - "gelinen günler haftanın günleri"
  - "days week activity calendar streak"
  - "Yolculuk"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# VisitedDays

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yolculuk](grup-yolculuk.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 4 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/visited-days--belge) |

## Ne zaman kullanılır

- Pasaportun ya da ana ekranın üstünde.
- Gün bitince o günün damgası gösterilirken.
- Ebeveyn haftanın kaç gününde ders yapıldığını görecekse.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=visited-days--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=visited-days--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Tarih seçtirilecekse: [Calendar](calendar.md)
- Şehrin ilerlemesi gösterilecekse: [SkillProgress](skill-progress.md)
- Toplanan ödül gösterilecekse: [InkCounter](ink-counter.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visited-days/total-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visited-days/total-yap.png" alt="Doğru: Toplam gün yazılır."></picture></figure>

{% hint style="success" %}
**Doğru.** Toplam gün yazılır.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visited-days/total-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visited-days/total-yapma.png" alt="Yanlış: &quot;3 day streak&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** "3 day streak" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Zincir bir gün atlayınca sıfırlanır. Hastalanan çocuk emeğini kaybetmemeli.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visited-days/quiet-gap-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visited-days/quiet-gap-yap.png" alt="Doğru: Gelinmeyen gün soluk kalır."></picture></figure>

{% hint style="success" %}
**Doğru.** Gelinmeyen gün soluk kalır.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visited-days/quiet-gap-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visited-days/quiet-gap-yapma.png" alt="Yanlış: Altında &quot;You missed Tuesday&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Altında "You missed Tuesday" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Boş gün bir hata değildir. Çocuğa hatırlatılmaz, ebeveyne de şikâyet edilmez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visited-days/first-task-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visited-days/first-task-yap.png" alt="Doğru: Bugünün damgası ilk görev bitince basılır."></picture></figure>

{% hint style="success" %}
**Doğru.** Bugünün damgası ilk görev bitince basılır.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visited-days/first-task-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visited-days/first-task-yapma.png" alt="Yanlış: Bugün gelinmiş ama damgası günün sonunu bekliyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Bugün gelinmiş ama damgası günün sonunu bekliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kısa bir gün de gündür. Çocuk geldiği anda karşılığını görür.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/visited-days/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/visited-days/parcalar.png" alt="VisitedDays bileşeninin numaralı parçaları: 1 Toplam, 2 Gün, 3 Bugün"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Toplam.** Yolda geçen gün sayısı. Arada boşluk olması sayıyı değiştirmez.
2. **Gün.** Gelinen gün dolu bir damgadır ve tik taşır, öbür günler soluktur. Pazartesiyle başlar.
3. **Bugün.** Adı kalındır. Damgası basılana kadar kesik çizgiyle bekler.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yer | Varsayılan |
| --- | --- | --- |
| **md** | 40 px | Her ekranda |
| **lg** | 56 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Hafta** | Pazartesiden pazara yedi gün. Yeni haftada damgalar baştan başlar, toplam kalır. |
| **Toplam verilmezse** | `days` içindeki farklı günler sayılır. |
| **Dar kap** | Yedi yer birlikte daralır, adlar birbirine değmez. Çok büyük yazıda hafta iki satıra iner: dört gün, üç gün. |
| **Boş hâl** | Hiç gün yokken “Ready for day one.” yazar. |
| **Uzun metin** | Toplam cümlesi alt satıra iner. Gün adları birkaç harftir, bölünmez. |
| **Hata hâli** | Yoktur: gelinmeyen gün boş kalır, eksik diye işaretlenmez. Seri ve ceza yoktur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Günün ilk görevi bitince** | Bugünün damgası büyükten iner ve kesik çizginin üstüne basılır. Öbür günler kıpırdamaz. | `motion.place` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="visited-days.css" %}
```css
/* Günün ilk görevi bitince */
.visited-days__mark {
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
import { animate, fade, settleFrom, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Günün ilk görevi bitince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- "Streak", "chain" ve "missed" yazılmaz.
- Sayı toplam gündür.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *23 days on the road* | *Don’t break your streak!* |
| Yetişkin | *3 days this week* | *Missed 4 days* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> 23 days on the road
>
> This week, list, 7 items
>
> Monday, visited
>
> Tuesday
>
> Thursday, today, visited

- Gelinmeyen günde yalnızca günün adı okunur.
- Gelinen günün damgası tiklidir: gri tonda da ayrılır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="VisitedDaysExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, Stack, today, VisitedDays, type DayString } from '@tofygo/react';

export default function Example() {
  const day = today();
  const [days, setDays] = useState<DayString[]>([]);
  return (
    <Card>
      <Stack gap="lg" align="stretch">
        <VisitedDays days={days} today={day} size="lg" />
        <Button onPress={() => setDays([...days, day])}>Finish a task</Button>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="VisitedDaysExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, Stack, today, VisitedDays, type DayString } from '@tofygo/react-native';

export default function Example() {
  const day = today();
  const [days, setDays] = useState<DayString[]>([]);
  return (
    <Card>
      <Stack gap="lg" align="stretch">
        <VisitedDays days={days} today={day} size="lg" />
        <Button onPress={() => setDays([...days, day])}>Finish a task</Button>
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
| `days` (zorunlu) | `readonly DayString[]` |  | Gelinen günler, `2026-12-23` biçiminde. |
| `today` (zorunlu) | `DayString` |  | Hangi haftanın çizileceğini belirler, o gün işaretli durur: `2026-12-23`. |
| `total` | `number` |  | Bugüne kadarki toplam gün. Verilmezse `days` sayılır. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

<summary>VisitedDays okur: 8 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `visited-days.empty` | açık `#d7cbf7`, koyu `#5b4386` | `fill.progress.empty` |
| `visited-days.full` | açık `#8350da`, koyu `#b596e9` | `fill.progress.full` |
| `visited-days.gap` | 4 px | `inner.xs` |
| `visited-days.on-full` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `visited-days.spot.md` | 40 px | `ref.size.40` |
| `visited-days.spot.lg` | 56 px | `ref.size.56` |
| `visited-days.text-gap` | 8 px | `space.xs` |
| `visited-days.today` | açık `#8066b4`, koyu `#9c86cc` | `border.placeholder` |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.fade` `motion.place` `space.sm` `text.default` `text.soft` `tilt.stamp` `type.body-strong` `type.helper` `type.helper-strong`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>DayDone</strong></td><td>Günün işi bitince gelen, uygulamayı kapatmayı güzel bir son yapan gece ekranı.</td><td><a href="day-done.md">day-done.md</a></td><td></td></tr><tr><td><strong>PassportPage</strong></td><td>Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri.</td><td><a href="passport-page.md">passport-page.md</a></td><td></td></tr><tr><td><strong>InkCounter</strong></td><td>Çocuğun görevlerden topladığı mürekkep damlalarını sayar.</td><td><a href="ink-counter.md">ink-counter.md</a></td><td></td></tr><tr><td><strong>ReportBars</strong></td><td>Birkaç sayıyı yan yana koyup en büyüğünü öne çıkaran yatay çubuklar.</td><td><a href="report-bars.md">report-bars.md</a></td><td></td></tr></tbody></table>
