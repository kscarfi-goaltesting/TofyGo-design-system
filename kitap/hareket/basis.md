---
description: "İner ve koyulaşır. Bırakınca döner, koyu ton biraz geç silinir."
icon: wand-magic-sparkles
tone: welcome
keywords:
  - "hareket"
  - "animasyon"
  - "Basış"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Basış

[Hareketi Storybook'ta deneyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-hareket--belge#tarif)

<figure><img src="../.gitbook/assets/sema/hareket/basis.svg" alt="Buton iner ve geri döner."></figure>

**Yeri:** Dokunulan her parçada: buton, şık, kart.

## Token'lar

Süre ve eğri elle yazılmaz. İki platform da aynı adı okur.

| Token | Değer | Ne için |
| --- | --- | --- |
| `motion.press-out` | 180 ms settle | Buton geri döner |
| `motion.trace` | 180 ms flow | Basılan yerin tonu yavaşça silinir: iz bırakır |
| `offset.press` | 2 px | Basınca inen mesafe |
| `motion.press-in` | 60 ms press | Buton iner, bir ton koyulaşır |

## Kod

Storybook’taki örnek, bu kodun kendisidir.

{% tabs %}

{% tab title="React" %}

{% code title="basis.tsx" %}
```tsx
import './web.css';

export default function Press() {
  return (
    <button type="button" className="press">
      Press me
    </button>
  );
}
```
{% endcode %}

{% code title="web.css" %}
```css
.press {
  position: relative;
  isolation: isolate;
  min-block-size: var(--tg-size-control-lg);
  padding-inline: var(--tg-space-md);
  border: 0;
  border-radius: var(--tg-radius-control-lg);
  background-color: var(--tg-fill-primary-default);
  color: var(--tg-text-on-primary);
  font: var(--tg-type-control-lg);

  /* Bırakınca: yerine döner. */
  transition: transform var(--tg-motion-press-out);
}

/* Koyu ton ayrı bir katmandır: biraz geç silinir. */
.press::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  border-radius: inherit;
  background-color: var(--tg-fill-primary-pressed);
  opacity: 0;
  content: '';
  transition: opacity var(--tg-motion-trace);
}

.press:active {
  transform: translateY(var(--tg-offset-press));

  /* Basınca: hızlı iner. */
  transition: transform var(--tg-motion-press-in);
}

.press:active::before {
  opacity: 1;
  transition: none;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="basis.tsx" %}
```tsx
import { useState } from 'react';
import { Pressable, Text } from 'react-native';
import Animated from 'react-native-reanimated';
import { transition, useTokens } from '@tofygo/react-native';

export default function Press() {
  const t = useTokens();
  const [pressed, setPressed] = useState(false);

  return (
    <Pressable accessibilityRole="button" onPressIn={() => setPressed(true)} onPressOut={() => setPressed(false)}>
      <Animated.View
        style={[
          {
            minHeight: t.size.control.lg,
            justifyContent: 'center',
            paddingHorizontal: t.space.md,
            borderRadius: t.radius.control.lg,
            backgroundColor: pressed ? t.fill.primary.pressed : t.fill.primary.default,
            transform: [{ translateY: pressed ? t.offset.press : 0 }],
          },
          // Basınca hızlı iner, bırakınca yerine oturur.
          transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
        ]}
      >
        <Text style={[t.type.control.lg, { color: t.text.onPrimary }]}>Press me</Text>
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
