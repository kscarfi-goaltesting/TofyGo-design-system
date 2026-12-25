---
description: "Uzun listenin üstünde durur, seçileni hemen uygular ve kalan sayıyı yazar."
icon: pen-to-square
tone: calm
keywords:
  - "FilterBar"
  - "süzgeç çubuğu filtre çubuğu"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# FilterBar

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=filter-bar--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=filter-bar--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 6 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/filter-bar--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Listede yirmiden çok kayıt varsa ve kişi bir bölümünü arıyorsa.
- Kayıtlar iki ya da üç ayrı yönden ayrılıyorsa: sınıf, beceri, hafta.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Kişi aradığının adını biliyorsa: [SearchField](search-field.md)
- Tek ayrım varsa ve üç dört değeri varsa: [SegmentedControl](segmented-control.md)
- Seçim bir formun parçasıysa: [MultiSelect](multi-select.md)
- Satırlar yalnızca sıralanacaksa: başlığa basılır: [Table](table.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/filter-bar/say-what-is-left-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/filter-bar/say-what-is-left-yap.png" alt="Yap: Kalan sayı süzgeçlerin yanında yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Kalan sayı süzgeçlerin yanında yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/filter-bar/say-what-is-left-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/filter-bar/say-what-is-left-yapma.png" alt="Yapma: Seçimden sonra ne kaldığı yazmıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Seçimden sonra ne kaldığı yazmıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi seçimin işe yaradığını listeyi saymadan görür. Ekran okuyucu da bu sözü söyler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/filter-bar/few-filters-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/filter-bar/few-filters-yap.png" alt="Yap: En çok kullanılan üç süzgeç."></picture></figure>

{% hint style="success" %}
**Yap.** En çok kullanılan üç süzgeç.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/filter-bar/few-filters-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/filter-bar/few-filters-yapma.png" alt="Yapma: Her sütun için bir süzgeç, iki satır buton."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her sütun için bir süzgeç, iki satır buton.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çok süzgeç arasında doğru olanı bulmak, listede aramaktan uzun sürer.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/filter-bar/plain-names-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/filter-bar/plain-names-yap.png" alt="Yap: Süzgecin adı tek sözcük."></picture></figure>

{% hint style="success" %}
**Yap.** Süzgecin adı tek sözcük.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/filter-bar/plain-names-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/filter-bar/plain-names-yapma.png" alt="Yapma: Ad bir cümle: &quot;Select a class&quot;."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ad bir cümle: "Select a class".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Seçim adın yanına yazılır. Uzun adda seçime yer kalmaz ve seçilen kesilir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/filter-bar/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/filter-bar/parcalar.png" alt="FilterBar bileşeninin numaralı parçaları: 1 Süzgeç, 2 Seçili süzgeç, 3 Kalan sonuç, 4 Hepsini temizle"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Süzgeç.** Seçim yokken yalnızca adını yazar.
2. **Seçili süzgeç.** Adını ve ilk seçimi yazar, kenarı ve zemini değişir. Kalanlar sayıyla durur.
3. **Kalan sonuç.** Listede kaç kaydın kaldığı.
4. **Hepsini temizle.** İlk seçimle gelir, seçim kalmayınca gider.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **sm** | 40 px | 14 px | 12 px | 16 px |  |
| **md** | 48 px | 16 px | 16 px | 18 px | Yetişkin |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Uygulama** | Her seçim hemen uygulanır. "Uygula" butonu yoktur; yanlış seçim aynı yerden geri alınır. |
| **Tek ve çok seçim** | `multiple` verilen süzgeçte liste açık kalır, birden çok satır seçilir. Tek seçimde liste kapanır; seçili satıra yeniden basmak seçimi kaldırır. |
| **Uzun liste** | On ikiden çok seçenekte listenin üstünde arama durur. |
| **Dar kap** | Kap 600 pikselden darsa süzgeçler tek butona iner: "Filters: 2". Hepsi aynı panelde, başlıklarının altında durur. |
| **Uzun metin** | Seçilenin adı 320 pikselden sonra kısalır, sayı görünür kalır. Tam adı listede yazar ve okunur. Liste, butonu dar olsa da en az 240 pikseldir: kelime bölünmez. |
| **Çok süzgeç** | Geniş kapta da iki satırı aşacaksa tek butona iner. |
| **Boş hâl** | Kayıt kalmazsa listenin yerine ne yapılacağını yazan bir cümle koy. Süzgeçler yerinde kalır. |
| **Hata hâli** | Kendisinin hatası yoktur. Liste yüklenemediyse listenin yerinde `ErrorState` durur, seçim silinmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Süzgece basılır** | Buton hafif iner, zemini koyulaşır; okun ucu döner. | `motion.press-in` `motion.press-out` `motion.open` |
| **Liste açılır** | Butonun altından büyür, aynı yere döner. | `motion.open` `motion.close` |
| **İlk seçim yapılır** | "Clear all" yerinde belirir. Yeri baştan ayrıldığı için liste kaymaz. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="filter-bar.css" %}
```css
/* Süzgece basılır */
.filter-bar {
  transition: transform var(--tg-motion-press-out);
}

.filter-bar:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.filter-bar:active .filter-bar__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

.filter-bar__panel {
  transition: transform var(--tg-motion-open);

  @starting-style {
    transform: translateY(calc(var(--tg-offset-enter) * -1));
  }
}

/* Liste açılır */
.filter-bar__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.filter-bar__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}

/* İlk seçim yapılır */
.filter-bar {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, rise, transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Süzgece basılır
<Animated.View
  style={[
    { transform: [{ translateY: pressed ? t.offset.press : 0 }] },
    transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
  ]}
/>

<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>

<Animated.View style={animate([rise(-t.offset.enter), t.motion.open])} />

// Liste açılır
<Animated.View
  style={[
    { transformOrigin: origin, opacity: open ? 1 : 0, transform: [{ scale: open ? 1 : t.overlay.scale }] },
    transitions([open ? t.motion.open : t.motion.close, 'transform'], [t.motion.fade, 'opacity']),
  ]}
/>

// İlk seçim yapılır
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Süzgecin adı tek sözcüktür: Class, Skill, Week.
- Sonuç sayıyla başlar ve neyin sayıldığını söyler.
- Boş sonuçta ne yapılacağı yazılır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *4 reports* | *Showing 4 of 12 results* |
| Yetişkin | *Skill* | *Please select a skill* |
| Yetişkin | *No report has all of these. Take one filter out.* | *No results found.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Filter reports, group
>
> Skill: Reading, 1 more, button
>
> 4 reports

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Süzgeçleri, sonra "Clear all" butonunu gezer. |
| <kbd>Enter ya da Boşluk</kbd> | Listeyi açar. Listede satırı seçer ya da bırakır. |
| <kbd>Ok tuşları</kbd> | Listede satırlar arasında gezer. |
| <kbd>Esc</kbd> | Listeyi kapatır, odak süzgecin butonuna döner. |

- Seçimden sonra değişen sonuç bir kez söylenir. Uygulama sonucu başka bir nedenle değiştirirse susar.
- "Clear all" basılınca odak ilk süzgece geçer ve "All filters are clear." söylenir.
- Seçili süzgeç renkten başka seçilenin adıyla da ayrılır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="FilterBarExample.tsx" %}
```tsx
import { useState } from 'react';
import { FilterBar, List, ListItem, Stack, Text } from '@tofygo/react';

const filters = [
  {
    id: 'skill',
    label: 'Skill',
    multiple: true,
    options: [
      { value: 'reading', label: 'Reading' },
      { value: 'writing', label: 'Writing' },
    ],
  },
  {
    id: 'week',
    label: 'Week',
    options: [
      { value: 'this', label: 'This week' },
      { value: 'last', label: 'Last week' },
    ],
  },
];

interface Report {
  id: string;
  title: string;
  skill: string;
  week: string;
}

export default function Example({ reports = [] }: { reports?: Report[] }) {
  const [value, setValue] = useState<Readonly<Record<string, readonly string[]>>>({});
  const { skill = [], week = [] } = value;
  const left = reports.filter((report) => (skill.length === 0 || skill.includes(report.skill)) && (week.length === 0 || week.includes(report.week)));
  return (
    <Stack align="stretch">
      <FilterBar label="Filter reports" filters={filters} value={value} onChange={setValue} result={`${left.length} reports`} />
      {left.length > 0 ? (
        <List label="Reports" divided>
          {left.map((report) => (
            <ListItem key={report.id} title={report.title} />
          ))}
        </List>
      ) : (
        <Text tone="soft">No report has all of these. Take one filter out.</Text>
      )}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="FilterBarExample.tsx" %}
```tsx
import { useState } from 'react';
import { FilterBar, List, ListItem, Stack, Text } from '@tofygo/react-native';

const filters = [
  {
    id: 'skill',
    label: 'Skill',
    multiple: true,
    options: [
      { value: 'reading', label: 'Reading' },
      { value: 'writing', label: 'Writing' },
    ],
  },
  {
    id: 'week',
    label: 'Week',
    options: [
      { value: 'this', label: 'This week' },
      { value: 'last', label: 'Last week' },
    ],
  },
];

interface Report {
  id: string;
  title: string;
  skill: string;
  week: string;
}

export default function Example({ reports = [] }: { reports?: Report[] }) {
  const [value, setValue] = useState<Readonly<Record<string, readonly string[]>>>({});
  const { skill = [], week = [] } = value;
  const left = reports.filter((report) => (skill.length === 0 || skill.includes(report.skill)) && (week.length === 0 || week.includes(report.week)));
  return (
    <Stack align="stretch">
      <FilterBar label="Filter reports" filters={filters} value={value} onChange={setValue} result={`${left.length} reports`} />
      {left.length > 0 ? (
        <List label="Reports" divided>
          {left.map((report) => (
            <ListItem key={report.id} title={report.title} />
          ))}
        </List>
      ) : (
        <Text tone="soft">No report has all of these. Take one filter out.</Text>
      )}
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
| `label` (zorunlu) | `string` |  | Neyi süzdüğü: "Filter reports". Ekran okuyucu söyler, dar kapta panelin başlığıdır. |
| `filters` (zorunlu) | `readonly FilterOption[]` |  | Süzgeçler, soldan sağa. En çok kullanılan başta. |
| `value` | `FilterValue` |  | Seçilenler: `{ skill: ['reading'] }`. Verilirse siz yönetirsiniz. |
| `defaultValue` | `FilterValue` | `{}` | İlk seçilenler. |
| `onChange` | `(value: FilterValue) => void` |  | Seçim değişince bütün süzgeçlerle çalışır. Boş süzgeç yazılmaz. |
| `result` | `string` |  | Kalan sonuç: "12 reports". Yanında görünür, değişince ekran okuyucu söyler. |
| `size` | `'sm' \| 'md'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

### FilterOption

Bir süzgeç: adı ve seçenekleri.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Süzgecin adı: "Skill". |
| `options` (zorunlu) | `readonly ChoiceOption[]` |  | Seçenekler. |
| `multiple` | `boolean` |  | Birden çok seçilebilsin mi? |

### ChoiceOption

Seçenekli alanlarda bir seçenek.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `value` (zorunlu) | `string` |  | Seçilince `onChange` ile gelen değer. |
| `label` (zorunlu) | `string` |  | Ekranda görünen ad. |
| `description` | `string` |  | Adın altındaki kısa açıklama. |
| `icon` | `IconData` |  | Adın yanındaki ikon. |
| `lang` | `string` |  | Etiket ekranın dilinden başka dildeyse o dil: "tr", "de". Ekran okuyucu onu o dilde söyler. |
| `disabled` | `boolean` |  | Şimdilik seçilemez. |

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

<summary>FilterBar okur: 10 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `field.height.sm` | 40 px | `size.control.sm` |
| `field.height.md` | 48 px | `size.control.md` |
| `filter-bar.chosen.border` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `filter-bar.chosen.fill` | açık `#efe8fb`, koyu `#4a3175` | `surface.selected` |
| `filter-bar.chosen.pressed` | açık `#e3ddfc`, koyu `#3a2462` | `surface.selected-pressed` |
| `filter-bar.gap` | 8 px | `space.xs` |
| `filter-bar.max-width` | 320 px | `ref.size.320` |
| `filter-bar.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `filter-bar.result-gap` | 16 px | `space.sm` |
| `filter-bar.type` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.fade` `motion.press-out` `size.touch` `text.default`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>MultiSelect</strong></td><td>Bir listeden birden çok seçim; seçilenler tek satırda ilk adla ve kalanın sayısıyla özetlenir.</td><td><a href="multi-select.md">multi-select.md</a></td><td></td></tr><tr><td><strong>SearchField</strong></td><td>Bir listede ad ya da kelime aratır; yazdıkça sonuç gelir.</td><td><a href="search-field.md">search-field.md</a></td><td></td></tr><tr><td><strong>Table</strong></td><td>Aynı türden kayıtları sütunlarla yan yana gösterir; dar kapta her satır bir kart olur.</td><td><a href="table.md">table.md</a></td><td></td></tr><tr><td><strong>Chip</strong></td><td>Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket.</td><td><a href="chip.md">chip.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr></tbody></table>
