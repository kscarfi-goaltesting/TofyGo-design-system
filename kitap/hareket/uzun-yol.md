---
description: "64 px’ten uzağa giden harf ya da kart kalkar, ötekilerin üstünden kayar, varınca oturur. Sesi o an duyulur."
icon: wand-magic-sparkles
tone: welcome
keywords:
  - "hareket"
  - "animasyon"
  - "Uzun yol"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Uzun yol

[Hareketi Storybook'ta deneyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-hareket--belge#tarif)

<figure><img src="../.gitbook/assets/sema/hareket/uzun-yol.svg" alt="Harf ötekilerin üstünden kayar, yerine oturur."></figure>

**Yeri:** Bir parça yerinden uzağa gidince: harf yuvasına, kart sırasına.

## Token'lar

Süre ve eğri elle yazılmaz. İki platform da aynı adı okur.

| Token | Değer | Ne için |
| --- | --- | --- |
| `motion.slide` | 280 ms flow | Seçim işareti kayar, ay değişir |
| `motion.land` | 120 ms settle | Uzaktan kayan harf ya da kart yerine oturur. Beklemesini `delay.land` verir |
| `delay.land` | 280 ms | 64 px'ten uzağa giden harf ya da kart bu kadar yolda kalır (`motion.slide`), sonra yerine oturur. Harfin sesi o an duyulur |
| `scale.page` | 0.96 | Damga basınca sayfa birlikte esner |

## Kod

Storybook’taki örnek, bu kodun kendisidir.

{% tabs %}

{% tab title="React" %}

{% code title="uzun-yol.tsx" %}
```tsx
import './web.css';

export default function LongWay() {
  return (
    <div className="way" lang="en">
      {['b', 'o', 'a', 't'].map((letter, index) => (
        <span key={letter} className="way__tile" data-far={index === 0 || undefined}>
          {letter}
        </span>
      ))}
    </div>
  );
}
```
{% endcode %}

{% code title="web.css" %}
```css
.way {
  display: flex;
  gap: var(--tg-space-xs);
  padding-inline-end: var(--step);
  --step: calc(var(--tg-size-touch) + var(--tg-space-xs));
}

.way__tile {
  display: grid;
  place-items: center;
  inline-size: var(--tg-size-touch);
  block-size: var(--tg-size-control-lg);
  border: var(--tg-line-width-control) solid var(--tg-border-control);
  border-radius: var(--tg-radius-control-md);
  background-color: var(--tg-surface-raised);
  color: var(--tg-text-default);
  font: var(--tg-type-label);
}

/* 64 px'ten uzağa giden parça ötekilerin üstünden geçer: kalkar, kayar, varınca oturur. */
.way__tile[data-far] {
  position: relative;
  z-index: var(--tg-layer-raised);
  animation:
    way-slide var(--tg-motion-slide) backwards,
    way-lift var(--tg-motion-slide),
    way-land var(--tg-motion-land) var(--tg-delay-land);
}

@keyframes way-slide {
  from {
    transform: translateX(calc(var(--step) * 4));
  }
}

/* Büyüme, sayfanın basılınca küçülme payının tersidir. */
@keyframes way-lift {
  50%,
  100% {
    scale: calc(1 / var(--tg-scale-page));
  }
}

@keyframes way-land {
  from {
    scale: calc(1 / var(--tg-scale-page));
  }
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="uzun-yol.tsx" %}
```tsx
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Text, animate, travel, useTokens, type Keyframes } from '@tofygo/react-native';

export default function LongWay() {
  const t = useTokens();
  const { slide, land } = t.motion;
  const step = t.size.touch + t.space.xs;
  const all = slide.duration + land.duration;
  const at = (time: number) => `${(100 * time) / (all || 1)}%`;

  // 64 px'ten uzağa giden parça ötekilerin üstünden geçer: kalkar, kayar, varınca oturur.
  const way = travel({ away: [{ translateX: 4 * step }], home: [{ translateX: 0 }] });
  const down = { transform: [{ scale: 1 }] };
  const up = { transform: [{ scale: 1 / t.scale.page }] };
  const lift = { '0%': down, [at(slide.duration / 2)]: up, [at(slide.duration)]: up, '100%': down } as Keyframes;
  const tile = { width: t.size.touch, height: t.size.control.lg, alignItems: 'center', justifyContent: 'center' } as const;
  const face = { borderWidth: t.lineWidth.control, borderColor: t.border.control, borderRadius: t.radius.control.md, backgroundColor: t.surface.raised };

  return (
    <View style={{ flexDirection: 'row', gap: t.space.xs, paddingEnd: step }}>
      {['b', 'o', 'a', 't'].map((letter, index) => {
        const isFar = index === 0;
        return (
          // Yol ile ölçek ayrı görünümde oynar: ikisi de `transform`dur.
          <Animated.View key={letter} style={isFar && [{ zIndex: t.layer.raised }, animate([way, slide])]}>
            <Animated.View style={[tile, face, isFar && animate([lift, { ...slide, duration: all }])]}>
              <Text>{letter}</Text>
            </Animated.View>
          </Animated.View>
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
