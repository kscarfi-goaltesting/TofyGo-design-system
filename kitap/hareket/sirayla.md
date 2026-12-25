---
description: "Parmak arası 110 ms, harf arası 40 ms, çubuk arası 60 ms."
icon: wand-magic-sparkles
tone: welcome
keywords:
  - "hareket"
  - "animasyon"
  - "Sırayla gelme"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Sırayla gelme

[Hareketi Storybook'ta deneyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-hareket--belge#tarif)

<figure><img src="../.gitbook/assets/sema/hareket/sirayla.svg" alt="Dört parmak sırayla basar."></figure>

**Yeri:** Yan yana duran küçük parçalarda.

## Token'lar

Süre ve eğri elle yazılmaz. İki platform da aynı adı okur.

| Token | Değer | Ne için |
| --- | --- | --- |
| `motion.place` | 240 ms settle | Kart ya da harf yerine oturur |
| `delay.segment` | 110 ms | İki parça arası |
| `offset.enter` | 16 px | Yerine kayan parçanın yolu |
| `scale.lifted` | 1.12 | Amblemin parçası, damla ya da çizim kalkınca |

## Kod

Storybook’taki örnek, bu kodun kendisidir.

{% tabs %}

{% tab title="React" %}

{% code title="sirayla.tsx" %}
```tsx
import type { CSSProperties } from 'react';
import './web.css';

export default function Toes() {
  return (
    <div className="segments">
      {[0, 1, 2, 3].map((segment) => (
        <span key={segment} className="segment" style={{ '--segment': segment } as CSSProperties} />
      ))}
    </div>
  );
}
```
{% endcode %}

{% code title="web.css" %}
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

{% code title="sirayla.tsx" %}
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

{% hint style="info" %}
Cihazda hareket azaltma açıksa bu hareket kendiliğinden kısalır. Ayrıca kod yazmanız gerekmez.
{% endhint %}
