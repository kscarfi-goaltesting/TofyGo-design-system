---
description: "Olanları gün gün, en yenisi başta anlatan yol."
icon: table
tone: notice
keywords:
  - "Timeline"
  - "zaman çizgisi geçmiş olaylar"
  - "Veri ve içerik"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Timeline

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=timeline--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=timeline--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 7 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/timeline--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bir çocuğun ya da sınıfın geçmişi okunacaksa: ders, damga, rapor.
- Bir kayda ne zaman ne yapıldığı anlatılacaksa: kuruldu, değişti, silindi.
- Haftaların nasıl geçeceği anlatılacaksa: “Week 1”, “Week 2”.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Yapılacak adımlar gösterilecekse: [Stepper](stepper.md)
- Satıra basılıp ayrıntısına gidilecekse: [ActivityRow](activity-row.md)
- Olaylar sütun sütun karşılaştırılacaksa: [Table](table.md)
- Tek bir an yazılacaksa: [Timestamp](timestamp.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timeline/what-happened-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timeline/what-happened-yap.png" alt="Yap: Başlık olanı söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Başlık olanı söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timeline/what-happened-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timeline/what-happened-yapma.png" alt="Yapma: Başlık olayın türünü söylüyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Başlık olayın türünü söylüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Göz yalnızca başlıkları tarar. “Update” yazan üç satır hiçbir şey anlatmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timeline/newest-first-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timeline/newest-first-yap.png" alt="Yap: En yenisi en üstte."></picture></figure>

{% hint style="success" %}
**Yap.** En yenisi en üstte.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timeline/newest-first-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timeline/newest-first-yapma.png" alt="Yapma: En eskisi en üstte."></picture></figure>

{% hint style="danger" %}
**Yapma.** En eskisi en üstte.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Okuyan son olanı arar. Liste uzadıkça son olay ekranın dışında kalır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timeline/one-tone-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timeline/one-tone-yap.png" alt="Yap: Yalnızca dikkat isteyen olay renkli."></picture></figure>

{% hint style="success" %}
**Yap.** Yalnızca dikkat isteyen olay renkli.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timeline/one-tone-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timeline/one-tone-yapma.png" alt="Yapma: Her olay renkli."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her olay renkli.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Hepsi renkliyse hiçbiri öne çıkmaz. Ton, bakılması gereken olayı gösterir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timeline/not-steps-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timeline/not-steps-yap.png" alt="Yap: Yapılacaklar Stepper ile duruyor."></picture></figure>

{% hint style="success" %}
**Yap.** Yapılacaklar Stepper ile duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timeline/not-steps-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timeline/not-steps-yapma.png" alt="Yapma: Yapılacaklar Timeline ile duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yapılacaklar Timeline ile duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Timeline olanı anlatır. Yapılacak işin nerede kaldığını Stepper gösterir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/timeline/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/timeline/parcalar.png" alt="Timeline bileşeninin numaralı parçaları: 1 Gün başlığı, 2 Nokta, 3 Başlık, 4 Saat, 5 Açıklama"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Gün başlığı.** Aynı günün olaylarını toplar. Yazıyla verilen zamanda yoktur.
2. **Nokta.** Olayın ikonu. İkon yoksa küçük bir nokta. Bağı bir sonraki olaya iner, son olayda biter.
3. **Başlık.** Ne olduğu, kısa ve bitmiş bir cümle.
4. **Saat.** Bir `Timestamp`. Üzerine gelince tam tarih görünür.
5. **Açıklama.** İsteğe bağlı bir satır: sonuç ya da neden.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Daire | Yazı | Ara | Varsayılan |
| --- | --- | --- | --- | --- |
| **sm** | 32 px | 16 px kalın | 8 px |  |
| **md** | 40 px | 18 px kalın | 16 px | Yetişkin |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Sıra** | Olaylar verilen sırayla çizilir, en yenisi başta verilir. Aynı günün olayları tek başlık altında toplanır. |
| **Gün başlığı** | Yakın gün “Today” ve “Yesterday”, bu yılın günü “Tuesday, Dec 22” yazar. Başka yılın günü tam tarihtir. |
| **Yazıyla verilen zaman** | `at` bir an değilse olduğu gibi yazılır: “Week 1”. Yalnızca gün verilirse (`2026-12-22`) saat yazmaz. |
| **Ton** | Tonun kendi ikonu vardır, `icon` verilirse o çizilir. Ekran okuyucu tonu kelimeyle söyler. `danger` yalnızca yetişkindedir. |
| **İkonsuz** | Hiçbir olayda ikon ve ton yoksa yol daralır, noktalar kenara yaslanır. |
| **Boy** | `md` sayfanın kendi listesidir. `sm` küçük kart ve yan sütun içindir, olaylar sık durur. |
| **Dar kap** | `md` boyda saat başlığın altına iner. `sm` boyda yanında kalır, başlığın en uzun kelimesi sığmazsa iner. |
| **Uzun metin** | Başlık ve açıklama alt satıra iner, kesilmez. Saat ilk satırın hizasında kalır. |
| **Boş hâl** | İlk olaydan önce yolun başında tek bir nokta ve `empty` cümlesi durur. |
| **Hata hâli** | Yoktur: olaylar yüklenemediyse yerine `Alert` konur. Okunamayan zamanın yeri boş kalır, geliştirme sürümünde uyarı çıkar. |
| **Çok olay** | Verilen her olay çizilir. Geçmiş uzunsa uygulama son olayları verir, eskisini bir butonla ekler. |
| **Sunucuda çizim** | Sunucu okuyanın gününü bilmez, evrensel saatle çizer. Sayfa açılınca günler ve saatler okuyanınkine geçer. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Yeni olay gelince** | Üstten inip yerine oturur. | `motion.place` `motion.fade` |
| **Yer açılırken** | Aşağıdaki olaylar kayar, zıplamaz. | `motion.slide` |
| **Azaltılmış harekette** | Yeni olay yerinde belirir, hiçbir satır kaymaz. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="timeline.css" %}
```css
/* Yeni olay gelince */
.timeline__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Yer açılırken */
.timeline__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, settleFrom, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Yeni olay gelince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

// Yer açılırken
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık olanı söyler ve en çok altı kelimedir.
- Başlığa gün ve saat yazılmaz, onları bileşen yazar.
- Açıklama sonucu ya da nedeni söyler, başlığı tekrar etmez.
- Olmayan ders olay sayılmaz: “No lesson today” yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *London stamp earned* | *Achievement unlocked!* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Deniz this week, list, 3 items
>
> Today, list, 2 items
>
> Done: London stamp earned, 08:40, Ten words, all said out loud.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Durmaz. Olaylara basılmaz, yalnızca okunur. |

- Her gün kendi listesidir, adı gün başlığıdır.
- Yol ve noktalar okunmaz. Ton kelimeyle, zaman yazıyla söylenir.
- Yeni gelen olay duyurulmaz. Okuyanın beklediği bir sonuçsa uygulama `Toast` gösterir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="TimelineExample.tsx" %}
```tsx
import { ListeningIcon, PassportStampIcon } from '@tofygo/icons';
import { Card, Heading, Stack, Timeline } from '@tofygo/react';

const events = [
  { id: 'stamp', title: 'London stamp earned', description: 'Ten words, all said out loud.', at: '2026-12-22T14:40:00Z', icon: PassportStampIcon, tone: 'correct' },
  { id: 'listening', title: 'Listening in London', description: '8 of 10 words', at: '2026-12-21T15:05:00Z', icon: ListeningIcon },
  { id: 'report', title: 'Weekly report sent', at: '2026-12-20T15:00:00Z' },
] as const;

export default function Example() {
  return (
    <Card>
      <Stack gap="md">
        <Heading level={2}>Deniz this week</Heading>
        <Timeline label="Deniz this week" entries={events} empty="The first lesson will show here." />
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="TimelineExample.tsx" %}
```tsx
import { ListeningIcon, PassportStampIcon } from '@tofygo/icons';
import { Card, Heading, Stack, Timeline } from '@tofygo/react-native';

const events = [
  { id: 'stamp', title: 'London stamp earned', description: 'Ten words, all said out loud.', at: '2026-12-22T14:40:00Z', icon: PassportStampIcon, tone: 'correct' },
  { id: 'listening', title: 'Listening in London', description: '8 of 10 words', at: '2026-12-21T15:05:00Z', icon: ListeningIcon },
  { id: 'report', title: 'Weekly report sent', at: '2026-12-20T15:00:00Z' },
] as const;

export default function Example() {
  return (
    <Card>
      <Stack gap="md">
        <Heading level={2}>Deniz this week</Heading>
        <Timeline label="Deniz this week" entries={events} empty="The first lesson will show here." />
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
| `label` (zorunlu) | `string` |  | Neyin geçmişi: "This week". |
| `entries` (zorunlu) | `readonly TimelineEntry[]` |  | Olaylar, en yenisi başta. Aynı günün olayları tek gün başlığı altında toplanır. |
| `empty` | `string` |  | Olay yokken: "The first lesson will show here." |
| `size` | `'sm' \| 'md'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

### TimelineEntry

Zaman çizgisinde bir an.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `title` (zorunlu) | `string` |  | Ne oldu: "London stamp earned". |
| `description` | `string` |  | Ek cümle. |
| `at` (zorunlu) | `Date \| number \| string` |  | Ne zaman: `Timestamp` ile aynı değerleri alır. Yazıyla verilirse olduğu gibi yazılır: "Week 1". |
| `icon` | `IconData` |  | Noktanın içindeki ikon. |
| `tone` | `'info' \| 'correct' \| 'not-yet' \| 'danger'` |  | Rengi ve anlamı. Verilmezse sade noktadır. |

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

<summary>Timeline okur: 15 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `notice.icon-size` | 40 px | `size.control.sm` |
| `timeline.circle.sm` | 32 px | `size.control.xs` |
| `timeline.circle.md` | 40 px | `size.control.sm` |
| `timeline.day` | Atkinson Hyperlegible Next 700, 15/1.4 | `type.helper-strong` |
| `timeline.dot.sm` | 8 px | `ref.size.8` |
| `timeline.dot.md` | 12 px | `ref.size.12` |
| `timeline.dot-color` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `timeline.gap.sm` | 8 px | `inner.sm` |
| `timeline.gap.md` | 16 px | `inner.lg` |
| `timeline.inset` | 12 px | `inner.md` |
| `timeline.line` | 2 px | `line-width.divider` |
| `timeline.line-color` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `timeline.line-gap` | 4 px | `inner.xs` |
| `timeline.title.sm` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `timeline.title.md` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |

</details>

Doğrudan okuduğu anlamsal değerler: `inner.xs` `inner.md` `measure` `offset.enter` `radius.full` `size.content.narrow` `space.sm` `text.default` `text.soft`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Timestamp</strong></td><td>Bir anı okuyanın saatine göre yazar ve kendisi tazeler.</td><td><a href="timestamp.md">timestamp.md</a></td><td></td></tr><tr><td><strong>Stepper</strong></td><td>Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra.</td><td><a href="stepper.md">stepper.md</a></td><td></td></tr><tr><td><strong>ActivityRow</strong></td><td>Yapılmış tek bir işin satırı: ne, ne zaman ve sonucu kelimeyle.</td><td><a href="activity-row.md">activity-row.md</a></td><td></td></tr><tr><td><strong>VisitedDays</strong></td><td>Bu haftanın yedi gününü izlerle, bugüne kadarki toplam günü yazıyla gösterir.</td><td><a href="visited-days.md">visited-days.md</a></td><td></td></tr></tbody></table>
