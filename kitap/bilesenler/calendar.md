---
description: "Ayın günlerini gösterir ve bir gün seçtirir."
icon: pen-to-square
tone: calm
keywords:
  - "Calendar"
  - "takvim ay gün"
  - "date month day picker"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Calendar

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin | [Storybook'ta 5 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/calendar--belge) |

## Ne zaman kullanılır

- Gün, haftadaki yeriyle birlikte düşünülür: bir sonraki salı, ayın ilk haftası.
- Bazı günler seçilemez ve hangileri olduğu baştan görülmelidir.
- Ekranda yer vardır ve takvim hep açık durur.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=calendar--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=calendar--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Formda tek bir tarih isteniyorsa: [DatePicker](date-picker.md)
- İki gün arasındaki aralık seçilecekse: [DateRangePicker](date-range-picker.md)
- Çocuğun yola çıktığı günler gösterilecekse: [VisitedDays](visited-days.md)
- Günün saati seçilecekse: [TimePicker](time-picker.md)
- "Bu hafta" ve "geçen hafta" gibi birkaç hazır seçenek yetiyorsa: [SegmentedControl](segmented-control.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/calendar/limits-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/calendar/limits-yap.png" alt="Doğru: Seçilebilecek günler `min` ve `max` ile verilmiş."></picture></figure>

{% hint style="success" %}
**Doğru.** Seçilebilecek günler `min` ve `max` ile verilmiş.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/calendar/limits-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/calendar/limits-yapma.png" alt="Yanlış: Her gün açık, uymayanı form sonradan söylüyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Her gün açık, uymayanı form sonradan söylüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kapalı gün baştan görülürse kimse boşuna seçip geri dönmez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/calendar/form-field-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/calendar/form-field-yap.png" alt="Doğru: Formda tek satırlık DatePicker duruyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Formda tek satırlık DatePicker duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/calendar/form-field-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/calendar/form-field-yapma.png" alt="Yanlış: Form satırının yerinde koca bir takvim açık."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Form satırının yerinde koca bir takvim açık.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Tarihi bilen kişi yazmak ister. Açık takvim öbür alanları ekranın dışına iter.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/calendar/clear-label-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/calendar/clear-label-yap.png" alt="Doğru: Ad, günün ne günü olduğunu söylüyor: &quot;Report day&quot;."></picture></figure>

{% hint style="success" %}
**Doğru.** Ad, günün ne günü olduğunu söylüyor: "Report day".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/calendar/clear-label-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/calendar/clear-label-yapma.png" alt="Yanlış: Ad yalnızca &quot;Date&quot;."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Ad yalnızca "Date".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu ızgaraya girerken bu adı söyler. "Date" hiçbir şey anlatmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/calendar/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/calendar/parcalar.png" alt="Calendar bileşeninin numaralı parçaları: 1 Ay ve yıl, 2 Oklar, 3 Hafta günü, 4 Seçili gün, 5 Bugün"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Ay ve yıl.** Gösterilen ay ve yıl, iki ayrı buton. Basınca seçenekleri günlerin yerinde açılır.
2. **Oklar.** Önceki ve sonraki ay. Sınıra gelince kapanır.
3. **Hafta günü.** Her sütunun başında durur. Hafta pazartesi başlar.
4. **Seçili gün.** Dolu Passport yastık.
5. **Bugün.** İnce bir çerçevesi ve sayının altında bir noktası vardır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Gün | Köşe | Yazı | Varsayılan |
| --- | --- | --- | --- | --- |
| **md** | 48 px | 16 px | 18 px | Yetişkin |
| **lg** | 56 px | 20 px | 18 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Ay ve yıl seçmek** | Ay adına basınca on iki ay, yıla basınca yıllar günlerin yerinde açılır. Seçince günlere dönülür. Takvimin boyu değişmez, sınırın dışındaki ay basılmaz. |
| **Dar kap** | Yedi gün 336 px ister. Kap 304 px olunca da sığar: kutular iki yandaki boşluğa en çok 16 px taşar. `lg` kutusu dar yerde `md` kadar küçülür. |
| **Daha dar kap** | Gün, ay ve yıl ayrı ayrı seçilir. Her sayının altında günün adı yazar. Yıl seçilince aya, ay seçilince güne geçilir. |
| **Telefonda** | Takvimi karta koymayın, doğrudan ekrana koyun. Kartın içine yedi gün sığmaz. |
| **Alttaki cümle** | Gün seçilemiyorsa nedeni yazar. Dar kapta seçilen günün tam adı da burada durur. |
| **Değer ne zaman değişir** | Yalnızca bir güne basınca. Ay ya da yıl değiştirmek takvimi çevirir, seçimi bozmaz. |
| **Kapalı günler** | `min` ve `max` dışındaki gün basılmaz. `isUnavailable` olan günün üstüne gelinir ve nedeni altta yazar. |
| **Boş hâl** | Gün seçilmemişse takvim bugünün ayında açılır. Bugün sınırın dışındaysa en yakın güne gider. |
| **Hafta** | Her dilde pazartesi başlar. |
| **Saat dilimi** | Gün `2026-12-23` yazısıyla taşınır. Başka ülkede açılınca bir gün kaymaz. |
| **Uzun metin** | Yoktur: gün sayıdır, ay adı tek satıra sığar. |
| **Büyük yazı** | Sayılar ve gün adları kutularına sığdıkları kadar büyür, üst üste binmez. Ay adı iki satıra inebilir. |
| **Hata hâli** | Yoktur: seçilemeyen gün basılmaz. Nedeni takvimin altında yazar. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Ay değişince** | Yeni ay gidilen yandan kayarak gelir. | `motion.open` `motion.fade` |
| **Ay ya da yıl listesi açılınca** | Günlerin yerinde belirir, butonun oku döner. | `motion.fade` `motion.toggle` |
| **Gün seçilince** | Passport zemin hemen dolar. | `motion.state` `motion.press-in` |
| **Azaltılmış harekette** | Ay kaymaz, yerinde belirir. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="calendar.css" %}
```css
/* Ay değişince */
.calendar__panel {
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: translateX(var(--tg-offset-enter));
  }
}

/* Ay ya da yıl listesi açılınca */
.calendar__knob {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-toggle);
}

.calendar__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Gün seçilince */
.calendar__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.calendar[data-selected] .calendar__fill {
  opacity: 1;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Ay değişince
<Animated.View style={animate([{ from: { transform: [{ translateX: t.offset.enter }] }, to: { transform: [{ translateX: 0 }] } }, t.motion.open], [fade, t.motion.fade])} />

// Ay ya da yıl listesi açılınca
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.toggle, 'transform'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />

// Gün seçilince
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Ad, günün ne günü olduğunu söyler.
- Ay ve gün adları uygulamanın dilinden gelir, elle yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Report day* | *Please select a date* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Report day, group
>
> Month: December, button, collapsed
>
> Year: 2026, button, collapsed
>
> Thursday, December 24, 2026, Today, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Önce oklara, aya ve yıla, sonra ızgarada tek güne gelir. |
| <kbd>Enter ya da Boşluk</kbd> <kbd>ay ya da yılda</kbd> | Seçenekleri açar, yeniden basınca kapatır. |
| <kbd>Ok tuşları</kbd> | Günden güne geçer. Geniş kapta ayın sonundan sonraki aya devam eder. |
| <kbd>Page Up ve Page Down</kbd> | Geniş kapta ayı değiştirir. Shift ile yılı değiştirir. |
| <kbd>Home ve End</kbd> | Geniş kapta ayın, dar kapta ızgaranın ilk ve son gününe gider. |
| <kbd>Enter ya da Boşluk</kbd> | Günü seçer. |

- "Bugün" kelimesi hücrede yazmaz, günün adında okunur.
- Her gün haftanın günüyle birlikte okunur.
- Native’de ok tuşu yoktur: okuyucu günleri sırayla gezer, çift dokununca seçer.
- Seçilemeyen günün üstü çizilidir; yalnızca renkle anlatılmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="CalendarExample.tsx" %}
```tsx
import { useState } from 'react';
import { Calendar, Heading, Stack, Text, formatDay } from '@tofygo/react';

export default function Example() {
  const [day, setDay] = useState('2026-12-17');
  return (
    <Stack>
      <Heading level={2} size="card">
        Next report
      </Heading>
      <Calendar label="Report day" value={day} onChange={setDay} min="2026-12-07" max="2027-03-31" />
      <Text>The report comes on {formatDay(day, 'en')}.</Text>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="CalendarExample.tsx" %}
```tsx
import { useState } from 'react';
import { Calendar, Heading, Stack, Text, formatDay } from '@tofygo/react-native';

export default function Example() {
  const [day, setDay] = useState('2026-12-17');
  return (
    <Stack>
      <Heading level={2} size="card">
        Next report
      </Heading>
      <Calendar label="Report day" value={day} onChange={setDay} min="2026-12-07" max="2027-03-31" />
      <Text>The report comes on {formatDay(day, 'en')}.</Text>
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
| `label` (zorunlu) | `string` |  | Takvimin adı: "Report day". |
| `value` | `DayString \| null` |  | `2026-12-23` biçiminde gün. Saat dilimi karışmaz. |
| `defaultValue` | `DayString \| null` |  | İlk seçili gün: `2026-12-23`. |
| `onChange` | `(value: DayString) => void` |  | Gün seçilince `2026-12-23` biçimiyle çalışır. |
| `min` | `DayString` |  | Seçilebilen ilk gün. |
| `max` | `DayString` |  | Seçilebilen son gün. |
| `isUnavailable` | `(day: DayString) => boolean` |  | Seçilemeyen günler. Neden seçilemediği ekranda yazar. |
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

<summary>Calendar okur: 33 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `calendar.day.md` | 48 px | `size.control.md` |
| `calendar.day.lg` | 56 px | `size.control.lg` |
| `calendar.dot` | 4 px | `ref.size.4` |
| `calendar.dot-beside` | 3 px | `ref.size.3` |
| `calendar.dot-gap` | 4 px | `ref.size.4` |
| `calendar.gap` | 8 px | `space.xs` |
| `calendar.inset` | 2 px | `ref.size.2` |
| `calendar.number-width` | 1.65 |  |
| `calendar.part` | Atkinson Hyperlegible Next 400, 16/1.2 | `type.field.sm` |
| `calendar.part-strong` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `calendar.pressed` | açık `#e3ddfc`, koyu `#5b4386` | `fill.neutral.pressed` |
| `calendar.radius.md` | 16 px | `radius.control.md` |
| `calendar.radius.lg` | 20 px | `radius.control.lg` |
| `calendar.section-gap` | 16 px | `space.sm` |
| `calendar.selected` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `calendar.slide` | 48 px | `ref.size.48` |
| `calendar.strong.md` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `calendar.strong.lg` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `calendar.switch.gap` | 4 px | `inner.xs` |
| `calendar.switch.height` | 40 px | `size.control.sm` |
| `calendar.switch.open` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `calendar.switch.padding` | 4 px | `inner.xs` |
| `calendar.switch.radius` | 14 px | `radius.control.sm` |
| `calendar.switch.type` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `calendar.text.default` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `calendar.text.disabled` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `calendar.text.selected` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `calendar.text.soft` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `calendar.today` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `calendar.type.md` | Atkinson Hyperlegible Next 400, 18/1.2 | `type.field.md` |
| `calendar.type.lg` | Atkinson Hyperlegible Next 400, 18/1.2 | `type.field.lg` |
| `calendar.weekday` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `calendar.weekday-width` | 2.2 |  |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.fade` `motion.open` `motion.toggle` `offset.focus` `radius.full` `size.icon.sm` `type.helper`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>DatePicker</strong></td><td>Formda bir gün: elle yazılır ya da takvimden seçilir.</td><td><a href="date-picker.md">date-picker.md</a></td><td></td></tr><tr><td><strong>TimePicker</strong></td><td>Günün bir saati: elle yazılır ya da listeden seçilir.</td><td><a href="time-picker.md">time-picker.md</a></td><td></td></tr><tr><td><strong>VisitedDays</strong></td><td>Bu haftanın yedi gününü damgalarla, bugüne kadarki toplam günü yazıyla gösterir.</td><td><a href="visited-days.md">visited-days.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr></tbody></table>
