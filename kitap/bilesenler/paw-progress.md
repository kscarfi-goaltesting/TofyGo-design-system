---
description: "Bir şehrin dört becerisini patinin dört parmağıyla gösterir."
icon: passport
tone: night
keywords:
  - "PawProgress"
  - "pati izi ilerleme dört beceri"
  - "Yolculuk"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# PawProgress

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yolculuk](grup-yolculuk.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=paw-progress--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=paw-progress--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 6 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/paw-progress--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Çocuk şehirde hangi becerilerin bittiğini görecekse.
- Bir beceri bitince.
- Ebeveyn bir çocuğun şehirdeki yerini görecekse.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Dersteki soru sayısı gösterilecekse: [LessonProgress](lesson-progress.md)
- Bekleme gösterilecekse: [LoadingPaws](loading-paws.md)
- Şehir bittiyse ve pasaportta duracaksa: [Stamp](stamp.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/paw-progress/four-skills-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/paw-progress/four-skills-yap.webp" alt="Yap: Her parmak bir beceriyi anlatır."></picture></figure>

{% hint style="success" %}
**Yap.** Her parmak bir beceriyi anlatır.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/paw-progress/four-skills-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/paw-progress/four-skills-yapma.webp" alt="Yapma: Pati beş sorunun ilerlemesini gösteriyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Pati beş sorunun ilerlemesini gösteriyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Parmak hep aynı beceriyse çocuk patiye bakıp neyin kaldığını bilir. Başka anlama gelirse o bilgi silinir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/paw-progress/no-percent-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/paw-progress/no-percent-yap.webp" alt="Yap: Pati tek başına yeter."></picture></figure>

{% hint style="success" %}
**Yap.** Pati tek başına yeter.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/paw-progress/no-percent-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/paw-progress/no-percent-yapma.webp" alt="Yapma: Patinin altında &quot;50%&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Patinin altında "50%" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yüzde çocuğa kalan işi hatırlatır. Parmaklar aynı şeyi sayısız anlatır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/paw-progress/one-next-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/paw-progress/one-next-yap.webp" alt="Yap: Sıradaki parmak kesik kenarla bekliyor, adı kalın."></picture></figure>

{% hint style="success" %}
**Yap.** Sıradaki parmak kesik kenarla bekliyor, adı kalın.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/paw-progress/one-next-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/paw-progress/one-next-yapma.webp" alt="Yapma: Sıradaki işi patinin altındaki bir cümle anlatıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sıradaki işi patinin altındaki bir cümle anlatıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk önce patiye bakar. Yapacağı iş orada görünürse okumadan bulur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/paw-progress/labels-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/paw-progress/labels-yap.webp" alt="Yap: İlk karşılaşmada beceri adları yazılı."></picture></figure>

{% hint style="success" %}
**Yap.** İlk karşılaşmada beceri adları yazılı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/paw-progress/labels-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/paw-progress/labels-yapma.webp" alt="Yapma: Yalnızca pati var, ne olduğu yazmıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yalnızca pati var, ne olduğu yazmıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk hangi parmağın hangi beceri olduğunu ilk seferde bilemez.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/paw-progress/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/paw-progress/parcalar.webp" alt="PawProgress bileşeninin numaralı parçaları: 1 Parmaklar, 2 Yastık, 3 Sıradaki, 4 Beceri adları"></picture></figure>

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
| **xl** | 280 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Geri gitmez** | Dolan parmak boşalmaz. Yeni şehirde `cityId` değişir ve pati baştan başlar. |
| **Sıradaki** | `current` biten bir beceriyse yok sayılır: dolu parmak dolu kalır. |
| **Boylar** | 48 px satırın içinde, 96 px kartta, 160 ve 280 px ekranın ortasında durur. |
| **İlk açılış** | Önceden biten beceriler hareketsiz ve sessiz gelir. Yalnızca yeni biten parmak oynar. |
| **Dar kap** | Pati kabın genişliğine küçülür, adlar alt satıra iner. |
| **Uzun metin** | Becerinin adı alt satıra iner. Patinin boyu değişmez. |
| **Boş hâl** | Hiç beceri bitmemişken dört parmak da açık lila durur. `current` verilirse sıradaki parmak belli olur. |
| **Hata hâli** | Yoktur: yanlış cevap parmağı boşaltmaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Beceri bitince** | Parmak ağır kalkar, hızlı basar ve rengiyle oturur. Kendi notası çalar. | `motion.paw-lift` `motion.paw-press` `motion.paw-settle` |
| **Birden çok beceri birlikte gelince** | Parmaklar 110 ms arayla dolar. Dördü birden markanın ezgisini çalar. | `delay.toe` |
| **Dördüncü parmaktan sonra** | Yastık da basar ve dolar. | `motion.paw-press` |
| **Ekrana dokununca** | Dolum hemen biter, kalan notalar çalmaz. |  |

{% tabs %}

{% tab title="React" %}

{% code title="Sırayla gelme" %}
```css
.toes {
  display: flex;
  gap: var(--tg-space-xs);
}

.toe {
  inline-size: var(--tg-size-icon-md);
  aspect-ratio: 3 / 4;
  border-radius: 50%;
  background-color: var(--tg-fill-progress-full);
  animation: toe-land var(--tg-motion-place) both;

  /* Her parmak bir öncekinden biraz sonra basar. */
  animation-delay: calc(var(--toe) * var(--tg-delay-toe));
}

@keyframes toe-land {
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
      {[0, 1, 2, 3].map((toe) => {
        // Her parmak bir öncekinden biraz sonra basar.
        const delay = toe * t.delay.toe;
        return (
          <Animated.View
            key={toe}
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

{% code title="PawProgressExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, PawProgress, Stack, type PawSkill } from '@tofygo/react';

const order: PawSkill[] = ['reading', 'listening', 'speaking', 'writing'];

export default function Example() {
  const [done, setDone] = useState<PawSkill[]>(['reading']);
  const next = order.find((skill) => !done.includes(skill));
  const skills = Object.fromEntries(done.map((skill) => [skill, true]));
  return (
    <Stack gap="lg" align="center">
      <Heading level={2}>London</Heading>
      <PawProgress city="London" cityId="london" skills={skills} current={next} size="xl" showLabels />
      {next && <Button onPress={() => setDone([...done, next])}>Start {next}</Button>}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="PawProgressExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, PawProgress, Stack, type PawSkill } from '@tofygo/react-native';

const order: PawSkill[] = ['reading', 'listening', 'speaking', 'writing'];

export default function Example() {
  const [done, setDone] = useState<PawSkill[]>(['reading']);
  const next = order.find((skill) => !done.includes(skill));
  const skills = Object.fromEntries(done.map((skill) => [skill, true]));
  return (
    <Stack gap="lg" align="center">
      <Heading level={2}>London</Heading>
      <PawProgress city="London" cityId="london" skills={skills} current={next} size="xl" showLabels />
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
| `skills` (zorunlu) | `PawSkillSet` |  | Biten beceriler: `{ reading: true }`. Dolan parmak boşalmaz. |
| `current` | `'reading' \| 'listening' \| 'speaking' \| 'writing'` |  | Sıradaki beceri. Parmağının kenarı kesik çizilir, adı kalın yazılır. Verilmezse biri öne çıkmaz. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 48, 96, 160 ya da 280 px. |
| `city` | `string` |  | Şehrin adı. Ekran okuyucu "London: reading and listening done" der. |
| `cityId` | `string \| number` |  | Yeni şehre geçince değişir; pati baştan başlar. |
| `showLabels` | `boolean` |  | Parmakların altına beceri adlarını yazar. |

### PawSkillSet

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

<summary>PawProgress okur: 17 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `paw-progress.dash.sm` | 2 px |  |
| `paw-progress.dash.md` | 3 px |  |
| `paw-progress.dash.lg` | 4 px |  |
| `paw-progress.dash.xl` | 8 px |  |
| `paw-progress.empty` | açık `#d7cbf7`, koyu `#5b4386` | `fill.progress.empty` |
| `paw-progress.full` | açık `#8350da`, koyu `#b596e9` | `fill.progress.full` |
| `paw-progress.gap` | 16 px | `space.sm` |
| `paw-progress.label-gap` | 8 px | `space.xs` |
| `paw-progress.line.sm` | 2 px | `line-width.control` |
| `paw-progress.line.md` | 2 px | `line-width.control` |
| `paw-progress.line.lg` | 2 px | `line-width.control` |
| `paw-progress.line.xl` | 3 px | `line-width.selected` |
| `paw-progress.next` | açık `#8066b4`, koyu `#9c86cc` | `border.empty-stamp` |
| `paw-progress.size.sm` | 48 px |  |
| `paw-progress.size.md` | 96 px |  |
| `paw-progress.size.lg` | 160 px |  |
| `paw-progress.size.xl` | 280 px |  |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.toe` `motion.reduced` `scale.lifted` `scale.pressed` `text.default` `text.soft` `type.helper` `type.helper-strong`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="stamp.md">stamp.md</a></td><td></td></tr><tr><td><strong>LessonProgress</strong></td><td>Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.</td><td><a href="lesson-progress.md">lesson-progress.md</a></td><td></td></tr><tr><td><strong>LoadingPaws</strong></td><td>Ekran gelene kadar sırayla dolan dört parmakla beklendiğini söyler.</td><td><a href="loading-paws.md">loading-paws.md</a></td><td></td></tr><tr><td><strong>CityWindow</strong></td><td>Dev patinin dört parmağından dört şehrin göründüğü, dokununca içine girilen pencere.</td><td><a href="city-window.md">city-window.md</a></td><td></td></tr></tbody></table>
