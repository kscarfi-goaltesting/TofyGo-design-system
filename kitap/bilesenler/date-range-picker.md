---
description: "Yetişkinin formunda iki gün arası: elle yazılır, takvimden ya da hazır aralıklardan seçilir."
icon: pen-to-square
tone: calm
keywords:
  - "DateRangePicker"
  - "tarih aralığı iki tarih"
  - "date range period from to calendar report"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# DateRangePicker

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin | [Storybook'ta 13 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/date-range-picker--belge) |

## Ne zaman kullanılır

- Bir raporun, listenin ya da iznin hangi günleri kapsadığı sorulur.
- Başlangıç ve bitiş birlikte anlamlıdır ve kişi araya kaç gün girdiğini merak eder.
- Sık istenen aralıklar vardır ama başka günler de seçilebilmelidir.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=date-range-picker--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=date-range-picker--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Tek bir gün sorulacaksa: [DatePicker](date-picker.md)
- "Bu hafta" ve "geçen hafta" yetiyorsa: [SegmentedControl](segmented-control.md)
- Takvim hep açık duracaksa: [Calendar](calendar.md)
- Çocuğun gezdiği günler gösterilecekse: [VisitedDays](visited-days.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-range-picker/name-days-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-range-picker/name-days-yap.png" alt="Doğru: Ad, günlerin neyi kapsadığını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Ad, günlerin neyi kapsadığını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-range-picker/name-days-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-range-picker/name-days-yapma.png" alt="Yanlış: Ad yalnızca &quot;Dates&quot;."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Ad yalnızca "Dates".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi hangi günleri verdiğini alanın çevresinden tahmin etmek zorunda kalmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-range-picker/one-field-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-range-picker/one-field-yap.png" alt="Doğru: Başlangıç ve bitiş tek alanda."></picture></figure>

{% hint style="success" %}
**Doğru.** Başlangıç ve bitiş tek alanda.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-range-picker/one-field-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-range-picker/one-field-yapma.png" alt="Yanlış: Aralık için iki ayrı gün alanı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Aralık için iki ayrı gün alanı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İki ayrı takvim aradaki günleri ve gün sayısını göstermez. Ters sıra da ancak sonradan fark edilir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-range-picker/say-limit-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-range-picker/say-limit-yap.png" alt="Doğru: Cümle en çok kaç gün seçilebileceğini yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Cümle en çok kaç gün seçilebileceğini yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-range-picker/say-limit-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-range-picker/say-limit-yapma.png" alt="Yanlış: Cümle yalnızca aralığın olmadığını söylüyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Cümle yalnızca aralığın olmadığını söylüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sınırı bilmeyen kişi aralığı tek tek kısaltarak dener.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-range-picker/few-presets-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-range-picker/few-presets-yap.png" alt="Doğru: Üç hazır aralık, adları kısa."></picture></figure>

{% hint style="success" %}
**Doğru.** Üç hazır aralık, adları kısa.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-range-picker/few-presets-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-range-picker/few-presets-yapma.png" alt="Yanlış: Birbirine benzeyen yedi hazır aralık."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Birbirine benzeyen yedi hazır aralık.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Hazır aralık takvimden çabuk olmak içindir. Uzun liste okunurken takvimden seçmek biter.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/date-range-picker/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/date-range-picker/parcalar.png" alt="DateRangePicker bileşeninin numaralı parçaları: 1 Ad, 2 İki uç, 3 Takvim butonu, 4 Hazır aralıklar, 5 Aylar, 6 Durum"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Ad.** Günlerin neyin günleri olduğunu söyler.
2. **İki uç.** Tek kutuda iki giriş. Aradaki söz dilden gelir: "to", "ile … arası".
3. **Takvim butonu.** Paneli açar.
4. **Hazır aralıklar.** Basınca aralık seçilir ve panel kapanır. Dar pencerede yan yanadır, sığmayan alt satıra iner.
5. **Aylar.** İki uç dolu, araları kesintisiz bir şerittir.
6. **Durum.** Sırada ne olduğu ya da kaç gün seçildiği. Yanında silme butonu.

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
| **Seçim** | İlk basış başlangıçtır, ikincisi bitiş. İkinci gün daha erkense uçlar yer değiştirir. Aynı güne iki kez basmak tek gün seçer. |
| **Yarım seçim** | `onChange` yalnızca iki gün de seçilince çalışır. Panel ikinci günden önce kapanırsa eski aralık kalır. |
| **Ön izleme** | Web’de ilk günden sonra şerit imlece ya da odağa kadar uzar. Yalnızca seçilen uç doludur. |
| **Panel** | Aralık takvimden seçilince panel açık kalır ve gün sayısı yazar. Hazır aralık seçilince kapanır. |
| **Yazınca** | Web’de iki uç da yazılır, "12232026" da okunur. Uçlar arasında geçerken susar, alandan çıkınca ya da Enter ile okur. Native’de alan bir butondur. |
| **Hata hâli** | Eksik, okunamayan ya da ters aralık silinmez. Altında ne yapılacağı yazar ve uygulamaya `null` gider. |
| **Sınırlar** | `min` ve `max` yazılan günde, takvimde ve hazır aralıklarda geçerlidir. Sınırı aşan hazır aralık kapanır. |
| **Seçilemeyen gün** | Uç olamaz ama aralığın içinde kalabilir. Orada üstü çizilmez, yalnızca soluktur. Basınca nedeni yazar. |
| **Dar kap** | Kutu daralınca iki uç küçük yazıyla tek satırda kalır; 264 px’ten darda ikincisi alt satıra iner. 600 px altında panel alttan gelir, tek ay ve en altta "Tamam" vardır. Yedi gün sığmazsa günler sığdığı kadar dizilir. |
| **Alçak ekran** | Panel sığmazsa seçili aralığın ilk gününü göstererek açılır. Seçim yoksa bugünü gösterir. |
| **Geniş pencere** | İki ay 840 px’ten sonra yan yana durur. Hazır aralık varsa web’de bu 1280 px’tir. Yazısını büyüten kişiye tek ay kalır. |
| **Uzun metin** | Ad, açıklama ve mesaj alt satıra iner. Tarihler kısalmaz. |
| **Boş hâl** | Web’de iki ucun biçimi görünür: MM/DD/YYYY. Panelde "Pick the first day." yazar. |
| **Form** | Web’de `name` verilirse değer tek yazıdır: 2026-12-01/2026-12-23. Yarım yazıyla form gönderilmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Panel açılınca** | Alandan büyüyerek açılır. Dar pencerede alttan gelir. | `motion.open` `motion.sheet` `motion.fade` |
| **Ay değişince** | Yeni ay geldiği yandan kayar. | `motion.open` `motion.fade` |
| **Uç seçilince** | Günün zemini dolar. Şerit beklemeden çizilir, parmağın gerisinde kalmaz. | `motion.state` |
| **Hareket azaltılınca** | Panel ve ay yerinde belirir. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="date-range-picker.css" %}
```css
/* Panel açılınca */
.date-range-picker__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.date-range-picker__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}

/* Ay değişince */
.date-range-picker__panel {
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: translateX(var(--tg-offset-enter));
  }
}

/* Uç seçilince */
.date-range-picker__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.date-range-picker[data-selected] .date-range-picker__fill {
  opacity: 1;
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
import { animate, fade, transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Panel açılınca
<Animated.View
  style={[
    { transformOrigin: origin, opacity: open ? 1 : 0, transform: [{ scale: open ? 1 : t.overlay.scale }] },
    transitions([open ? t.motion.open : t.motion.close, 'transform'], [t.motion.fade, 'opacity']),
  ]}
/>

// Ay değişince
<Animated.View style={animate([{ from: { transform: [{ translateX: t.offset.enter }] }, to: { transform: [{ translateX: 0 }] } }, t.motion.open], [fade, t.motion.fade])} />

// Uç seçilince
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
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

- Ad çoğuldur ve günlerin neyi kapsadığını söyler: "Report days".
- Hazır aralığın adı en çok üç kelimedir ve bugüne göre söylenir.
- Sonuç cümlesi ne yapılacağını söyler, yalnızca sınırı değil.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Report days* | *Date range (from - to)* |
| Yetişkin | *Pick 31 days or fewer.* | *Range exceeds the maximum.* |
| Yetişkin | *Last week* | *Previous 7 calendar days* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Report days First day, 12/01/2026
>
> Tuesday, December 1, 2026 selected
>
> Now pick the last day.
>
> 23 days

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | İlk güne, son güne, sonra takvim butonuna gelir. |
| <kbd>Enter</kbd> | Yazılanı okur. Butonda paneli açar, odak seçili ilk güne geçer. |
| <kbd>Alt ve aşağı ok</kbd> | Yazarken paneli açar. |
| <kbd>Ok tuşları</kbd> | Günlerde gezer. Home haftanın başına, End sonuna gider. |
| <kbd>Page Up</kbd> <kbd>Page Down</kbd> | Bir ay geri ya da ileri gider. Shift ile bir yıl. |
| <kbd>Enter ya da Boşluk</kbd> <kbd>takvimde</kbd> | İlk günü seçer ve odağı bir gün ilerletir, ikinci basışta aralığı kapatır. |
| <kbd>Esc</kbd> | Paneli kapatır, odak butona döner. |

- Renk tek başına anlam taşımaz: seçilen uçlar dolu ve kalın yazılıdır, aralığın kaç gün olduğu altta yazar.
- Native’de seçilen uçların adına "First day" ve "Last day" eklenir.
- Çocuktan tarih istenmez: çocuk ekranında çizilirse geliştiriciye uyarı yazar.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="DateRangePickerExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, DateRangePicker, Stack, type DayRange } from '@tofygo/react';

const presets = [
  { label: 'This week', value: { start: '2026-12-21', end: '2026-12-27' } },
  { label: 'Last week', value: { start: '2026-12-14', end: '2026-12-20' } },
  { label: 'First term', value: { start: '2026-09-14', end: '2027-01-15' } },
];

export default function Example() {
  const [days, setDays] = useState<DayRange | null>(null);
  const [asked, setAsked] = useState(false);
  const missing = asked && !days;
  return (
    <Card>
      <Stack>
        <DateRangePicker
          label="Report days"
          description="The report covers what the class did on these days."
          value={days}
          onChange={setDays}
          presets={presets}
          max="2027-01-15"
          status={missing ? 'danger' : 'default'}
          message={missing ? 'Pick the days to send the report.' : undefined}
        />
        <Button onPress={() => setAsked(true)}>Send report</Button>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="DateRangePickerExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, DateRangePicker, Stack, type DayRange } from '@tofygo/react-native';

const presets = [
  { label: 'This week', value: { start: '2026-12-21', end: '2026-12-27' } },
  { label: 'Last week', value: { start: '2026-12-14', end: '2026-12-20' } },
  { label: 'First term', value: { start: '2026-09-14', end: '2027-01-15' } },
];

export default function Example() {
  const [days, setDays] = useState<DayRange | null>(null);
  const [asked, setAsked] = useState(false);
  const missing = asked && !days;
  return (
    <Card>
      <Stack>
        <DateRangePicker
          label="Report days"
          description="The report covers what the class did on these days."
          value={days}
          onChange={setDays}
          presets={presets}
          max="2027-01-15"
          status={missing ? 'danger' : 'default'}
          message={missing ? 'Pick the days to send the report.' : undefined}
        />
        <Button onPress={() => setAsked(true)}>Send report</Button>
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
| `value` | `DayRange \| null` |  | `{ start: '2026-12-01', end: '2026-12-23' }`. Seçim yoksa `null`. Verilirse siz yönetirsiniz. |
| `defaultValue` | `DayRange \| null` |  | İlk aralık. |
| `onChange` | `(value: DayRange \| null) => void` |  | İki gün de seçilince aralıkla, silinince `null` ile çalışır. Yarım seçimde çalışmaz. |
| `min` | `DayString` |  | Seçilebilen ilk gün. |
| `max` | `DayString` |  | Seçilebilen son gün. |
| `isUnavailable` | `(day: DayString) => boolean` |  | Seçilemeyen günler için `true` döndürür. |
| `presets` | `readonly { label: string; value: DayRange }[]` | `[]` | Takvimin yanındaki hazır aralıklar: "This week", "Last 30 days". |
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

### DayRange

İki gün arası. İki uç da içindedir.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `start` (zorunlu) | `DayString` |  |  |
| `end` (zorunlu) | `DayString` |  |  |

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

<summary>DateRangePicker okur: 16 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `calendar.day.md` | 48 px | `size.control.md` |
| `calendar.inset` | 2 px | `ref.size.2` |
| `calendar.section-gap` | 16 px | `space.sm` |
| `calendar.text.soft` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `calendar.today` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `date-range-picker.band` | açık `#efe8fb`, koyu `#4a3175` | `surface.selected` |
| `date-range-picker.date-width` | 5.8 |  |
| `date-range-picker.dates-width` | 13 |  |
| `date-range-picker.end-width` | 4.7 |  |
| `date-range-picker.format-width` | 6.5 |  |
| `date-range-picker.formats-width` | 14.8 |  |
| `date-range-picker.gap` | 24 px | `space.md` |
| `date-range-picker.max-width` | 400 px | `ref.size.400` |
| `date-range-picker.panel-padding` | 16 px | `space.sm` |
| `date-range-picker.presets-width` | 160 px | `ref.size.160` |
| `overlay.fill` | açık `#ffffff`, koyu `#3a2462` | `surface.overlay` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `size.control.md` `space.xs`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>DatePicker</strong></td><td>Formda bir gün: elle yazılır ya da takvimden seçilir.</td><td><a href="date-picker.md">date-picker.md</a></td><td></td></tr><tr><td><strong>Calendar</strong></td><td>Ayın günlerini gösterir ve bir gün seçtirir.</td><td><a href="calendar.md">calendar.md</a></td><td></td></tr><tr><td><strong>FilterBar</strong></td><td>Uzun listenin üstünde durur, seçileni hemen uygular ve kalan sayıyı yazar.</td><td><a href="filter-bar.md">filter-bar.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr></tbody></table>
