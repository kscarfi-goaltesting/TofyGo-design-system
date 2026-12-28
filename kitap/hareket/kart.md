---
description: "Kart ortasından döner. Yarıda dokunulursa oradan geri döner."
icon: wand-magic-sparkles
tone: welcome
keywords:
  - "hareket"
  - "animasyon"
  - "Kartın dönmesi"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Kartın dönmesi

[Hareketi Storybook'ta deneyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-hareket--belge#tarif)

<figure><img src="../.gitbook/assets/sema/hareket/kart.svg" alt="Kart döner, arkası görünür."></figure>

**Yeri:** Kelime kartında ve hafıza oyununda.

## Token'lar

Süre ve eğri elle yazılmaz. İki platform da aynı adı okur.

| Token | Değer | Ne için |
| --- | --- | --- |
| `motion.flip` | 360 ms flow | Kelime kartı döner |

## Kod

Storybook’taki örnek, bu kodun kendisidir.

{% tabs %}

{% tab title="React" %}

{% code title="kart.tsx" %}
```tsx
import { useState } from 'react';
import './web.css';

export default function Flip() {
  const [flipped, setFlipped] = useState(false);

  return (
    <button type="button" className="flip" aria-pressed={flipped} aria-label="Umbrella card" onClick={() => setFlipped(!flipped)}>
      <span className="flip__card">
        <span className="flip__side">umbrella</span>
        <span className="flip__side">şemsiye</span>
      </span>
    </button>
  );
}
```
{% endcode %}

{% code title="web.css" %}
```css
.flip {
  inline-size: 12rem; /* token-dışı: örneğin ölçüsü */
  padding: 0;
  border: 0;
  background: none;
  perspective: 60rem; /* token-dışı: dönüşün derinliği */
}

.flip__card {
  display: grid;
  transition: transform var(--tg-motion-flip);
  transform-style: preserve-3d;
}

.flip[aria-pressed='true'] .flip__card {
  transform: rotateY(180deg);
}

.flip__side {
  display: grid;
  grid-area: 1 / 1;
  place-items: center;
  min-block-size: 8rem; /* token-dışı: örneğin ölçüsü */
  border-radius: var(--tg-radius-card);
  background-color: var(--tg-surface-selected);
  color: var(--tg-text-default);
  font: var(--tg-type-card-narrow);
  backface-visibility: hidden;
}

.flip__side:last-child {
  background-color: var(--tg-fill-correct-subtle);
  color: var(--tg-text-on-correct-subtle);
  transform: rotateY(180deg);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="kart.tsx" %}
```tsx
import { useState } from 'react';
import { Pressable, Text } from 'react-native';
import Animated from 'react-native-reanimated';
import { transition, useTokens } from '@tofygo/react-native';

export default function Flip() {
  const t = useTokens();
  const [flipped, setFlipped] = useState(false);
  const side = (angle: number, color: string) => ({
    position: 'absolute' as const,
    inset: 0,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderRadius: t.radius.card,
    backgroundColor: color,
    backfaceVisibility: 'hidden' as const,
    // `perspective` her zaman ilk sırada durur.
    transform: [{ perspective: 960 }, { rotateY: `${angle}deg` }],
  });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Umbrella card"
      onPress={() => setFlipped(!flipped)}
      // token-dışı: örnek kartın ölçüsü
      style={{ width: 192, height: 128 }}
    >
      <Animated.View style={[side(flipped ? 180 : 0, t.surface.selected), transition(t.motion.flip, 'transform')]}>
        <Text style={[t.type.card.narrow, { color: t.text.default }]}>umbrella</Text>
      </Animated.View>
      <Animated.View style={[side(flipped ? 360 : 180, t.fill.correct.subtle), transition(t.motion.flip, 'transform')]}>
        <Text style={[t.type.card.narrow, { color: t.text.onCorrectSubtle }]}>şemsiye</Text>
      </Animated.View>
    </Pressable>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

{% hint style="info" %}
Cihazda hareket azaltma açıksa bu hareket kendiliğinden kısalır. Ayrıca kod yazmanız gerekmez.
{% endhint %}
