---
description: "İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur."
icon: align-left
tone: record
keywords:
  - "Card"
  - "kart kutu"
  - "panel tile container box"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Card

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/card--belge) |

## Ne zaman kullanılır

- Bir şehri, oyunu ya da sınıfı özetlemek için.
- Birkaç seçenek arasından birini kartla seçtirmek için.
- Formu ya da raporu zeminden ayırmak için.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=card--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=card--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Alt alta çok sayıda benzer satır varsa: [ListItem](list-item.md)
- Bir oyuna girilecekse: [GameCard](game-card.md)
- Marka rengiyle büyük bir an anlatılacaksa: [Surface](surface.md)
- Sorunun şıkkıysa: [AnswerOption](answer-option.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/card/one-action-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/card/one-action-yap.png" alt="Doğru: Kartın tamamı dokunuluyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Kartın tamamı dokunuluyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/card/one-action-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/card/one-action-yapma.png" alt="Yanlış: Dokunulan kartın içinde bir buton daha var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Dokunulan kartın içinde bir buton daha var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İki hedef üst üste gelince parmak yanlış olana basar. Ekran okuyucu da iç içe iki buton duyar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/card/one-sentence-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/card/one-sentence-yap.png" alt="Doğru: Bir ad, bir cümle."></picture></figure>

{% hint style="success" %}
**Doğru.** Bir ad, bir cümle.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/card/one-sentence-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/card/one-sentence-yapma.png" alt="Yanlış: Kartın içi paragraf dolu."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kartın içi paragraf dolu.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kart bir özettir. Uzun metin açılan ekranda okunur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/card/no-card-in-card-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/card/no-card-in-card-yap.png" alt="Doğru: Kartın içinde boşlukla ayrılmış satırlar."></picture></figure>

{% hint style="success" %}
**Doğru.** Kartın içinde boşlukla ayrılmış satırlar.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/card/no-card-in-card-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/card/no-card-in-card-yapma.png" alt="Yanlış: Kartın içinde kart."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kartın içinde kart.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İç içe kutular ekranı bir panele çevirir ve her kenar dikkat ister.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/card/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/card/parcalar.png" alt="Card bileşeninin numaralı parçaları: 1 Kutu, 2 İçerik, 3 Onay işareti"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Kutu.** 24 px köşe. Gölge yoktur, zemin rengiyle ayrılır.
2. **İçerik.** En çok bir ikon, bir ad ve bir cümle.
3. **Onay işareti.** Yalnızca seçili kartta. Kenar da kalınlaşır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Köşe | İç boşluk | Varsayılan |
| --- | --- | --- | --- |
| **md** | 24 px | 16 px |  |
| **lg** | 24 px | 24 px | Her ekranda |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Kabının genişliğini doldurur. Yan yana durması için `Grid` kullanılır. |
| **Satırın içinde** | Tek harfli kart da komşusu kadar yer ister. Yer daralınca kartlar birlikte küçülür. |
| **Dokunulan kart** | `onPress` verilince kenarı görünür, basınca 2 px iner. |
| **Seçilen kart** | Kenar kalınlaşır ve onay işareti çıkar. Kart kıpırdamaz, boyu değişmez. |
| **Eşit boy** | Yan yana kartlar en uzununun boyundadır. İçeriği `Stack grow` ise kartı doldurur, butonlar aynı hizada durur. |
| **Boylar** | Boy yalnızca iç boşluktur: `md` 16 px, `lg` 24 px. |
| **Uzun metin** | İçerik alt satıra iner ve kart uzar. Hiçbir şey kesilmez. |
| **Boş hâl** | Boş kart çizilmez. İçerik henüz yoksa içine `EmptyState`, bekleniyorsa `Skeleton` konur. |
| **Hata hâli** | Kartın kendi hata hâli yoktur. Yüklenemeyen içeriğin yerine `Alert` konur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | Kart 2 px iner ve bir ton koyulaşır. | `motion.press-in` `offset.press` |
| **Bırakınca** | Yerine döner, koyu ton biraz geç silinir. | `motion.press-out` `motion.trace` |
| **Seçilince** | Onay işareti eğik gelir, düz oturur. | `motion.check` `tilt.mark` |

{% tabs %}

{% tab title="React" %}

{% code title="card.css" %}
```css
/* Basınca */
.card:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.card:active .card__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

/* Bırakınca */
.card {
  transition: transform var(--tg-motion-press-out);
}

.card__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

/* Seçilince */
.card__mark {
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

// Bırakınca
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

- Ad önce gelir, açıklama tek cümledir.
- Dokunulan kartta "tap here" yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Flashcards. Twelve words to turn.* | *Click here to play Flashcards* |
| Yetişkin | *Sınıf 4B. 18 çocuk.* | *Sınıf bilgileri kartı* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Flashcards, button
>
> Flashcards, button, selected

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Dokunulan karta gelir. Dokunulmayan kart odak almaz. |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | Karta basar. |

- Adı içindeki yazılardan gelir. Yetmiyorsa `accessibilityLabel` verin.
- Seçilen kartın durumu kenar ve işaretle görünür, yalnızca renkle değil.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="CardExample.tsx" %}
```tsx
import { useState } from 'react';
import { ReadingIcon, SpeakingIcon } from '@tofygo/icons';
import { Card, Grid, Heading, Icon, Stack, Text } from '@tofygo/react';

const skills = [
  { id: 'reading', name: 'Reading', text: 'Short stories', icon: ReadingIcon },
  { id: 'speaking', name: 'Speaking', text: 'Words to say', icon: SpeakingIcon },
];

export default function Example() {
  const [chosen, setChosen] = useState('reading');
  return (
    <Grid itemWidth="sm">
      {skills.map((skill) => (
        <Card key={skill.id} selected={chosen === skill.id} onPress={() => setChosen(skill.id)}>
          <Stack gap="xs">
            <Icon icon={skill.icon} size="md" tone="primary" />
            <Heading level={3}>{skill.name}</Heading>
            <Text>{skill.text}</Text>
          </Stack>
        </Card>
      ))}
    </Grid>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="CardExample.tsx" %}
```tsx
import { useState } from 'react';
import { ReadingIcon, SpeakingIcon } from '@tofygo/icons';
import { Card, Grid, Heading, Icon, Stack, Text } from '@tofygo/react-native';

const skills = [
  { id: 'reading', name: 'Reading', text: 'Short stories', icon: ReadingIcon },
  { id: 'speaking', name: 'Speaking', text: 'Words to say', icon: SpeakingIcon },
];

export default function Example() {
  const [chosen, setChosen] = useState('reading');
  return (
    <Grid itemWidth="sm">
      {skills.map((skill) => (
        <Card key={skill.id} selected={chosen === skill.id} onPress={() => setChosen(skill.id)}>
          <Stack gap="xs">
            <Icon icon={skill.icon} size="md" tone="primary" />
            <Heading level={3}>{skill.name}</Heading>
            <Text>{skill.text}</Text>
          </Stack>
        </Card>
      ))}
    </Grid>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `children` (zorunlu) | `ReactNode` |  | En fazla bir ikon ve bir cümle. |
| `size` | `'md' \| 'lg'` | `'lg'` | İç boşluk: `md` 16 px, `lg` 24 px. |
| `onPress` | `() => void` |  | Verilirse kartın tamamı dokunulur ve kenarı görünür. İçine ayrıca buton konmaz. |
| `selected` | `boolean` |  | Seçilebilen kartta seçili olan. Kenar kalınlaşır ve onay işareti çıkar. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `accessibilityLabel` | `string` |  | Ekran okuyucunun söylediği ad. Verilmezse görünen yazı okunur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLDivElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Card okur: 12 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `card.basis` | 280 px | `ref.size.280` |
| `card.border` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `card.disabled-fill` | açık `#efe8fb`, koyu `#3a2462` | `fill.disabled` |
| `card.disabled-text` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `card.fill` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `card.padding.md` | 16 px | `space.sm` |
| `card.padding.lg` | 24 px | `space.md` |
| `card.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `card.radius` | 24 px | `radius.card` |
| `card.selected-border` | açık `#8350da`, koyu `#b596e9` | `border.selected` |
| `card.selected-fill` | açık `#efe8fb`, koyu `#4a3175` | `surface.selected` |
| `card.selected-pressed` | açık `#e3ddfc`, koyu `#3a2462` | `surface.selected-pressed` |

</details>

Doğrudan okuduğu anlamsal değerler: `icon.default` `icon.primary` `icon.reward` `line-width.control` `line-width.selected` `size.icon.sm` `space.xs` `space.sm`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Surface</strong></td><td>Markanın tek renkli büyük yüzeyi: kapakta köşesinden dev pati izi taşar.</td><td><a href="surface.md">surface.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr><tr><td><strong>Grid</strong></td><td>Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.</td><td><a href="grid.md">grid.md</a></td><td></td></tr><tr><td><strong>GameCard</strong></td><td>Oyun seçme kartı: tek renkli büyük yüzey, damga biçiminde ikon ve oyunun adı.</td><td><a href="game-card.md">game-card.md</a></td><td></td></tr></tbody></table>
