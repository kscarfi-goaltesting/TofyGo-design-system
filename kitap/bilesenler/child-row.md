---
description: "Listede bir çocuğun satırı: adı ve son yaptığı iş."
icon: chart-simple
tone: notice
keywords:
  - "ChildRow"
  - "çocuk satırı öğrenci satırı"
  - "Rapor"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ChildRow

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Rapor](grup-rapor.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=child-row--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=child-row--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/child-row--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Öğretmenin sınıf listesinde.
- Ebeveynin birden çok çocuğu varken hangisine bakacağını seçerken.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Satır bir çocuğu değil, yapılan bir işi anlatıyorsa: [ActivityRow](activity-row.md)
- Çocuk kendi hesabını seçiyorsa: [Card](card.md)
- Birkaç kişi yalnızca küçük işaretleriyle gösteriliyorsa: [AvatarGroup](avatar-group.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/child-row/last-work-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/child-row/last-work-yap.png" alt="Yap: Son yaptığı iş yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Son yaptığı iş yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/child-row/last-work-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/child-row/last-work-yapma.png" alt="Yapma: Puanı ve sırası yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Puanı ve sırası yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sıra numarası sınıftaki çoğu çocuğa geride olduğunu söyler. Son iş ise konuşulacak bir şeydir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/child-row/no-absence-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/child-row/no-absence-yap.png" alt="Yap: Sırada ne olduğu yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Sırada ne olduğu yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/child-row/no-absence-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/child-row/no-absence-yapma.png" alt="Yapma: Kaç gündür gelmediği yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Kaç gündür gelmediği yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Gelmediği günü saymak suçlar. Öğretmenin işine yarayan, çocuğun nereden devam edeceğidir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/child-row/calm-avatar-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/child-row/calm-avatar-yap.png" alt="Yap: Şehir damgası var."></picture></figure>

{% hint style="success" %}
**Yap.** Şehir damgası var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/child-row/calm-avatar-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/child-row/calm-avatar-yapma.png" alt="Yapma: Çocuğun baş harfi uyarı işaretiyle değişmiş."></picture></figure>

{% hint style="danger" %}
**Yapma.** Çocuğun baş harfi uyarı işaretiyle değişmiş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İşaret çocuğu tanıtır. Uyarıya dönerse listede kimin sorunlu olduğu okunur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/child-row/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/child-row/parcalar.png" alt="ChildRow bileşeninin numaralı parçaları: 1 İşaret, 2 Ad, 3 Son iş, 4 Ok"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **İşaret.** Şehir damgası, nesne ya da adın baş harfi. Fotoğraf yoktur.
2. **Ad.** Ebeveynin ya da öğretmenin yazdığı ad.
3. **Son iş.** Ne yaptı ve ne zaman.
4. **Ok.** Satır bir sayfaya gidiyorsa kendiliğinden gelir.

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
| **Boy** | `sm` sık listelerdedir, işareti küçüktür. `md` ve `lg` aynı işareti kullanır, araları açılır. Verilmezse kitle belirler. |
| **Sıra** | Satırlar alfabeyle dizilir. Puana göre dizen bir ayar yoktur. |
| **Uzun metin** | Ad ve son iş alt satıra iner, kesilmez. |
| **Seçim** | `selected` verilen satır seçilebilir. Seçili olan zemin, çerçeve ve onay işaretiyle ayrılır. |
| **Bağlantı** | Web'de `href` verilince satır bağlantı olur, yeni sekmede de açılır. iOS ve Android'de `onPress` kullanılır. |
| **Dar kap** | Satır kabını doldurur. İşaret ezilmez, ad kalan yere sarılır. |
| **Boş hâl** | Henüz iş yapmamış çocukta `activity` bunu söyler: “Ready to start”. Çocuk yoksa listeye `EmptyState` konur. |
| **Hata hâli** | Yoktur: satır çocuğu eksik ya da geride diye işaretlemez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | Satırın arkasında bir ton belirir, bırakınca yavaşça silinir. Satır yerinden oynamaz. | `motion.press-in` `motion.trace` |
| **Seçilince** | Çerçeve ve onay işareti belirir. | `motion.fade` `motion.check` |

{% tabs %}

{% tab title="React" %}

{% code title="child-row.css" %}
```css
/* Basınca */
.child-row__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.child-row:active .child-row__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

/* Seçilince */
.child-row__mark {
  animation:
    tg-settle var(--tg-motion-check) backwards,
    tg-fade var(--tg-motion-fade) backwards;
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

// Basınca
<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>

// Seçilince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check], [fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Son iş geçmiş zamanla yazılır ve günüyle biter.
- Puan, sıra, yüzde ve gelinmeyen gün yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Finished London, yesterday* | *3rd place, 320 points* |
| Yetişkin | *Next: speaking in Istanbul* | *Not active for 6 days* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Class 4B, list, 3 items
>
> Deniz Finished London, yesterday, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Sıradaki satıra gelir. Yalnızca okunan satırı atlar. |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | Basar. Bağlantı olan satırda yalnızca Enter. |

- İşaret süstür: adı satırda yazdığı için ikinci kez okunmaz.
- Satırları `List` içine koy ve listeye `label` ver.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ChildRowExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, ChildRow, List, Stack, Text } from '@tofygo/react';

const children = [
  { name: 'Ada', activity: 'Listening in Tokyo, today', city: 'tokyo' },
  { name: 'Deniz', activity: 'Finished London, yesterday', city: 'london' },
] as const;

export default function Example() {
  const [open, setOpen] = useState<string>();
  return (
    <Card>
      <Stack gap="md">
        <List label="Class 4B">
          {children.map(({ name, activity, city }) => (
            <ChildRow key={name} name={name} activity={activity} avatar={{ city }} onPress={() => setOpen(name)} />
          ))}
        </List>
        {open && <Text>{`${open}’s report is open.`}</Text>}
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ChildRowExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, ChildRow, List, Stack, Text } from '@tofygo/react-native';

const children = [
  { name: 'Ada', activity: 'Listening in Tokyo, today', city: 'tokyo' },
  { name: 'Deniz', activity: 'Finished London, yesterday', city: 'london' },
] as const;

export default function Example() {
  const [open, setOpen] = useState<string>();
  return (
    <Card>
      <Stack gap="md">
        <List label="Class 4B">
          {children.map(({ name, activity, city }) => (
            <ChildRow key={name} name={name} activity={activity} avatar={{ city }} onPress={() => setOpen(name)} />
          ))}
        </List>
        {open && <Text>{`${open}’s report is open.`}</Text>}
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
| `name` (zorunlu) | `string` |  | Ebeveynin ya da öğretmenin yazdığı ad. |
| `activity` (zorunlu) | `string` |  | Son yapılan iş: "Finished London, yesterday". |
| `avatar` | `Pick<AvatarProps, 'color' \| 'city' \| 'item'>` |  | Çocuğun küçük resmi: renk, şehir ya da eşya. Fotoğraf kullanılmaz. |
| `onPress` | `() => void` |  | Verilirse satır buton olur. |
| `href` | `string` |  | Yalnızca web: satır bağlantı olur. |
| `selected` | `boolean` |  | Verilirse satır seçilebilir olur. Seçilince zemini dolar, sonunda tik belirir. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |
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

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr><tr><td><strong>ActivityRow</strong></td><td>Yapılmış tek bir işin satırı: ne, ne zaman ve sonucu kelimeyle.</td><td><a href="activity-row.md">activity-row.md</a></td><td></td></tr><tr><td><strong>Avatar</strong></td><td>Kişinin damga biçimindeki küçük işareti: baş harfi, şehir damgası ya da eşyası.</td><td><a href="avatar.md">avatar.md</a></td><td></td></tr><tr><td><strong>ReportCard</strong></td><td>Ebeveyne ya da öğretmene bir konuyu anlatan ve yapılacak tek işle biten rapor kartı.</td><td><a href="report-card.md">report-card.md</a></td><td></td></tr></tbody></table>
