---
description: "Yapılmış tek bir işin satırı: ne, ne zaman ve sonucu kelimeyle."
icon: chart-simple
tone: notice
keywords:
  - "ActivityRow"
  - "etkinlik satırı geçmiş"
  - "Rapor"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ActivityRow

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Rapor](grup-rapor.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=activity-row--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=activity-row--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/activity-row--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bir çocuğun son yaptıklarını sıralarken.
- Raporda bir sayının arkasındaki işleri gösterirken.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Satır bir çocuğu anlatıyorsa: [ChildRow](child-row.md)
- Satır bir ayara ya da sayfaya gidiyorsa: [ListItem](list-item.md)
- İşlerin sayısı karşılaştırılıyorsa: [ReportBars](report-bars.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/activity-row/words-not-score-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/activity-row/words-not-score-yap.png" alt="Yap: Sonuç kelimeyle yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Sonuç kelimeyle yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/activity-row/words-not-score-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/activity-row/words-not-score-yapma.png" alt="Yapma: Sonuç yüzde olarak yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sonuç yüzde olarak yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yüzde bir nota benzer ve neyin bilindiğini söylemez. "8 of 10 words" ise ne yapıldığını anlatır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/activity-row/what-first-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/activity-row/what-first-yap.png" alt="Yap: Yapılan iş başlıkta."></picture></figure>

{% hint style="success" %}
**Yap.** Yapılan iş başlıkta.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/activity-row/what-first-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/activity-row/what-first-yapma.png" alt="Yapma: Saat başlıkta."></picture></figure>

{% hint style="danger" %}
**Yapma.** Saat başlıkta.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Göz listede önce kalın yazıyı okur. Ebeveyn saati değil, ne çalışıldığını arar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/activity-row/skill-icon-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/activity-row/skill-icon-yap.png" alt="Yap: İkon beceriyi gösteriyor."></picture></figure>

{% hint style="success" %}
**Yap.** İkon beceriyi gösteriyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/activity-row/skill-icon-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/activity-row/skill-icon-yapma.png" alt="Yapma: İkon sonucu gösteriyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** İkon sonucu gösteriyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sonuç ikonu listeyi iyi ve kötü günlere böler. Beceri ikonu ise neyin çalışıldığını bir bakışta ayırır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/activity-row/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/activity-row/parcalar.png" alt="ActivityRow bileşeninin numaralı parçaları: 1 Beceri ikonu, 2 Ne yapıldı, 3 Ne zaman, 4 Sonuç"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Beceri ikonu.** Okuma, dinleme, konuşma ya da yazma. İsteğe bağlıdır.
2. **Ne yapıldı.** Beceri ve şehir: "Listening in London".
3. **Ne zaman.** Yakın an sözle, eski gün tarihle yazar.
4. **Sonuç.** Kelimeyle yazılır. Sığmazsa yazının altına iner.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Dikey boşluk | Yazı | İkonun yeri | Ara | Varsayılan |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **sm** | 40 px | 16 px | 8 px | 16 px kalın | 24 px | 12 px |  |
| **md** | 48 px | 16 px | 12 px | 18 px kalın | 32 px | 12 px | Yetişkin |
| **lg** | 56 px | 16 px | 12 px | 18 px kalın | 40 px | 16 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dokunma** | `onPress` verilirse satırın tamamı basılır ve sonda ok görünür. Verilmezse satır yalnızca okunur. |
| **Zaman** | `time` içine `Timestamp` konur: “12 minutes ago”, “Yesterday, 18:05”, sonra ekranın diliyle tarih. Hazır yazı da verilebilir: “Week 3”. |
| **Uzun metin** | Kesilmez, alt satıra iner. Başlık ile sonuç tek satıra sığmazsa sonuç her boyda alta geçer. |
| **Boy** | `sm` sık listelerdedir ve ikonunun zemini yoktur. Verilmezse kitle belirler. |
| **İkonsuz** | Bir listede ya bütün satırların ikonu olur ya hiçbirinin. Karışırsa yazılar hizadan çıkar. |
| **Dar kap** | Satır kabını doldurur. Sonuç sığmazsa yazının altına geçer, ikon ezilmez. |
| **Boş hâl** | Sonuç verilmezse yeri kalmaz. Hiç iş yoksa listeye `EmptyState` konur. |
| **Hata hâli** | Yarım kalan iş de kelimeyle yazılır: “Not finished”. Kırmızı ve ünlem yoktur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | Satırın arkasında bir ton belirir, bırakınca yavaşça silinir. Satır yerinden oynamaz. | `motion.press-in` `motion.trace` |

{% tabs %}

{% tab title="React" %}

{% code title="activity-row.css" %}
```css
/* Basınca */
.activity-row__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.activity-row:active .activity-row__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Basınca
<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Ad beceri ve şehirdir, en fazla dört kelime.
- Sonuç ne yapıldığını söyler. Yüzde, not ve yargı yazılmaz.
- Bir listedeki sonuçlar bir iki kelimedir, hepsi sağda durur. Ayrıntı satırın açtığı yerde yazar.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *8 of 10 words* | *80%* |
| Yetişkin | *Said it twice* | *Poor speaking* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Deniz today, list, 3 items
>
> Listening in London 12 minutes ago 8 of 10 words, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Basılan satıra gelir, yalnızca okunanı atlar. |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | Basar. Bağlantı olan satırda yalnızca Enter. |

- İkon süstür, okunmaz. Beceri başlıkta da yazmalı.
- Satırları `List` içine koy ve listeye `label` ver.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ActivityRowExample.tsx" %}
```tsx
import { ListeningIcon, ReadingIcon } from '@tofygo/icons';
import { ActivityRow, Card, List, Timestamp } from '@tofygo/react';

const done = [
  { id: 'a', title: 'Listening in London', at: '2026-12-22T14:40:00Z', result: '8 of 10 words', icon: ListeningIcon },
  { id: 'b', title: 'Reading in Istanbul', at: '2026-12-21T15:05:00Z', result: 'Finished', icon: ReadingIcon },
];

export default function Example({ onOpen }: { onOpen?: (id: string) => void }) {
  return (
    <Card>
      <List label="Deniz this week">
        {done.map(({ id, at, ...activity }) => (
          <ActivityRow key={id} {...activity} time={<Timestamp value={at} />} onPress={() => onOpen?.(id)} />
        ))}
      </List>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ActivityRowExample.tsx" %}
```tsx
import { ListeningIcon, ReadingIcon } from '@tofygo/icons';
import { ActivityRow, Card, List, Timestamp } from '@tofygo/react-native';

const done = [
  { id: 'a', title: 'Listening in London', at: '2026-12-22T14:40:00Z', result: '8 of 10 words', icon: ListeningIcon },
  { id: 'b', title: 'Reading in Istanbul', at: '2026-12-21T15:05:00Z', result: 'Finished', icon: ReadingIcon },
];

export default function Example({ onOpen }: { onOpen?: (id: string) => void }) {
  return (
    <Card>
      <List label="Deniz this week">
        {done.map(({ id, at, ...activity }) => (
          <ActivityRow key={id} {...activity} time={<Timestamp value={at} />} onPress={() => onOpen?.(id)} />
        ))}
      </List>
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
| `title` (zorunlu) | `string` |  | Ne yapıldı: "Listening in London". |
| `time` (zorunlu) | `ReactNode` |  | Ne zaman: `<Timestamp value={at} />` ya da hazır yazı, "Today, 17:40". |
| `result` | `string` |  | Sonuç, kelimeyle: "8 of 10 words". |
| `icon` | `IconData` |  | Etkinliğin türünü gösteren ikon: `ListeningIcon`. |
| `onPress` | `() => void` |  | Verilirse satır buton olur ve ayrıntıyı açar. |
| `href` | `string` |  | Verilirse satır bağlantı olur. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr><tr><td><strong>Timestamp</strong></td><td>Bir anı okuyanın saatine göre yazar ve kendisi tazeler.</td><td><a href="timestamp.md">timestamp.md</a></td><td></td></tr><tr><td><strong>ChildRow</strong></td><td>Listede bir çocuğun satırı: adı ve son yaptığı iş.</td><td><a href="child-row.md">child-row.md</a></td><td></td></tr><tr><td><strong>ReportCard</strong></td><td>Ebeveyne ya da öğretmene bir konuyu anlatan ve yapılacak tek işle biten rapor kartı.</td><td><a href="report-card.md">report-card.md</a></td><td></td></tr><tr><td><strong>ReportBars</strong></td><td>Birkaç sayıyı yan yana koyup en büyüğünü öne çıkaran yatay çubuklar.</td><td><a href="report-bars.md">report-bars.md</a></td><td></td></tr></tbody></table>
