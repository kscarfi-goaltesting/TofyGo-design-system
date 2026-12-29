---
description: "Bir şehrin dört becerisini patinin dört parmağıyla gösterir."
icon: passport
tone: finale
keywords:
  - "SkillProgress"
  - "pati izi ilerleme dört beceri"
  - "skills progress reading listening speaking writing"
  - "Yolculuk"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SkillProgress

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yolculuk](grup-yolculuk.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/skill-progress--belge) |

## Ne zaman kullanılır

- Çocuk şehirde hangi becerilerin bittiğini görecekse.
- Bir beceri bitince.
- Ebeveyn bir çocuğun şehirdeki yerini görecekse.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=skill-progress--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=skill-progress--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Dersteki soru sayısı gösterilecekse: [LessonProgress](lesson-progress.md)
- Bekleme gösterilecekse: [LoadingState](loading-state.md)
- Şehir bittiyse ve pasaportta duracaksa: [Stamp](stamp.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skill-progress/four-skills-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skill-progress/four-skills-yap.png" alt="Doğru: Her parmak bir beceriyi anlatır."></picture></figure>

{% hint style="success" %}
**Doğru.** Her parmak bir beceriyi anlatır.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skill-progress/four-skills-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skill-progress/four-skills-yapma.png" alt="Yanlış: Pati beş sorunun ilerlemesini gösteriyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Pati beş sorunun ilerlemesini gösteriyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Parmak hep aynı beceriyse çocuk patiye bakıp neyin kaldığını bilir. Başka anlama gelirse o bilgi silinir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skill-progress/no-percent-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skill-progress/no-percent-yap.png" alt="Doğru: Pati tek başına yeter."></picture></figure>

{% hint style="success" %}
**Doğru.** Pati tek başına yeter.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skill-progress/no-percent-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skill-progress/no-percent-yapma.png" alt="Yanlış: Patinin altında &quot;50%&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Patinin altında "50%" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yüzde çocuğa kalan işi hatırlatır. Parmaklar aynı şeyi sayısız anlatır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skill-progress/one-next-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skill-progress/one-next-yap.png" alt="Doğru: Sıradaki parmak kesik kenarla bekliyor, adı kalın."></picture></figure>

{% hint style="success" %}
**Doğru.** Sıradaki parmak kesik kenarla bekliyor, adı kalın.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skill-progress/one-next-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skill-progress/one-next-yapma.png" alt="Yanlış: Sıradaki işi patinin altındaki bir cümle anlatıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sıradaki işi patinin altındaki bir cümle anlatıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk önce patiye bakar. Yapacağı iş orada görünürse okumadan bulur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skill-progress/labels-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skill-progress/labels-yap.png" alt="Doğru: İlk karşılaşmada beceri adları yazılı."></picture></figure>

{% hint style="success" %}
**Doğru.** İlk karşılaşmada beceri adları yazılı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skill-progress/labels-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skill-progress/labels-yapma.png" alt="Yanlış: Yalnızca pati var, ne olduğu yazmıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yalnızca pati var, ne olduğu yazmıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk hangi parmağın hangi beceri olduğunu ilk seferde bilemez.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skill-progress/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skill-progress/parcalar.png" alt="SkillProgress bileşeninin numaralı parçaları: 1 Parmaklar, 2 Yastık, 3 Sıradaki, 4 Beceri adları"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Parmaklar.** Soldan sağa okuma, dinleme, konuşma, yazma. Sıra hiç değişmez.
2. **Yastık.** Dört parmak dolunca dolar.
3. **Sıradaki.** `current` verilirse o parmak kesik kenarla bekler. Boş damga yeriyle aynı çizgidir.
4. **Beceri adları.** İsteğe bağlı. Sıradaki belliyse yalnızca onun adı kalındır, değilse bitenlerin adı.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Varsayılan |
| --- | --- | --- |
| **sm** | 48 px |  |
| **md** | 96 px | Her ekranda |
| **lg** | 160 px |  |
| **xl** | 400 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Geri gitmez** | Dolan parmak boşalmaz. Yeni şehirde `cityId` değişir ve pati baştan başlar. |
| **Sıradaki** | `current` biten bir beceriyse yok sayılır: dolu parmak dolu kalır. |
| **Boylar** | 48 px satırın içinde, 96 px kartta, 160 px ve üstü ekranın ortasında durur. En büyüğü ekran boyunun üçte biridir, en çok 400 px. |
| **İlk açılış** | Önceden biten beceriler hareketsiz ve sessiz gelir. Yalnızca yeni biten parmak oynar. |
| **Dar kap** | Pati kabın genişliğine küçülür. Adlar tek sıraya sığmazsa ikişer iner, hiçbiri tek kalmaz. |
| **Uzun metin** | Becerinin adı alt satıra iner. Patinin boyu değişmez. |
| **Boş hâl** | Hiç beceri bitmemişken dört parmak da açık lila durur. `current` verilirse sıradaki parmak belli olur. |
| **Hata hâli** | Yoktur: yanlış cevap parmağı boşaltmaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Beceri bitince** | Parmak ağır kalkar, hızlı basar ve rengiyle oturur. Kendi notası çalar. | `motion.emblem-lift` `motion.emblem-press` `motion.emblem-settle` |
| **Birden çok beceri birlikte gelince** | Parmaklar 110 ms arayla dolar. Dördü birden markanın ezgisini çalar. | `delay.segment` |
| **Dördüncü parmaktan sonra** | Yastık da basar ve dolar. | `motion.emblem-press` |
| **Ekrana dokununca** | Dolum hemen biter, kalan notalar çalmaz. |  |

{% tabs %}

{% tab title="React" %}

{% code title="Sırayla gelme" %}
```css
.segments {
  display: flex;
  gap: var(--tg-space-xs);
}

.segment {
  inline-size: var(--tg-size-icon-md);
  aspect-ratio: 3 / 4;
  border-radius: 50%;
  background-color: var(--tg-fill-progress-full);
  animation: segment-land var(--tg-motion-place) both;

  /* Her parmak bir öncekinden biraz sonra basar. */
  animation-delay: calc(var(--segment) * var(--tg-delay-segment));
}

@keyframes segment-land {
  from {
    opacity: 0;
    transform: translateY(calc(var(--tg-offset-enter) * -1)) scale(var(--tg-scale-lifted));
  }
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Sırayla gelme" %}
```tsx
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { animate, fade, useTokens, type Keyframes } from '@tofygo/react-native';

export default function Toes() {
  const t = useTokens();
  const land: Keyframes = {
    from: { transform: [{ translateY: -t.offset.enter }, { scale: t.scale.lifted }] },
    to: { transform: [{ translateY: 0 }, { scale: 1 }] },
  };

  return (
    <View style={{ flexDirection: 'row', gap: t.space.xs }}>
      {[0, 1, 2, 3].map((segment) => {
        // Her parmak bir öncekinden biraz sonra basar.
        const delay = segment * t.delay.segment;
        return (
          <Animated.View
            key={segment}
            style={[
              { width: t.size.icon.md, aspectRatio: 3 / 4, borderRadius: t.radius.full, backgroundColor: t.fill.progress.full },
              animate([land, t.motion.place, { delay }], [fade, t.motion.fade, { delay }]),
            ]}
          />
        );
      })}
    </View>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Beceri adları: Reading, Listening, Speaking, Writing. Başka ad yazılmaz.
- Kalan beceri için "next" denir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Reading done, listening next.* | *25% complete* |
| Yetişkin | *London: reading and listening done* | *London: 2/4* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> London. Reading and listening done, speaking and writing next, image

- Zorunlu renk modunda dolu parmak yazının rengiyle dolar, boş parmak yalnızca kenardır.
- Pati tek bir çizim olarak okunur, parmaklar tek tek gezilmez.
- Dolan parmak kendiliğinden duyurulmaz: biten görevin ekranı bunu zaten söyler.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SkillProgressExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, SkillProgress, Stack, type Skill } from '@tofygo/react';

const order: Skill[] = ['reading', 'listening', 'speaking', 'writing'];

export default function Example() {
  const [done, setDone] = useState<Skill[]>(['reading']);
  const next = order.find((skill) => !done.includes(skill));
  const skills = Object.fromEntries(done.map((skill) => [skill, true]));
  return (
    <Stack gap="lg" align="center">
      <Heading level={2}>London</Heading>
      <SkillProgress city="London" cityId="london" skills={skills} current={next} size="xl" showLabels />
      {next && <Button onPress={() => setDone([...done, next])}>Start {next}</Button>}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SkillProgressExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, SkillProgress, Stack, type Skill } from '@tofygo/react-native';

const order: Skill[] = ['reading', 'listening', 'speaking', 'writing'];

export default function Example() {
  const [done, setDone] = useState<Skill[]>(['reading']);
  const next = order.find((skill) => !done.includes(skill));
  const skills = Object.fromEntries(done.map((skill) => [skill, true]));
  return (
    <Stack gap="lg" align="center">
      <Heading level={2}>London</Heading>
      <SkillProgress city="London" cityId="london" skills={skills} current={next} size="xl" showLabels />
      {next && <Button onPress={() => setDone([...done, next])}>Start {next}</Button>}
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
| `skills` (zorunlu) | `SkillSet` |  | Biten beceriler: `{ reading: true }`. Dolan parça boşalmaz. |
| `current` | `'reading' \| 'listening' \| 'speaking' \| 'writing'` |  | Sıradaki beceri. Parçasının kenarı kesik çizilir, adı kalın yazılır. Verilmezse biri öne çıkmaz. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 48, 96 ya da 160 px. `xl` ekran boyunun üçte biridir, en çok 400 px. |
| `city` | `string` |  | Şehrin adı. Ekran okuyucu "London: reading and listening done" der. |
| `cityId` | `string \| number` |  | Yeni şehre geçince değişir; amblem baştan başlar. |
| `showLabels` | `boolean` |  | Parçaların altına beceri adlarını yazar. |

### SkillSet

Biten beceriler. Yazılmayan beceri bitmemiş sayılır.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `reading` | `boolean` |  |  |
| `writing` | `boolean` |  |  |
| `listening` | `boolean` |  |  |
| `speaking` | `boolean` |  |  |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLSpanElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>SkillProgress okur: 19 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `skill-progress.dash.sm` | 2 px | `ref.size.2` |
| `skill-progress.dash.md` | 3 px | `ref.size.3` |
| `skill-progress.dash.lg` | 4 px | `ref.size.4` |
| `skill-progress.dash.xl` | 8 px | `ref.size.8` |
| `skill-progress.empty` | açık `#d7cbf7`, koyu `#5b4386` | `fill.progress.empty` |
| `skill-progress.full` | açık `#8350da`, koyu `#b596e9` | `fill.progress.full` |
| `skill-progress.gap` | 16 px | `space.sm` |
| `skill-progress.label-gap` | 8 px | `space.xs` |
| `skill-progress.line.sm` | 2 px | `line-width.control` |
| `skill-progress.line.md` | 2 px | `line-width.control` |
| `skill-progress.line.lg` | 2 px | `line-width.control` |
| `skill-progress.line.xl` | 3 px | `line-width.selected` |
| `skill-progress.names-gap` | 12 px | `inner.md` |
| `skill-progress.next` | açık `#8066b4`, koyu `#9c86cc` | `border.placeholder` |
| `skill-progress.size.sm` | 48 px | `ref.size.48` |
| `skill-progress.size.md` | 96 px | `ref.size.96` |
| `skill-progress.size.lg` | 160 px | `ref.size.160` |
| `skill-progress.size.xl` | 400 px | `ref.size.400` |
| `skill-progress.tallest` | 0.33 |  |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.segment` `ease.lift` `ease.press` `ease.settle` `motion.reduced` `scale.lifted` `scale.pressed` `text.default` `text.soft` `type.helper` `type.helper-strong`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="stamp.md">stamp.md</a></td><td></td></tr><tr><td><strong>LessonProgress</strong></td><td>Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.</td><td><a href="lesson-progress.md">lesson-progress.md</a></td><td></td></tr><tr><td><strong>LoadingState</strong></td><td>Ekran gelene kadar sırayla dolan dört parmakla beklendiğini söyler.</td><td><a href="loading-state.md">loading-state.md</a></td><td></td></tr><tr><td><strong>CityWindow</strong></td><td>Dev patinin dört parmağından dört şehrin göründüğü, dokununca içine girilen pencere.</td><td><a href="city-window.md">city-window.md</a></td><td></td></tr></tbody></table>
