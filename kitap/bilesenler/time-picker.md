---
description: "Günün bir saati: elle yazılır ya da listeden seçilir."
icon: pen-to-square
tone: calm
keywords:
  - "TimePicker"
  - "saat seçici saat alanı"
  - "time hour clock reminder"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# TimePicker

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin | [Storybook'ta 5 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/time-picker--belge) |

## Ne zaman kullanılır

- Bir şeyin günün hangi saatinde olacağı sorulur: hatırlatma, rapor saati.
- Kişi saati yazarak da listeden de seçebilsin istenir.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=time-picker--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=time-picker--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Süre sorulacaksa: 20 dakika sonra mola: [NumberInput](number-input.md)
- Gün sorulacaksa: [DatePicker](date-picker.md)
- Sabah ve akşam gibi birkaç seçenek yetiyorsa: [RadioGroup](radio-group.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/time-picker/not-duration-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/time-picker/not-duration-yap.png" alt="Doğru: Süre dakika olarak soruluyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Süre dakika olarak soruluyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/time-picker/not-duration-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/time-picker/not-duration-yapma.png" alt="Yanlış: Yirmi dakika &quot;00:20&quot; diye yazılıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yirmi dakika "00:20" diye yazılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** "00:20" gece yarısını yirmi geçe demektir. Süre ile saat karışır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/time-picker/say-limit-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/time-picker/say-limit-yap.png" alt="Doğru: Cümle en erken saati yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Cümle en erken saati yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/time-picker/say-limit-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/time-picker/say-limit-yapma.png" alt="Yanlış: Cümle yalnızca bu saatin olmadığını söylüyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Cümle yalnızca bu saatin olmadığını söylüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Hangi saatin olacağını bilen kişi ikinci denemede bitirir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/time-picker/say-what-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/time-picker/say-what-yap.png" alt="Doğru: Ad ve açıklama saatte ne olacağını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Ad ve açıklama saatte ne olacağını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/time-picker/say-what-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/time-picker/say-what-yapma.png" alt="Yanlış: Ad yalnızca &quot;Time&quot;."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Ad yalnızca "Time".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Bildirim izni veren veli ne zaman ve kaç kez yazacağımızı baştan görür.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/time-picker/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/time-picker/parcalar.png" alt="TimePicker bileşeninin numaralı parçaları: 1 Ad, 2 Alan, 3 Saat butonu, 4 Liste, 5 Sil"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Ad.** Saatin neyin saati olduğunu söyler.
2. **Alan.** Saat buraya yazılır.
3. **Saat butonu.** Listeyi açar.
4. **Liste.** Seçili saat ortada durur ve onay işareti taşır.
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
| **Yazınca** | Alandan çıkınca ya da Enter ile okur. "18:30", "18.30", "1830" ve "9" okunur. |
| **Hata hâli** | Okunamayan yazı silinmez, yerinde kalır. Altında örnek bir saat yazar ve uygulamaya `null` gider. |
| **Form** | Okunamayan saatle form gönderilmez. Tarayıcı altta yazan cümleyi söyler ve odağı alana getirir. |
| **Liste** | Seçili saat ortada açılır. Seçim yoksa şu ana en yakın saat ortadadır. Alttaki satır yarım görünür: liste devam ediyor. |
| **Aralık** | Liste yarım saatte birdir, `step` değiştirir. Aradaki saat yine yazılabilir. |
| **Dil** | Her dilde 24 saat biçimindedir. |
| **Genişlik** | Telefonda öbür alanlarla aynı yerde biter. 480 px’ten geniş kapta en çok 240 px olur. |
| **Dar pencere** | Liste alttan gelen panelde açılır. |
| **Uzun metin** | Yazılan saat kısadır, tek satırda kalır. Etiket ve mesaj alt satıra iner. |
| **Boş hâl** | Alanda örnek biçim görünür: HH:MM. Uygulamaya `null` gider. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Liste açılınca** | Panel alandan büyüyerek açılır. Dar pencerede alttan gelir. | `motion.open` `motion.sheet` `motion.fade` |
| **Saat seçilince** | Panel geldiği yere döner. | `motion.close` |
| **Azaltılmış harekette** | Panel yerinde belirir. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="time-picker.css" %}
```css
/* Liste açılınca */
.time-picker__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.time-picker__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}

/* Saat seçilince */
.time-picker[data-closing] {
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

// Liste açılınca
<Animated.View
  style={[
    { transformOrigin: origin, opacity: open ? 1 : 0, transform: [{ scale: open ? 1 : t.overlay.scale }] },
    transitions([open ? t.motion.open : t.motion.close, 'transform'], [t.motion.fade, 'opacity']),
  ]}
/>

// Saat seçilince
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

- Ad, saatte ne olacağını söyler.
- Cümlede saat 24 saat biçiminde yazılır: 18:30.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Reminder time* | *Time* |
| Yetişkin | *Choose 08:00 or later.* | *Invalid time.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Reminder, edit text, 18:30
>
> Open the list of times: Reminder, button
>
> 18:30, option, selected

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Önce alana, sonra saat butonuna gelir. |
| <kbd>Alt ve aşağı ok</kbd> | Alandayken listeyi açar. |
| <kbd>Yukarı ve aşağı ok</kbd> | Listede saatler arasında gezer. |
| <kbd>Home ve End</kbd> | İlk ve son saate gider. |
| <kbd>Enter ya da Boşluk</kbd> | Saati seçer ve listeyi kapatır. |
| <kbd>Esc</kbd> | Seçmeden kapatır, odak butona döner. |

- Listeye hiç girmeden yalnızca yazarak da doldurulur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="TimePickerExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, Stack, Switch, TimePicker } from '@tofygo/react';

export default function Example() {
  const [isOn, setOn] = useState(true);
  const [time, setTime] = useState<string | null>('18:30');
  return (
    <Card>
      <Stack gap="md">
        <Switch label="Daily reminder" description="We send one reminder a day." checked={isOn} onChange={setOn} />
        <TimePicker label="Reminder time" min="08:00" max="21:00" value={time} onChange={setTime} disabled={!isOn} />
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="TimePickerExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, Stack, Switch, TimePicker } from '@tofygo/react-native';

export default function Example() {
  const [isOn, setOn] = useState(true);
  const [time, setTime] = useState<string | null>('18:30');
  return (
    <Card>
      <Stack gap="md">
        <Switch label="Daily reminder" description="We send one reminder a day." checked={isOn} onChange={setOn} />
        <TimePicker label="Reminder time" min="08:00" max="21:00" value={time} onChange={setTime} disabled={!isOn} />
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
| `value` | `TimeString \| null` |  | `18:30` biçiminde saat. |
| `defaultValue` | `TimeString \| null` |  | İlk saat: `16:30`. |
| `onChange` | `(value: TimeString \| null) => void` |  | Saat değişince `16:30` biçimiyle, silinince `null` ile çalışır. |
| `min` | `TimeString` |  | Seçilebilen ilk saat. |
| `max` | `TimeString` |  | Seçilebilen son saat. |
| `step` | `5 \| 10 \| 15 \| 30 \| 60` | `30` | Listedeki aralık, dakika. |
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

<summary>TimePicker okur: 5 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `option.height.md` | 48 px | `size.control.md` |
| `option.height.lg` | 56 px | `size.control.lg` |
| `time-picker.list-rows` | 6.5 |  |
| `time-picker.list-width` | 240 px | `ref.size.240` |
| `time-picker.max-width` | 240 px | `ref.size.240` |

</details>

Doğrudan okuduğu anlamsal değerler: `size.touch`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>DatePicker</strong></td><td>Formda bir gün: elle yazılır ya da takvimden seçilir.</td><td><a href="date-picker.md">date-picker.md</a></td><td></td></tr><tr><td><strong>NumberInput</strong></td><td>Bir sayıyı yazarak ya da iki butonla değiştirten alan.</td><td><a href="number-input.md">number-input.md</a></td><td></td></tr><tr><td><strong>Select</strong></td><td>Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar.</td><td><a href="select.md">select.md</a></td><td></td></tr><tr><td><strong>Switch</strong></td><td>Bir özelliği açar ya da kapatır ve hemen uygular.</td><td><a href="switch.md">switch.md</a></td><td></td></tr></tbody></table>
