---
description: "Biten bir görevin dört üzerinden kaç yıldız aldığını gösterir."
icon: passport
tone: finale
keywords:
  - "TaskStars"
  - "yıldız görev sonucu"
  - "Yolculuk"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# TaskStars

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yolculuk](grup-yolculuk.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=task-stars--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=task-stars--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 3 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/task-stars--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Görev bitince sonuç ekranında.
- Görev listesinde ya da raporda biten görevin yanında.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Şehrin becerileri gösterilecekse: [SkillProgress](skill-progress.md)
- Toplanan bir sayı gösterilecekse: [InkCounter](ink-counter.md)
- Dersin neresinde olunduğu gösterilecekse: [LessonProgress](lesson-progress.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/task-stars/after-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/task-stars/after-yap.png" alt="Yap: Yıldızlar görev bitince görünür."></picture></figure>

{% hint style="success" %}
**Yap.** Yıldızlar görev bitince görünür.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/task-stars/after-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/task-stars/after-yapma.png" alt="Yapma: Yıldızlar soru sorulurken ekranda."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yıldızlar soru sorulurken ekranda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Soru sırasında yıldız gören çocuk kelimeyi değil yıldızı düşünür.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/task-stars/no-comment-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/task-stars/no-comment-yap.png" alt="Yap: Kaç yıldız olduğu yazmaz ya da &quot;3 stars&quot; yazar."></picture></figure>

{% hint style="success" %}
**Yap.** Kaç yıldız olduğu yazmaz ya da "3 stars" yazar.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/task-stars/no-comment-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/task-stars/no-comment-yapma.png" alt="Yapma: &quot;1 star missing&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** "1 star missing" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Boş yıldız bir kusur değildir. Adı konunca çocuk kazandığını değil kaçırdığını görür.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/task-stars/stars-once-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/task-stars/stars-once-yap.png" alt="Yap: Yıldızlar yalnızca kazanıldığı anda oynar."></picture></figure>

{% hint style="success" %}
**Yap.** Yıldızlar yalnızca kazanıldığı anda oynar.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/task-stars/stars-once-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/task-stars/stars-once-yapma.png" alt="Yapma: Listede her açılışta yıldızlar yeniden dökülüyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Listede her açılışta yıldızlar yeniden dökülüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Her gün gördüğü hareket çocuğa bir şey anlatmaz, listeyi okumasını geciktirir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/task-stars/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/task-stars/parcalar.png" alt="TaskStars bileşeninin numaralı parçaları: 1 Dolu yıldız, 2 Yıldızın yeri"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Dolu yıldız.** Kazanılan yıldız. Biten görevde en az bir tane vardır.
2. **Yıldızın yeri.** Dört yer hep durur. Boş yıldız açık liladır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Ara | Varsayılan |
| --- | --- | --- | --- |
| **sm** | 24 px | 4 px |  |
| **md** | 32 px | 4 px | Her ekranda |
| **lg** | 56 px | 8 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boylar** | 24 px listede, 32 px kartta, 56 px sonuç ekranında durur. |
| **Büyük boy** | Ortadaki iki yıldız yukarı kalkar: dördü patinin parmakları gibi dizilir. |
| **Dar kap** | Dört yıldız birlikte küçülür, alt satıra inmez. |
| **Uzun metin** | Yoktur: yazısı görünmez, ekran okuyucu “3 stars” der. |
| **Boş hâl** | Alınmamış yıldız açık liladır. Biten görev en az bir yıldız alır. |
| **Hata hâli** | Yoktur: yıldız geri alınmaz ve eksik diye anlatılmaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Görev bitince** | Yıldızlar soldan sağa, 110 ms arayla yerine oturur. | `motion.place` `delay.segment` |
| **Ekrana dokununca** | Bütün yıldızlar hemen yerindedir. |  |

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

- Yıldızın yanına övgü ya da eleştiri yazılmaz.
- Görevin adı başlıkta yazar.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Market day is done!* | *Only 3 stars. Try harder!* |
| Yetişkin | *Market day, 3 stars* | *75% success* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> 3 stars, image

- Boş yıldızlar okunmaz.
- Hareketi azaltan çocukta yıldızlar birlikte belirir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="TaskStarsExample.tsx" %}
```tsx
import { Button, Heading, Stack, TaskStars } from '@tofygo/react';

export default function Example({ stars = 3, onNext }: { stars?: 1 | 2 | 3 | 4; onNext?: () => void }) {
  return (
    <Stack gap="lg" align="center">
      <Heading level={1} align="center">
        Market day is done!
      </Heading>
      <TaskStars value={stars} size="lg" animated />
      <Button onPress={onNext}>Next task</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="TaskStarsExample.tsx" %}
```tsx
import { Button, Heading, Stack, TaskStars } from '@tofygo/react-native';

export default function Example({ stars = 3, onNext }: { stars?: 1 | 2 | 3 | 4; onNext?: () => void }) {
  return (
    <Stack gap="lg" align="center">
      <Heading level={1} align="center">
        Market day is done!
      </Heading>
      <TaskStars value={stars} size="lg" animated />
      <Button onPress={onNext}>Next task</Button>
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
| `value` (zorunlu) | `1 \| 2 \| 3 \| 4` |  | Dolu yıldız sayısı. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `animated` | `boolean` |  | Yıldızlar sırayla yerine oturur. Yalnızca görev biterken. |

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

<summary>TaskStars okur: 11 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `task-stars.empty` | açık `#d7cbf7`, koyu `#5b4386` | `fill.star.empty` |
| `task-stars.full` | açık `#3a2462`, koyu `#ffd966` | `fill.star.full` |
| `task-stars.gap.sm` | 4 px | `inner.xs` |
| `task-stars.gap.md` | 4 px | `inner.xs` |
| `task-stars.gap.lg` | 8 px | `inner.sm` |
| `task-stars.rise.sm` | 0 px | `space.none` |
| `task-stars.rise.md` | 0 px | `space.none` |
| `task-stars.rise.lg` | 16 px | `ref.size.16` |
| `task-stars.size.sm` | 24 px | `size.icon.sm` |
| `task-stars.size.md` | 32 px | `size.icon.md` |
| `task-stars.size.lg` | 56 px | `ref.size.56` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.segment` `line-width.control` `motion.fade` `motion.place`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="skill-progress.md">skill-progress.md</a></td><td></td></tr><tr><td><strong>InkCounter</strong></td><td>Çocuğun görevlerden topladığı mürekkep damlalarını sayar.</td><td><a href="ink-counter.md">ink-counter.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr><tr><td><strong>ReportCard</strong></td><td>Ebeveyne ya da öğretmene bir konuyu anlatan ve yapılacak tek işle biten rapor kartı.</td><td><a href="report-card.md">report-card.md</a></td><td></td></tr></tbody></table>
