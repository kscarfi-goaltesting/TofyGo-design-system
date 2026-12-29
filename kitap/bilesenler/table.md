---
description: "Aynı türden kayıtları sütunlarla yan yana gösterir; dar kapta her satır bir karta ya da sıkı bir satıra döner."
icon: table
tone: notice
keywords:
  - "Table"
  - "tablo sütunlar kayıtlar yapışan başlık sıkı satır"
  - "data grid columns rows sort sticky header compact"
  - "Veri ve içerik"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Table

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Yetişkin | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/table--belge) |

## Ne zaman kullanılır

- Yetişkin birkaç kaydı aynı sütunlara bakarak karşılaştırır: kelime listeleri, haftalar.
- Satırlar sıralanır ya da birkaçı birlikte seçilir.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=table--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=table--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Tek bir kaydın bilgileri gösterilecekse: [DescriptionList](description-list.md)
- Satırda yalnızca bir ad ve bir ok varsa: [ListItem](list-item.md)
- Çocukların başarısı sıralanacaksa. Hiçbir ekranda sıralama ve kıyas yoktur
- Çocuk ekranında. Sütunlu bilgi çocuğa göre değildir: [Card](card.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/table/numbers-end-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/table/numbers-end-yap.png" alt="Doğru: Sayılar sütunun sonuna yaslı."></picture></figure>

{% hint style="success" %}
**Doğru.** Sayılar sütunun sonuna yaslı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/table/numbers-end-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/table/numbers-end-yapma.png" alt="Yanlış: Sayılar yazı gibi başa yaslı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sayılar yazı gibi başa yaslı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Basamaklar alt alta gelince büyük sayı bakar bakmaz ayrılır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/table/no-ranking-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/table/no-ranking-yap.png" alt="Doğru: Tablo konuları gösteriyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Tablo konuları gösteriyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/table/no-ranking-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/table/no-ranking-yapma.png" alt="Yanlış: Tablo öğrencileri sıraya diziyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Tablo öğrencileri sıraya diziyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** TofyGo hiçbir ekranda çocukları birbiriyle kıyaslamaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/table/more-than-one-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/table/more-than-one-yap.png" alt="Doğru: Tek kayıt ad ve değer olarak yazılı."></picture></figure>

{% hint style="success" %}
**Doğru.** Tek kayıt ad ve değer olarak yazılı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/table/more-than-one-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/table/more-than-one-yapma.png" alt="Yanlış: Tek satır için başlıklı tablo kurulmuş."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Tek satır için başlıklı tablo kurulmuş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Karşılaştırılacak ikinci satır yoksa sütun başlığı yalnızca kalabalıktır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/table/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/table/parcalar.png" alt="Table bileşeninin numaralı parçaları: 1 Ad, 2 Seçilen sayısı, 3 Sütun başlığı, 4 Sıralama, 5 Seçme kutusu, 6 Satır"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Ad.** Tablonun neyi gösterdiği.
2. **Seçilen sayısı.** Seçim varken görünür ve duyurulur.
3. **Sütun başlığı.** Değerlerin ne olduğu. Sayı sütununda değer gibi sona yaslanır.
4. **Sıralama.** Basınca satırlar o sütuna göre dizilir. Sıralı sütunun oku mordur.
5. **Seçme kutusu.** Satırın adıyla okunur.
6. **Satır.** Bir kayıt. Adı kalın yazılan `primary` sütunudur. Seçilince zemini mora döner.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Satır | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **xs** | 40 px | 24 px | 16 px | 15 px |  |
| **sm** | 48 px | 24 px | 16 px | 16 px |  |
| **md** | 56 px | 24 px | 16 px | 18 px | Yetişkin |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | 600 px altında her satır bir karttır. Başlığı `primary` sütunudur, öbür sütunların adı değerin yanında yazar. Seçme ve sıralama kartların üstünde tek satırdır. |
| **Sıkı satır** | `narrow="rows"` kalabalık liste içindir. Dar kapta ad üstte, bilgiler altında tek satırdadır ve satır 72 px kalır. Satırın her yeri seçer. |
| **Yapışan başlık** | `stickyHeader` ile sayfa kayarken sütun adları üstte kalır. `PageHeader sticky` varsa onun hemen altına yapışır, tablo bitince birlikte gider. |
| **Kısa ekran** | 600 px’ten kısa ekranda hiçbir şey yapışmaz: yan yatmış telefonda satırlara yer kalmalıdır. |
| **Durum** | Sütunun `mark` işlevi değerin yanına kısa bir etiket koyar: “On its way”. Sıkı satırda etiket adın yanında durur, satır uzamaz. |
| **Boş bilgi** | `none` boş hücrede yazacak kelimedir: “None”. Sıkı satırda boş bilgi hiç yazılmaz ve okunmaz. |
| **Sütunların eni** | `primary` sütunu iki, öbürleri birer pay alır. Başka bir oran için sütuna `share` verin. En, içerikten gelmediği için satırlar yüklenince başlıklar kaymaz. |
| **Boylar** | Satır 40, 48 ya da 56 px’tir. İçine konan bir Badge satırı uzatmaz. |
| **Sıralama** | Geniş kapta başlığa basılır. Dar kapta sütun listeden, yön yanındaki butondan seçilir. Büyük yazıda bu ikisi alt satıra iner. Sıralanan tek sütun varsa yerlerinde başlığın kendi butonu durur. Satırları uygulama sıralar. |
| **Seçme** | `selected` verilince kutular gelir. Hepsini seçen kutu, satırların kutularıyla aynı sütunda en üsttedir. Başka sayfada seçilen satırlar korunur. |
| **Yüklenirken** | Satır yoksa dört yer tutucu durur, gelecek satır ya da kartla aynı boyda. Satır varsa yenisi gelene kadar yerinde kalır. |
| **Boş hâl** | Kayıt yoksa `empty` görünür. Verilmezse “No rows yet.” yazar. |
| **Uzun metin** | Hücredeki yazı alt satıra iner, kesilmez. Tablo yana kaymaz. Sıkı satır da uzun bilgide uzar. |
| **Hata hâli** | Tablonun hata hâli yoktur. Kayıtlar gelemezse tablonun yerine `Alert` ve yeniden deneme butonu konur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Sıralama değişince** | Yeri değişen satır yeni yerinde belirir, öbürleri durur. Satırlar birbirinin üstünden geçmez. | `motion.fade` |
| **Satır eklenince** | Yeni satır yerinde belirir, öbürleri kayarak ona yer açar. | `motion.fade` `motion.slide` |
| **Satırın durumu gelince** | Etiket değerin yanında yerine oturur. Satır uzamaz, öbürleri kıpırdamaz. | `motion.fade` `motion.place` |
| **Yükleme bitince** | Yer tutucu, gelen satırların üstünden solar. | `motion.close` |

{% tabs %}

{% tab title="React" %}

{% code title="table.css" %}
```css
/* Sıralama değişince */
.table {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Satır eklenince */
.table__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

.table__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Satırın durumu gelince */
.table__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Yükleme bitince */
.table[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, settleFrom, transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Sıralama değişince
<Animated.View style={animate([fade, t.motion.fade])} />

// Satır eklenince
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />

// Satırın durumu gelince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

// Yükleme bitince
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Sütun adı bir ya da iki kelimedir.
- Tablonun adı satırların ne olduğunu söyler.
- Boş hâl ne yapılacağını söyler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Word lists* | *Data table* |
| Yetişkin | *No word lists yet.* | *No data found.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Word lists, table, 5 rows, 4 columns
>
> Sort by Words, button
>
> Words, descending order
>
> Select Animals, checkbox, checked
>
> Select Ada, On its way, Last task: The blue boat, checkbox

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Sıralama butonları ve seçme kutuları arasında gezer. |
| <kbd>Enter ya da Boşluk</kbd> | Sütunu sıralar. Yeniden basınca ters çevirir. |
| <kbd>Boşluk</kbd> | Satırı seçer ya da bırakır. |

- Geniş kapta gerçek `table`, dar kapta liste ve ad değer çiftleri çizilir. İkisi de kendi rolüyle okunur.
- Dar kapta “Sort by” ve “Select all rows” yazmaz, ama ekran okuyucu ikisini de söyler.
- Klavyeyle gelinen satır yapışan başlığın altında kalmaz, sayfa onu açığa çıkarır.
- Native ekran okuyucusu tablo gezinmesi sunmaz: hücreler sırayla okunur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="TableExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Stack, Table, type TableColumn, type TableSort } from '@tofygo/react';

interface WordList {
  id: string;
  name: string;
  words: number;
}
const lists: WordList[] = [
  { id: 'animals', name: 'Animals', words: 24 },
  { id: 'city', name: 'In the city', words: 32 },
  { id: 'food', name: 'Food and drinks', words: 18 },
];
const columns: TableColumn<WordList>[] = [
  { id: 'name', header: 'Word list', cell: (row) => row.name, primary: true, sortable: true },
  { id: 'words', header: 'Words', cell: (row) => row.words, align: 'end', sortable: true },
];

export default function Example() {
  const [sort, setSort] = useState<TableSort>({ column: 'name', direction: 'ascending' });
  const [selected, setSelected] = useState<string[]>([]);
  const turn = sort.direction === 'ascending' ? 1 : -1;
  const rows = [...lists].sort((a, b) => turn * (sort.column === 'words' ? a.words - b.words : a.name.localeCompare(b.name)));
  return (
    <Stack gap="md">
      <Table caption="Word lists" columns={columns} rows={rows} rowId={(row) => row.id} rowLabel={(row) => row.name} sort={sort} onSortChange={setSort} selected={selected} onSelectedChange={setSelected} />
      <Button disabled={selected.length === 0}>Give to the class</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="TableExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Stack, Table, type TableColumn, type TableSort } from '@tofygo/react-native';

interface WordList {
  id: string;
  name: string;
  words: number;
}
const lists: WordList[] = [
  { id: 'animals', name: 'Animals', words: 24 },
  { id: 'city', name: 'In the city', words: 32 },
  { id: 'food', name: 'Food and drinks', words: 18 },
];
const columns: TableColumn<WordList>[] = [
  { id: 'name', header: 'Word list', cell: (row) => row.name, primary: true, sortable: true },
  { id: 'words', header: 'Words', cell: (row) => row.words, align: 'end', sortable: true },
];

export default function Example() {
  const [sort, setSort] = useState<TableSort>({ column: 'name', direction: 'ascending' });
  const [selected, setSelected] = useState<string[]>([]);
  const turn = sort.direction === 'ascending' ? 1 : -1;
  const rows = [...lists].sort((a, b) => turn * (sort.column === 'words' ? a.words - b.words : a.name.localeCompare(b.name)));
  return (
    <Stack gap="md">
      <Table caption="Word lists" columns={columns} rows={rows} rowId={(row) => row.id} rowLabel={(row) => row.name} sort={sort} onSortChange={setSort} selected={selected} onSelectedChange={setSelected} />
      <Button disabled={selected.length === 0}>Give to the class</Button>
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
| `caption` (zorunlu) | `string` |  | Tablonun adı. Ekranda görünür. |
| `columns` (zorunlu) | `readonly TableColumn<Row>[]` |  | Soldan sağa dizilir. Dar kapta `primary` olan kartın başlığı, kalanı altındaki satırlardır. |
| `rows` (zorunlu) | `readonly Row[]` |  | Satırların verisi. Sıralamayı siz yaparsınız. |
| `rowId` (zorunlu) | `(row: Row) => string` |  | Satırın değişmeyen kimliğini verir. |
| `rowLabel` (zorunlu) | `(row: Row) => string` |  | Satırın adı. Seçme kutusu ve kart bununla okunur. |
| `hideCaption` | `boolean` |  | Yanında aynı başlık varsa adı görünmez yapar. |
| `sort` | `TableSort \| null` |  | Şimdiki sıralama. Sıralama yoksa `null`. |
| `onSortChange` | `(sort: TableSort) => void` |  | Başlığa basılınca yeni sıralamayla çalışır. |
| `selected` | `readonly string[]` |  | Verilirse satırların başına seçme kutusu gelir. |
| `onSelectedChange` | `(ids: string[]) => void` |  | Seçim değişince satır kimlikleriyle çalışır. |
| `loading` | `boolean` |  | Veri beklenirken `true`. Yeri baştan ayrılır, sayfa zıplamaz. |
| `empty` | `ReactNode` |  | Satır yokken görünen parça, çoğunlukla EmptyState. |
| `size` | `'xs' \| 'sm' \| 'md'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `stickyHeader` | `boolean` | `false` | Sayfa kayarken sütun adları ekranın üstünde kalır. Yalnızca geniş kapta; 600 pikselden kısa ekranda yapışmaz. |
| `narrow` | `'cards' \| 'rows'` | `'cards'` | Dar kaptaki biçim. `cards`: her satır bir kart. `rows`: ad üstte, bilgiler altında tek satırda. Kalabalık liste için. |

### TableColumn

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `header` (zorunlu) | `string` |  | Sütun başlığı. |
| `cell` (zorunlu) | `(row: Row) => ReactNode` |  | Satırdan hücrenin içeriğini çizer. |
| `align` | `'start' \| 'end'` |  | Sayı sütunu sona yaslanır. |
| `primary` | `boolean` |  | Dar kapta kartın başlığı olan sütun. Bir tane. |
| `sortable` | `boolean` |  | Başlığına basınca sıralansın mı? |
| `share` | `number` |  | Geniş kapta sütunun payı. Verilmezse satırın adı olan sütun iki, öbürleri bir pay alır. Satırlar gelince sütunlar yerinden oynamaz. |
| `none` | `string` |  | Hücre boşsa geniş kapta ve kartta yazan kelime: "None". Sıkı satırda boş bilgi hiç yazılmaz. |
| `mark` | `(row: Row) => TableMark \| null \| undefined` |  | Değerin yanındaki kısa durum. Sıkı satırda adın yanında durur, satır uzamaz. |
| `strong` | `boolean` |  | Sıkı satırda kalın yazılır: adı yazmayan iki bilgi birbirinden böyle ayrılır. |

### TableMark

Değerin yanındaki kısa durum: "On its way".

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Bir ile üç kelime. |
| `tone` | `'neutral' \| 'primary' \| 'secondary' \| 'correct' \| 'not-yet' \| 'info' \| 'accent' \| 'danger' \| 'inverse'` |  | Badge tonu. Anlamı kelime taşır. |

### TableSort

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `column` (zorunlu) | `string` |  | Sıralanan sütunun kimliği. |
| `direction` (zorunlu) | `'ascending' \| 'descending'` |  | Artan ya da azalan. |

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

<summary>Table okur: 41 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `badge.height.sm` | 28 px | `ref.size.28` |
| `table.caption` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `table.card-gap` | 8 px | `space.xs` |
| `table.cell-block.xs` | 4 px | `ref.size.4` |
| `table.cell-block.sm` | 8 px | `ref.size.8` |
| `table.cell-block.md` | 12 px | `ref.size.12` |
| `table.cell-gap` | 16 px | `space.sm` |
| `table.divider` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `table.fill` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `table.gap` | 16 px | `space.sm` |
| `table.ground` | açık `#f7f5ff`, koyu `#241640` | `surface.canvas` |
| `table.head-line` | 2 px | `line-width.divider` |
| `table.header` | Atkinson Hyperlegible Next 700, 15/1.4 | `type.helper-strong` |
| `table.line.fact` | Atkinson Hyperlegible Next 400, 16/1.2 | `type.field.sm` |
| `table.line.name` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `table.line.row` | 72 px | `ref.size.72` |
| `table.line.strong` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `table.line.text-gap` | 4 px | `ref.size.4` |
| `table.order-basis` | 10 |  |
| `table.padding` | 16 px | `space.sm` |
| `table.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `table.radius` | 24 px | `radius.card` |
| `table.row.xs` | 40 px | `ref.size.40` |
| `table.row.sm` | 48 px | `ref.size.48` |
| `table.row.md` | 56 px | `ref.size.56` |
| `table.select` | 48 px | `size.touch` |
| `table.selected` | açık `#efe8fb`, koyu `#4a3175` | `surface.selected` |
| `table.selected-border` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `table.selected-pressed` | açık `#e3ddfc`, koyu `#3a2462` | `surface.selected-pressed` |
| `table.soft` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `table.sort-gap` | 4 px | `inner.xs` |
| `table.sort-pad` | 8 px | `ref.size.8` |
| `table.sort-radius` | 12 px | `radius.control.xs` |
| `table.sorted` | açık `#8350da`, koyu `#b596e9` | `icon.primary` |
| `table.strong.xs` | Atkinson Hyperlegible Next 700, 15/1.2 | `type.control.xs` |
| `table.strong.sm` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `table.strong.md` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `table.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `table.type.xs` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `table.type.sm` | Atkinson Hyperlegible Next 400, 16/1.2 | `type.field.sm` |
| `table.type.md` | Atkinson Hyperlegible Next 400, 18/1.2 | `type.field.md` |

</details>

Doğrudan okuduğu anlamsal değerler: `border.focus` `layer.raised` `line-width.control` `line-width.focus` `line-width.selected` `motion.fade` `motion.place` `size.control.xs` `size.touch` `type.helper`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>DescriptionList</strong></td><td>Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer.</td><td><a href="description-list.md">description-list.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr><tr><td><strong>Pagination</strong></td><td>Uzun bir listeyi sayfalara böler ve sayfalar arasında gezdirir.</td><td><a href="pagination.md">pagination.md</a></td><td></td></tr><tr><td><strong>EmptyState</strong></td><td>Henüz içerik yokken ne olacağını ve ilk adımı gösteren boş ekran.</td><td><a href="empty-state.md">empty-state.md</a></td><td></td></tr><tr><td><strong>Checkbox</strong></td><td>Tek bir evet ya da hayır sorar: kutu işaretliyse evet, boşsa hayır.</td><td><a href="checkbox.md">checkbox.md</a></td><td></td></tr></tbody></table>
