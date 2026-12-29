---
description: "Günün işi bitince gelen, uygulamayı kapatmayı güzel bir son yapan gece ekranı."
icon: hourglass-half
tone: record
keywords:
  - "DayDone"
  - "gün bitti günlük iş"
  - "finish end of day goodbye rest"
  - "Durum"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# DayDone

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Durum](grup-durum.md) | React ve React Native | Çocuk | [Storybook'ta 3 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/day-done--belge) |

## Ne zaman kullanılır

- Günün son görevi bitince.
- Yirmi dakika oynandıktan sonra, görev arasında mola önermek için.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=day-done--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=day-done--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Tek bir görev bittiyse: [Celebration](celebration.md)
- Şehir bitip damga basılıyorsa: [Stamp](stamp.md)
- Henüz hiçbir şey yapılmadıysa: [EmptyState](empty-state.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/day-done/closing-wins-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/day-done/closing-wins-yap.png" alt="Doğru: Tek buton var, o da kapatıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Tek buton var, o da kapatıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/day-done/closing-wins-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/day-done/closing-wins-yapma.png" alt="Yanlış: &quot;One more&quot; butonu öne çıkıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** "One more" butonu öne çıkıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekranın işi bitirmektir. Öne çıkan "bir tane daha" çocuğu durduğu için kaybetmiş hissettirir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/day-done/no-numbers-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/day-done/no-numbers-yap.png" alt="Doğru: Bugün ne yaptığı yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Bugün ne yaptığı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/day-done/no-numbers-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/day-done/no-numbers-yapma.png" alt="Yanlış: Üst üste kaç gün geldiği yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Üst üste kaç gün geldiği yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Gün sayan ekran, yarın gelmeyen çocuğa ceza olur. Yapılan iş silinmez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/day-done/gentle-break-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/day-done/gentle-break-yap.png" alt="Doğru: Mola öneriliyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Mola öneriliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/day-done/gentle-break-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/day-done/gentle-break-yapma.png" alt="Yanlış: Süre doldu deniyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Süre doldu deniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Mola da güzel bir sondur. "Time is up" oyunu elinden alınmış gibi hissettirir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/day-done/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/day-done/parcalar.png" alt="DayDone bileşeninin numaralı parçaları: 1 Gece yüzeyi, 2 Tofy, 3 Başlık, 4 Buton"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Gece yüzeyi.** Her temada aynı koyu renktir. Üstünde Tofy’den başka çizim durmaz.
2. **Tofy.** Dinlenir. Bir kez kıpırdar, sonra durur.
3. **Başlık.** Günün bittiğini söyler. Ekranın en büyük yazısıdır.
4. **Buton.** Tek butondur ve kapatır. Yeni ders butonu yoktur.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Ne zaman gelir** | `useDayDone` süreyi sayar ve görevin ortasında değil, görev bitince haber verir. |
| **Mola** | `reason="break"` aynı ekranı mola cümlesiyle açar. Süreyi ebeveyn değiştirir, verilmezse 20 dakikadır. |
| **Düzen** | Bulunduğu alanı kaplar. Dar kapta buton altta, geniş kapta başlığın hemen altındadır. |
| **Tema** | Açık temada da gecedir. İçindeki buton ve yazı kendiliğinden koyu moda geçer. |
| **Dar kap** | Alanı doldurur, buton altta kalır. |
| **Alçak pencere** | Tofy cümle ile butondan kalan yere sığar. Yer azalınca küçülen odur, buton ilk ekranda kalır. |
| **Yatay telefon** | Ekran 480 pikselden kısaysa karakter cümlenin yanına geçer. Buton ilk ekranda kalır. |
| **Uzun metin** | Cümle alt satıra iner, alan içeriğiyle uzar. |
| **Maskotu olmayan marka** | Maskotun yerinde bir ay durur. Düzen aynıdır. |
| **Boş hâl** | Başlık verilmezse `reason` değerine göre hazır cümlesi yazar. |
| **Hata hâli** | Yoktur: gün her zaman iyi biter. Bitmeyen görev eksik diye anılmaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Ekran açılınca** | Tofy bir tur dinlenir ve durur. Buton ilk andan basılır, hareketi beklemez. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="day-done.css" %}
```css
/* Ekran açılınca */
.day-done {
  animation: tg-fade var(--tg-motion-fade) backwards;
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

// Ekran açılınca
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık günün bittiğini söyler, yeni bir şey istemez.
- Buton Tofy'ye veda eder.
- "One more", "Don't stop" ve gün sayısı yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *That’s all for today!* | *One more lesson?* |
| Çocuk | *Istanbul is in your passport.* | *7 days in a row! Come back tomorrow.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> That’s all for today!, heading level 1
>
> Bye, Tofy, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Tek butona gelir. |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | Kapatır. |

- Tofy'nin duruşu bir cümleyle anlatılır.
- Ekran değişince odağı bu ekrana uygulama taşır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="DayDoneExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, DayDone, Heading, Stack } from '@tofygo/react';

export default function Example() {
  const [done, setDone] = useState(false);
  if (done) return <DayDone description="London is waiting on the map." onClose={() => setDone(false)} />;
  return (
    <Stack gap="md" align="start">
      <Heading level={1}>The last task today</Heading>
      <Button onPress={() => setDone(true)}>Finish</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="DayDoneExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, DayDone, Heading, Stack } from '@tofygo/react-native';

export default function Example() {
  const [done, setDone] = useState(false);
  if (done) return <DayDone description="London is waiting on the map." onClose={() => setDone(false)} />;
  return (
    <Stack gap="md" align="start">
      <Heading level={1}>The last task today</Heading>
      <Button onPress={() => setDone(true)}>Finish</Button>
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
| `onClose` (zorunlu) | `() => void` |  | Çocuk kapatınca çalışır. |
| `reason` | `'day' \| 'break'` | `'day'` | `day`: günün işi bitti. `break`: mola önerisi. |
| `title` | `string` |  | Verilmezse "That's all for today!" ya da "Time for a break." |
| `description` | `string` |  | Başlığın altındaki cümle. |
| `actionLabel` | `string` |  | Verilmezse "Bye, karakter". |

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

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td></td></tr><tr><td><strong>Surface</strong></td><td>Markanın tek renkli büyük yüzeyi: kapakta köşesinden dev pati izi taşar.</td><td><a href="surface.md">surface.md</a></td><td></td></tr><tr><td><strong>EmptyState</strong></td><td>Henüz içerik yokken ne olacağını ve ilk adımı gösteren boş ekran.</td><td><a href="empty-state.md">empty-state.md</a></td><td></td></tr></tbody></table>
