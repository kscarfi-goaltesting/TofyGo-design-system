---
description: "Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar."
icon: table
tone: notice
keywords:
  - "ListItem"
  - "liste satırı liste öğesi"
  - "row list cell settings item"
  - "Veri ve içerik"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ListItem

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 7 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/list-item--belge) |

## Ne zaman kullanılır

- Ayarlar gibi, her satırı bir sayfaya giden listelerde.
- Kısa bir listeden bir şey seçtirmek için.
- Bir bilgiyi adı ve değeriyle göstermek için.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=list-item--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=list-item--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Resimle anlatılan az sayıda seçenek varsa: [Card](card.md)
- Sorunun cevabıysa: [AnswerOption](answer-option.md)
- Bir ayar açılıp kapanıyorsa: [Switch](switch.md)
- Satırlar sütun sütun karşılaştırılıyorsa: [Table](table.md)
- Yalnızca ad ve değer çiftleri okunuyorsa: [DescriptionList](description-list.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/list-item/one-target-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/list-item/one-target-yap.png" alt="Doğru: Satırın tamamı tek bir yere gidiyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Satırın tamamı tek bir yere gidiyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/list-item/one-target-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/list-item/one-target-yapma.png" alt="Yanlış: Satırın içinde bir de buton var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Satırın içinde bir de buton var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Küçük parmak satırla butonu ayıramaz. Ekran okuyucu da iç içe iki kontrolün hangisine bastığını söyleyemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/list-item/short-name-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/list-item/short-name-yap.png" alt="Doğru: Ad kısa, ayrıntı açıklamada."></picture></figure>

{% hint style="success" %}
**Doğru.** Ad kısa, ayrıntı açıklamada.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/list-item/short-name-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/list-item/short-name-yapma.png" alt="Yanlış: Bütün cümle adın içinde."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Bütün cümle adın içinde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Liste yukarıdan aşağıya gözle taranır. Kalın harfli uzun cümleler taranamaz, tek tek okunur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/list-item/value-at-end-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/list-item/value-at-end-yap.png" alt="Doğru: Sonda şu anki değer yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Sonda şu anki değer yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/list-item/value-at-end-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/list-item/value-at-end-yapma.png" alt="Yanlış: Sonda ne yapılacağı yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sonda ne yapılacağı yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Değer, satıra girmeden cevabı verir. "Tap to change" her satırda aynıdır ve oku tekrar eder.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/list-item/no-ranking-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/list-item/no-ranking-yap.png" alt="Doğru: Satır, yapılan işi anlatıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Satır, yapılan işi anlatıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/list-item/no-ranking-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/list-item/no-ranking-yapma.png" alt="Yanlış: Satırlar puana göre sıralanmış."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Satırlar puana göre sıralanmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuklar birbirleriyle karşılaştırılmaz. Sıra numarası, çoğu çocuğa geride kaldığını söyler.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/list-item/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/list-item/parcalar.png" alt="ListItem bileşeninin numaralı parçaları: 1 Satır, 2 İkon, 3 Ad, 4 Sondaki bilgi, 5 Ok"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Satır.** Tamamı dokunulur. Basılı ton yazının iki yanından 12 px taşar.
2. **İkon.** İsteğe bağlı. Yumuşak bir yastığın üstünde durur.
3. **Ad.** Satırın adı. Altına kısa bir açıklama gelebilir.
4. **Sondaki bilgi.** Şu anki değer ya da sayı. Dokunulmaz.
5. **Ok.** Dokunulan satırda kendiliğinden gelir. Seçilen satırda yerini onay işareti alır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Dikey boşluk | Yazı | İkonun yeri | Ara | Varsayılan |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **sm** | 40 px | 16 px | 8 px | 16 px kalın | 24 px | 12 px |  |
| **md** | 48 px | 16 px | 12 px | 18 px kalın | 32 px | 12 px | Yetişkin |
| **lg** | 56 px | 16 px | 12 px | 18 px kalın | 40 px | 16 px | Çocuk |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boy** | Tek satırda 40, 48 ve 56 px. Basılan satır en az 48 px olur. Verilmezse kitle belirler: çocukta 56, yetişkinde 48. Açıklama gelince satır uzar. |
| **Uzun metin** | Ad ve açıklama alt satıra iner, kesilmez. Ad ile sondaki bilgi tek satıra sığmazsa bilgi her boyda alta geçer. |
| **Hizalama** | Yazı, kabın başlığıyla aynı hizada başlar. Kabın iki yanında en az 12 px boşluk olmalı, basılı ton oraya taşar. |
| **Seçim** | `selected` verilen satır seçilebilir. Seçili olan ton, çerçeve ve onay işaretiyle ayrılır; renk tek başına kalmaz. |
| **Kapalıyken** | Okunur ve klavyeyle gelinir ama basılmaz. Ne zaman açılacağı açıklamada yazar, kilit çizilmez. |
| **Bağlantı olan satır** | Web'de `href` verilince satır bağlantı olur. Dışarı çıkan adres yeni sekmede açılır, çocuk ekranında ise basılmaz. |
| **Süs çizgisi** | `divided` satırların arasına çizgi koyar, yüksekliği değiştirmez. Açıklamalı satırlarda boşluk yeter, çizgi gerekmez. |
| **Dar kap** | Satır kabını doldurur. Sondaki bilgi sığmazsa yazının altına geçer. En uzun kelime de sığmazsa yazı ikonun altına iner. |
| **Boş hâl** | Açıklama, ikon ve sondaki bilgi istenirse gelir, verilmeyenin yeri kalmaz. Boş listeyi `EmptyState` anlatır. |
| **Hata hâli** | Satırın hata hâli yoktur. Sorunu açıklama satırında bir cümle ya da bir `Badge` söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | Satırın arkasında bir ton belirir. Satır yerinden oynamaz, liste kıpırdamaz. | `motion.press-in` |
| **Bırakınca** | Ton yavaşça silinir, iz bırakır. | `motion.trace` |
| **Seçilince** | Çerçeve belirir, onay işareti damga gibi hafif eğik gelip düz oturur. | `motion.fade` `motion.check` |

{% tabs %}

{% tab title="React" %}

{% code title="list-item.css" %}
```css
/* Basınca */
.list-item:active .list-item__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

/* Bırakınca */
.list-item__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

/* Seçilince */
.list-item__mark {
  transition: transform var(--tg-motion-check);

  @starting-style {
    transform: rotate(calc(var(--tg-tilt-mark) * -1)) scale(var(--tg-scale-mark));
  }
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, transition, useTokens, type Keyframes } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Basınca
<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>

// Bırakınca
<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>

// Seçilince
// İşaret eğik ve küçük gelir, düz oturur.
const press: Keyframes = {
  from: { transform: [{ rotate: `${-t.tilt.mark}deg` }, { scale: t.scale.mark }] },
  to: { transform: [{ rotate: '0deg' }, { scale: 1 }] },
};

<Animated.View style={animate([press, t.motion.check])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Ad en fazla üç kelime, sonunda nokta yok.
- Açıklama tek kısa cümle.
- Sondaki bilgi değerdir: "English", "Off", "12".
- Kapalı satır neyin eksik olduğunu değil, ne zaman açılacağını söyler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Find the pairs.* | *Can you beat the other kids?* |
| Çocuk | *Opens after your first stamp.* | *Locked. You need 1 stamp.* |
| Yetişkin | *Reminders* | *Tap here to change your reminder settings* |
| Yetişkin | *Finished London, yesterday* | *3rd place, 320 points* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Settings, list, 3 items
>
> Language English, button
>
> Memory Game Find the pairs, button, selected

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Sıradaki satıra gelir. Yalnızca okunan satırı atlar. |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | Basar. Bağlantı olan satırda yalnızca Enter. |

- Listeye `label` verin: ekran okuyucu listenin adını ve kaç satır olduğunu söyler.
- Basılan satırın sonuna buton ya da `Switch` konmaz. Satır tek öğe okunur, ekran okuyucu içindeki butona ulaşamaz.
- Basılan satır en az 48 px yüksektir: satırlar aralıksız dizilir, komşu satıra yanlışlıkla basılmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ListItemExample.tsx" %}
```tsx
import { useState } from 'react';
import { FlashcardsIcon, MemoryGameIcon, SpellSprintIcon } from '@tofygo/icons';
import { Card, Heading, List, ListItem, Stack } from '@tofygo/react';

const games = [
  { id: 'memory', title: 'Memory Game', description: 'Find the pairs.', icon: MemoryGameIcon },
  { id: 'cards', title: 'Flashcards', description: 'Turn the card. Say the word.', icon: FlashcardsIcon },
  { id: 'sprint', title: 'Spell Sprint', description: 'Build the word.', icon: SpellSprintIcon },
];

export default function Example() {
  const [game, setGame] = useState('memory');

  return (
    <Card>
      <Stack gap="sm">
        <Heading level={2}>Pick a game</Heading>
        <List label="Games">
          {games.map(({ id, ...row }) => (
            <ListItem key={id} {...row} selected={id === game} onPress={() => setGame(id)} />
          ))}
        </List>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ListItemExample.tsx" %}
```tsx
import { useState } from 'react';
import { FlashcardsIcon, MemoryGameIcon, SpellSprintIcon } from '@tofygo/icons';
import { Card, Heading, List, ListItem, Stack } from '@tofygo/react-native';

const games = [
  { id: 'memory', title: 'Memory Game', description: 'Find the pairs.', icon: MemoryGameIcon },
  { id: 'cards', title: 'Flashcards', description: 'Turn the card. Say the word.', icon: FlashcardsIcon },
  { id: 'sprint', title: 'Spell Sprint', description: 'Build the word.', icon: SpellSprintIcon },
];

export default function Example() {
  const [game, setGame] = useState('memory');

  return (
    <Card>
      <Stack gap="sm">
        <Heading level={2}>Pick a game</Heading>
        <List label="Games">
          {games.map(({ id, ...row }) => (
            <ListItem key={id} {...row} selected={id === game} onPress={() => setGame(id)} />
          ))}
        </List>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

### ListItem

Tek satır, tek iş. Satırın tamamı dokunulur.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `title` (zorunlu) | `string` |  | Satırda önce okunan söz: bir ad, bir oyun, bir ayar. |
| `description` | `ReactNode` |  | Adın altındaki kısa açıklama. İçine `Timestamp` konabilir: "Last lesson yesterday, 17:40". |
| `icon` | `IconData` |  | Satırın başındaki ikon. |
| `leading` | `ReactNode` |  | İkonun yerine duran parça: Avatar, Image, Stamp. |
| `trailing` | `ReactNode` |  | Sondaki bilgi: Badge, sayı. Dokunulan satırda ok kendiliğinden gelir. Basılan satır ekran okuyucuda tek öğedir: buraya konan buton ya da Switch'e ulaşılmaz. |
| `onPress` | `() => void` |  | Verilirse satır buton olur. |
| `href` | `string` |  | Yalnızca web: satır bağlantı olur. |
| `selected` | `boolean` |  | Verilirse satır seçilebilir olur. Seçilince zemini dolar, sonunda tik belirir. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |
| `size` | `'sm' \| 'md' \| 'lg'` | `child 'lg', adult 'md'` | Yükseklik kontrollerle aynıdır: 40, 48, 56 px. Açıklama varsa uzar. |

### List

Satırların kabı. Ekran okuyucu kaç satır olduğunu söyler.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `children` (zorunlu) | `ReactNode` |  | `ListItem` satırları. |
| `label` | `string` |  | Listenin adı. Üstünde başlık varsa aynısı verilir. `AlertDialog` içinde okunmaz: orada satırlar pencerenin açıklamasıdır. |
| `divided` | `boolean` |  | Satırların arasına süs çizgisi koyar. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `accessibilityLabel` | `string` |  | Ekran okuyucunun söylediği ad. Verilmezse görünen yazı okunur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>ListItem okur: 42 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `list-item.arrow-pull` | 8 px | `ref.size.8` |
| `list-item.bleed` | 12 px | `inner.md` |
| `list-item.border.divider` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `list-item.border.selected` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `list-item.description.default` | çocuk Atkinson Hyperlegible Next 400, 18/1.5, yetişkin Atkinson Hyperlegible Next 400, 15/1.4 | `list-item.description.lg` |
| `list-item.description.sm` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `list-item.description.md` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `list-item.description.lg` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |
| `list-item.fill.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `list-item.fill.selected` | açık `#efe8fb`, koyu `#4a3175` | `surface.selected` |
| `list-item.fill.selected-pressed` | açık `#e3ddfc`, koyu `#3a2462` | `surface.selected-pressed` |
| `list-item.fill.tile` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `list-item.gap.default` | çocuk 16 px, yetişkin 12 px | `list-item.gap.lg` |
| `list-item.gap.sm` | 12 px | `inner.md` |
| `list-item.gap.md` | 12 px | `inner.md` |
| `list-item.gap.lg` | 16 px | `inner.lg` |
| `list-item.height.default` | çocuk 56 px, yetişkin 48 px | `list-item.height.lg` |
| `list-item.height.sm` | 40 px | `size.control.sm` |
| `list-item.height.md` | 48 px | `size.control.md` |
| `list-item.height.lg` | 56 px | `size.control.lg` |
| `list-item.inset` | 8 px | `inner.sm` |
| `list-item.padding-block.default` | 12 px | `list-item.padding-block.lg` |
| `list-item.padding-block.sm` | 8 px | `inner.sm` |
| `list-item.padding-block.md` | 12 px | `inner.md` |
| `list-item.padding-block.lg` | 12 px | `inner.md` |
| `list-item.radius` | 16 px | `radius.inner` |
| `list-item.row-gap` | 8 px | `space.xs` |
| `list-item.text.description` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `list-item.text.disabled` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `list-item.text.title` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `list-item.text-basis` | 120 px | `ref.size.120` |
| `list-item.tile.default` | çocuk 40 px, yetişkin 32 px | `list-item.tile.lg` |
| `list-item.tile.sm` | 24 px | `ref.size.24` |
| `list-item.tile.md` | 32 px | `ref.size.32` |
| `list-item.tile.lg` | 40 px | `ref.size.40` |
| `list-item.tile-radius` | 12 px | `radius.control.xs` |
| `list-item.title.default` | Atkinson Hyperlegible Next 700, 18/1.3 | `list-item.title.lg` |
| `list-item.title.sm` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `list-item.title.md` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `list-item.title.lg` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `list-item.trailing` | Atkinson Hyperlegible Next 700, 15/1.4 | `type.helper-strong` |
| `list-item.wrap-gap` | 4 px | `inner.xs` |

</details>

Doğrudan okuduğu anlamsal değerler: `icon.default` `icon.primary` `icon.reward` `icon.soft` `line-width.divider` `line-width.selected` `radius.bar` `size.touch` `text.soft`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ChildRow</strong></td><td>Listede bir çocuğun satırı: adı ve son yaptığı iş.</td><td><a href="child-row.md">child-row.md</a></td><td></td></tr><tr><td><strong>ActivityRow</strong></td><td>Yapılmış tek bir işin satırı: ne, ne zaman ve sonucu kelimeyle.</td><td><a href="activity-row.md">activity-row.md</a></td><td></td></tr><tr><td><strong>DescriptionList</strong></td><td>Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer.</td><td><a href="description-list.md">description-list.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr><tr><td><strong>Switch</strong></td><td>Bir özelliği açar ya da kapatır ve hemen uygular.</td><td><a href="switch.md">switch.md</a></td><td></td></tr></tbody></table>
