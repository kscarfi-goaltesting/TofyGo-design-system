---
description: "Tik eğik gelir, düz oturur. Yetişkin ekranında eğim yoktur."
icon: wand-magic-sparkles
tone: welcome
keywords:
  - "hareket"
  - "animasyon"
  - "İşaretin basması"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# İşaretin basması

[Hareketi Storybook'ta deneyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-hareket--belge#tarif)

<figure><img src="../.gitbook/assets/sema/hareket/isaret.svg" alt="Tik eğik gelir, düz oturur."></figure>

**Yeri:** Seçimde ve cevap anında.

## Token'lar

Süre ve eğri elle yazılmaz. İki platform da aynı adı okur.

| Token | Değer | Ne için |
| --- | --- | --- |
| `motion.check` | 180 ms settle | Onay işareti, radyo noktası |
| `motion.fade` | 150 ms lift | Belirme, görsel yüklenmesi |
| `tilt.mark` | çocuk 8, yetişkin 0 | İşaret damga gibi eğik gelir, düz oturur |
| `scale.mark` | 0.6 | İşaret küçük gelir, yerine oturur |

## Kod

Storybook’taki örnek, bu kodun kendisidir.

{% tabs %}

{% tab title="React" %}

{% code title="isaret.tsx" %}
```tsx
import { CheckCircleIcon } from '@tofygo/icons';
import { Icon } from '@tofygo/react';
import './web.css';

export default function Mark() {
  return (
    <span className="mark">
      <Icon icon={CheckCircleIcon} size="lg" tone="inherit" label="Done" />
    </span>
  );
}
```
{% endcode %}

{% code title="web.css" %}
```css
.mark {
  display: inline-grid;
  color: var(--tg-icon-correct);

  /* İşaret eğik ve küçük gelir, düz oturur. Damga gibi. */
  animation:
    mark-press var(--tg-motion-check) both,
    mark-fade var(--tg-motion-fade) both;
}

@keyframes mark-press {
  from {
    transform: rotate(calc(var(--tg-tilt-mark) * -1deg)) scale(var(--tg-scale-mark));
  }
}

@keyframes mark-fade {
  from {
    opacity: 0;
  }
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="isaret.tsx" %}
```tsx
import Animated from 'react-native-reanimated';
import { CheckCircleIcon } from '@tofygo/icons';
import { Icon, animate, fade, useTokens, type Keyframes } from '@tofygo/react-native';

export default function Mark() {
  const t = useTokens();
  // İşaret eğik ve küçük gelir, düz oturur. Damga gibi.
  const press: Keyframes = {
    from: { transform: [{ rotate: `${-t.tilt.mark}deg` }, { scale: t.scale.mark }] },
    to: { transform: [{ rotate: '0deg' }, { scale: 1 }] },
  };

  return (
    <Animated.View style={animate([press, t.motion.check], [fade, t.motion.fade])}>
      <Icon icon={CheckCircleIcon} size="lg" tone="correct" label="Done" />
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
