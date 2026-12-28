---
description: "Balon, ipucu ve kart 16 px alttan gelir. Yazı beklemeden okunur."
icon: wand-magic-sparkles
tone: welcome
keywords:
  - "hareket"
  - "animasyon"
  - "Yerine kayma"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Yerine kayma

[Hareketi Storybook'ta deneyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-hareket--belge#tarif)

<figure><img src="../.gitbook/assets/sema/hareket/belirme.svg" alt="Kart alttan yerine kayar."></figure>

**Yeri:** Ekrana sonradan gelen parçada.

## Token'lar

Süre ve eğri elle yazılmaz. İki platform da aynı adı okur.

| Token | Değer | Ne için |
| --- | --- | --- |
| `motion.fade` | 150 ms lift | Belirme, görsel yüklenmesi |
| `motion.appear` | 280 ms flow | Balon, ipucu ve kart yerine kayar |
| `offset.enter` | 16 px | Yerine kayan parçanın yolu |

## Kod

Storybook’taki örnek, bu kodun kendisidir.

{% tabs %}

{% tab title="React" %}

{% code title="belirme.tsx" %}
```tsx
import { Text } from '@tofygo/react';
import './web.css';

export default function Arrive() {
  return (
    <div className="arrive">
      <Text>Look at the picture once more.</Text>
    </div>
  );
}
```
{% endcode %}

{% code title="web.css" %}
```css
.arrive {
  padding: var(--tg-space-md);
  border-radius: var(--tg-radius-card);
  background-color: var(--tg-surface-raised);

  /* Yazı hemen okunur olur, kart yerine kayar. */
  transition:
    opacity var(--tg-motion-fade),
    transform var(--tg-motion-appear);

  @starting-style {
    opacity: 0;
    transform: translateY(var(--tg-offset-enter));
  }
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="belirme.tsx" %}
```tsx
import Animated from 'react-native-reanimated';
import { Text, animate, fade, rise, useTokens } from '@tofygo/react-native';

export default function Arrive() {
  const t = useTokens();

  return (
    <Animated.View
      style={[
        { padding: t.space.md, borderRadius: t.radius.card, backgroundColor: t.surface.raised },
        // Yazı hemen okunur olur, kart yerine kayar.
        animate([rise(t.offset.enter), t.motion.appear], [fade, t.motion.fade]),
      ]}
    >
      <Text>Look at the picture once more.</Text>
    </Animated.View>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

{% hint style="info" %}
Cihazda hareket azaltma açıksa bu hareket kendiliğinden kısalır. Ayrıca kod yazmanız gerekmez.
{% endhint %}
