---
description: "Formda bir gün: elle yazılır ya da takvimden seçilir."
icon: pen-to-square
tone: calm
keywords:
  - "DatePicker"
  - "tarih seçici tarih alanı takvim"
  - "date field birthday calendar input"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# DatePicker

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin | [Storybook'ta 5 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/date-picker--belge) |

## Ne zaman kullanılır

- Formda tek bir gün sorulur: rapor günü, ilk ders.
- Kişi tarihi ezbere bilebilir ya da takvime bakmak isteyebilir.
- Seçilebilecek günlerin bir sınırı vardır.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=date-picker--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=date-picker--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Takvim hep açık duracaksa: [Calendar](calendar.md)
- İki gün arasındaki aralık sorulacaksa: [DateRangePicker](date-range-picker.md)
- Günün saati sorulacaksa: [TimePicker](time-picker.md)
- "Bu hafta" ve "geçen hafta" gibi hazır seçenekler yetiyorsa: [SegmentedControl](segmented-control.md)
- Çocuğun gezdiği günler gösterilecekse: [VisitedDays](visited-days.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-picker/say-what-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-picker/say-what-yap.png" alt="Doğru: Ad ve açıklama günün neye yaradığını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Ad ve açıklama günün neye yaradığını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-picker/say-what-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-picker/say-what-yapma.png" alt="Yanlış: Ad yalnızca &quot;Date&quot;."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Ad yalnızca "Date".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Veli neyin tarihini verdiğini alanın çevresinden tahmin etmek zorunda kalmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-picker/say-limit-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-picker/say-limit-yap.png" alt="Doğru: Cümle hangi günden sonrasının olduğunu yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Cümle hangi günden sonrasının olduğunu yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-picker/say-limit-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-picker/say-limit-yapma.png" alt="Yanlış: Cümle yalnızca tarihin geçersiz olduğunu söylüyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Cümle yalnızca tarihin geçersiz olduğunu söylüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sınırı görmeyen kişi günleri tek tek dener.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-picker/few-choices-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-picker/few-choices-yap.png" alt="Doğru: İki hafta arasında parçalı seçim var."></picture></figure>

{% hint style="success" %}
**Doğru.** İki hafta arasında parçalı seçim var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-picker/few-choices-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-picker/few-choices-yapma.png" alt="Yanlış: Hafta seçmek için takvim açılıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Hafta seçmek için takvim açılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İki seçenek için ay ızgarası açmak üç dokunuş fazladır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-picker/no-text-field-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-picker/no-text-field-yap.png" alt="Doğru: Tarih kendi alanında duruyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Tarih kendi alanında duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-picker/no-text-field-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-picker/no-text-field-yapma.png" alt="Yanlış: Tarih düz yazı alanına yazılıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Tarih düz yazı alanına yazılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Düz yazıda "4 Jan" yazılır ve hangi yıl olduğu bilinmez.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-picker/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-picker/parcalar.png" alt="DatePicker bileşeninin numaralı parçaları: 1 Ad, 2 Alan, 3 Takvim butonu, 4 Takvim, 5 Sil"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Ad.** Günün ne günü olduğunu söyler.
2. **Alan.** Tarih buraya yazılır. Boşken yazılacak biçimi gösterir.
3. **Takvim butonu.** Takvimi açar.
4. **Takvim.** Gün seçilince kapanır.
5. **Sil.** Yalnızca boş bırakılabilen alanda.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **xs** | 32 px | 12 px | 8 px | 16 px |  |
| **sm** | 40 px | 14 px | 12 px | 16 px |  |
| **md** | 48 px | 16 px | 16 px | 18 px | Yetişkin |
| **lg** | 56 px | 16 px | 16 px | 18 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Yazınca** | Alan yazarken susar. Alandan çıkınca ya da Enter ile okur. "12232026" da okunur. |
| **Hata hâli** | Okunamayan yazı silinmez, yerinde kalır. Altında ne yazılacağı söylenir ve uygulamaya `null` gider. |
| **Form** | Okunamayan tarihle form gönderilmez. Tarayıcı altta yazan cümleyi söyler ve odağı alana getirir. |
| **Dil** | Türkçede gün önce yazılır: 23.12.2026. İngilizcede ay önce yazılır: 12/23/2026. |
| **Dar pencere** | Takvim alttan gelen panelde açılır. Haftanın yedi günü 360 px telefonda da yan yanadır. 336 px altında gün, ay ve yıl ayrı seçilir. |
| **Sınırlar** | `min` ve `max` hem yazılan tarihte hem takvimde geçerlidir. |
| **Genişlik** | Telefonda öbür alanlarla aynı yerde biter. 480 px’ten geniş kapta en çok 280 px olur: tarih kısadır, uzun alan başka bir şey bekletir. |
| **Alçak ekran** | Yatay telefonda takvimin tamamı sığmaz. Panel seçili günü, seçim yoksa bugünü göstererek açılır. |
| **Çocuk bilgisi** | Çocuğun doğum tarihi çocuktan istenmez. |
| **Uzun metin** | Yazılan tarih kısadır, tek satırda kalır. Etiket ve mesaj alt satıra iner. |
| **Boş hâl** | Alanda örnek biçim görünür: MM/DD/YYYY. Uygulamaya `null` gider. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Takvim açılınca** | Panel alandan büyüyerek açılır. Dar pencerede alttan gelir. | `motion.open` `motion.sheet` `motion.fade` |
| **Gün seçilince** | Panel geldiği yere döner, odak butonda kalır. | `motion.close` |
| **Azaltılmış harekette** | Panel yerinde belirir. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="date-picker.css" %}
```css
/* Takvim açılınca */
.date-picker__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.date-picker__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}

/* Gün seçilince */
.date-picker[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}
```
{% endcode %}

{% code title="Alttan gelen panel" %}
```css
.panel {
  inset-block: auto 0;
  inline-size: 100%;
  max-inline-size: none;
  margin: 0;
  padding: var(--tg-space-lg) var(--tg-space-md);
  border: 0;
  border-radius: var(--tg-radius-card) var(--tg-radius-card) 0 0;
  background-color: var(--tg-surface-overlay);
  color: var(--tg-text-default);
  opacity: 0;
  transform: translateY(100%);

  /* Kapanırken: yerinden kalkar gibi hızla iner. */
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close),
    display var(--tg-motion-close) allow-discrete,
    overlay var(--tg-motion-close) allow-discrete;
}

.panel[open] {
  opacity: 1;
  transform: none;

  /* Açılırken: alttan akar. */
  transition:
    transform var(--tg-motion-sheet),
    opacity var(--tg-motion-fade),
    display var(--tg-motion-sheet) allow-discrete,
    overlay var(--tg-motion-sheet) allow-discrete;

  @starting-style {
    opacity: 0;
    transform: translateY(100%);
  }
}

.panel::backdrop {
  background-color: var(--tg-scrim);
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

// Takvim açılınca
<Animated.View
  style={[
    { transformOrigin: origin, opacity: open ? 1 : 0, transform: [{ scale: open ? 1 : t.overlay.scale }] },
    transitions([open ? t.motion.open : t.motion.close, 'transform'], [t.motion.fade, 'opacity']),
  ]}
/>

// Gün seçilince
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>
```
{% endcode %}

{% code title="Alttan gelen panel" %}
```tsx
import { useState } from 'react';
import { Modal, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Button, Stack, Text, animate, slideUp, useTokens } from '@tofygo/react-native';

export default function Panel() {
  const t = useTokens();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="secondary" onPress={() => setOpen(true)}>
        Open
      </Button>
      <Modal visible={open} transparent onRequestClose={() => setOpen(false)}>
        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: t.scrim }}>
          <Animated.View
            style={[
              { padding: t.space.lg, borderTopLeftRadius: t.radius.card, borderTopRightRadius: t.radius.card, backgroundColor: t.surface.overlay },
              // Alttan akar.
              animate([slideUp, t.motion.sheet]),
            ]}
          >
            <Stack gap="md">
              <Text size="question">Next stop: London</Text>
              <Button onPress={() => setOpen(false)}>Close</Button>
            </Stack>
          </Animated.View>
        </View>
      </Modal>
    </>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Ad, günün ne günü olduğunu söyler.
- Biçimi ada yazma, alan zaten gösterir.
- Sonuç cümlesi hangi günün seçilebileceğini söyler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Report day* | *Date (MM/DD/YYYY)* |
| Yetişkin | *Choose January 4, 2027 or later.* | *Invalid date.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Report day, edit text, 12/17/2026
>
> Open the calendar: Report day, button
>
> Choose January 4, 2027 or later.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Önce alana, sonra takvim butonuna gelir. |
| <kbd>Enter</kbd> | Alanda yazılanı okur, butonda takvimi açar. |
| <kbd>Alt ve aşağı ok</kbd> | Alandayken takvimi açar. Odak seçili güne geçer. |
| <kbd>Esc</kbd> | Takvimi kapatır, odak butona döner. |

- Takvime hiç girmeden yalnızca yazarak da doldurulur.
- Web ve native aynı alanı ve aynı takvimi çizer. Klavye kısayolları yalnızca web içindir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="DatePickerExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, DatePicker, Stack } from '@tofygo/react';

export default function Example() {
  const [day, setDay] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const change = (next: string | null) => {
    setDay(next);
    setSaved(false);
  };
  return (
    <Card>
      <Stack gap="md">
        <DatePicker
          label="Report day"
          description="We send the first report on this day."
          min="2026-12-24"
          max="2027-06-30"
          value={day}
          onChange={change}
          status={saved ? 'correct' : 'default'}
          message={saved ? 'The report day is saved.' : undefined}
        />
        <Button disabled={day === null} onPress={() => setSaved(true)}>
          Save
        </Button>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="DatePickerExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, DatePicker, Stack } from '@tofygo/react-native';

export default function Example() {
  const [day, setDay] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const change = (next: string | null) => {
    setDay(next);
    setSaved(false);
  };
  return (
    <Card>
      <Stack gap="md">
        <DatePicker
          label="Report day"
          description="We send the first report on this day."
          min="2026-12-24"
          max="2027-06-30"
          value={day}
          onChange={change}
          status={saved ? 'correct' : 'default'}
          message={saved ? 'The report day is saved.' : undefined}
        />
        <Button disabled={day === null} onPress={() => setSaved(true)}>
          Save
        </Button>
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
| `label` (zorunlu) | `string` |  | Alanın adı. Hep görünür; kaybolan yer tutucu etiketin yerine geçmez. |
| `value` | `DayString \| null` |  | `2026-12-23` biçiminde gün. |
| `defaultValue` | `DayString \| null` |  | İlk tarih: `2026-12-23`. |
| `onChange` | `(value: DayString \| null) => void` |  | Tarih değişince `2026-12-23` biçimiyle, silinince `null` ile çalışır. |
| `min` | `DayString` |  | Seçilebilen ilk gün. |
| `max` | `DayString` |  | Seçilebilen son gün. |
| `isUnavailable` | `(day: DayString) => boolean` |  | Seçilemeyen günler için `true` döndürür. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `name` | `string` |  | Formdaki adı. `Form` hatayı bu ada göre alana götürür; web'de gönderilen değerin de adıdır. |
| `hideLabel` | `boolean` |  | Etiketi görünmez yapar, ekran okuyucuya bırakır. Yalnızca anlamı çevresinden belli olan alanda. |
| `description` | `string` |  | Etiketin altındaki kısa açıklama. Yazmaya başlamadan önce okunur. |
| `message` | `string` |  | Alanın altındaki cümle. `status` ile birlikte sonucu ve ne yapılacağını söyler. |
| `status` | `'default' \| 'correct' \| 'not-yet' \| 'danger'` | `'default'` | Alanın sonucu. Kenar rengiyle birlikte ikon da değişir. Hata yetişkinde `danger`, çocukta `not-yet` olur. |
| `optional` | `boolean` |  | Boş bırakılabiliyorsa etiketin yanına "optional" yazar. Zorunlu alan yıldızla işaretlenmez. |
| `disabled` | `boolean` |  | Şu an kullanılamıyor. Yazısı okunur kalır. |
| `readOnly` | `boolean` |  | Değer okunur ve kopyalanır, değiştirilmez. |
| `shape` | `'rounded' \| 'pill'` | `markanın seçtiği biçim` | Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir. |
| `name` | `string` |  | Form gönderilince değerin adı. Form sıfırlanınca alan ilk değerine döner. Yalnızca React. |
| `form` | `string` |  | Bağlı olduğu formun kimliği, form dışındaysa. Yalnızca React. |
| `required` | `boolean` |  | Boşken form gönderilmez: `Form` bizim cümlemizi yazar, düz `form` tarayıcının uyarısını gösterir. Yalnızca React. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLInputElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `ref` | `React.Ref<TextInputInstance>` |  | Yazı alanına ulaşır: `ref.current?.focus()`. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>DatePicker okur: 3 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `calendar.day.md` | 48 px | `size.control.md` |
| `date-picker.max-width` | 280 px | `ref.size.280` |
| `date-picker.panel-padding` | 16 px | `space.sm` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Calendar</strong></td><td>Ayın günlerini gösterir ve bir gün seçtirir.</td><td><a href="calendar.md">calendar.md</a></td><td></td></tr><tr><td><strong>TimePicker</strong></td><td>Günün bir saati: elle yazılır ya da listeden seçilir.</td><td><a href="time-picker.md">time-picker.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr><tr><td><strong>NumberInput</strong></td><td>Bir sayıyı yazarak ya da iki butonla değiştirten alan.</td><td><a href="number-input.md">number-input.md</a></td><td></td></tr></tbody></table>
