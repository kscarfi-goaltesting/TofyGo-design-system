---
description: "Yukarıda bekler, hızlı basar, mürekkep halkası açılır."
icon: wand-magic-sparkles
tone: welcome
keywords:
  - "hareket"
  - "animasyon"
  - "Damganın basması"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Damganın basması

[Hareketi Storybook'ta deneyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-hareket--belge#tarif)

<figure><img src="../.gitbook/assets/sema/hareket/damga.svg" alt="Damga basılır, halkası açılır."></figure>

**Yeri:** Görev ya da şehir bitince.

## Token'lar

Süre ve eğri elle yazılmaz. İki platform da aynı adı okur.

| Token | Değer | Ne için |
| --- | --- | --- |
| `tilt.stamp` | 9 | Damganın en çok döndüğü açı, iki yöne |
| `motion.stamp-press` | 80 ms press, 240 ms sonra | Damga basar. Kalkışın ardından başlar |
| `motion.fade` | 150 ms lift | Belirme, görsel yüklenmesi |
| `motion.stamp-ring` | 380 ms lift, 320 ms sonra | Mürekkep halkası açılır. Basıştan sonra başlar |
| `scale.stamp` | 1.4 | Damga yukarıdan iner |

## Kod

Storybook’taki örnek, bu kodun kendisidir.

{% tabs %}

{% tab title="React" %}

{% code title="damga.tsx" %}
```tsx
import { useEffect, useState } from 'react';
import { loadStamp, svgToUrl } from '@tofygo/art';
import './web.css';

export default function StampPress() {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    void loadStamp('istanbul').then((svg) => setUrl(svgToUrl(svg)));
  }, []);
  if (!url) return null;

  return (
    <div className="stamp">
      <span className="stamp__ring" />
      <img className="stamp__art" src={url} alt="Istanbul stamp" />
    </div>
  );
}
```
{% endcode %}

{% code title="web.css" %}
```css
.stamp {
  display: grid;
  place-items: center;
}

.stamp > * {
  grid-area: 1 / 1;
}

.stamp__art {
  inline-size: 8rem; /* token-dışı: örneğin ölçüsü */
  rotate: calc(var(--tg-tilt-stamp) * 1deg);

  /* Yukarıda bekler, hızlı basar. Bekleme token'ın içindedir. */
  animation:
    stamp-press var(--tg-motion-stamp-press) both,
    stamp-fade var(--tg-motion-fade) both;
}

.stamp__ring {
  inline-size: 8rem; /* token-dışı: örneğin ölçüsü */
  aspect-ratio: 1;
  border: var(--tg-line-width-focus) solid var(--tg-tone-record-emblem);
  border-radius: 50%;

  /* Bastıktan sonra mürekkep halkası açılır ve söner: iz bırakır. */
  animation: stamp-ring var(--tg-motion-stamp-ring) both;
}

@keyframes stamp-press {
  from {
    transform: scale(var(--tg-scale-stamp));
  }
}

@keyframes stamp-fade {
  from {
    opacity: 0;
  }
}

@keyframes stamp-ring {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }

  20% {
    opacity: 1;
  }

  100% {
    opacity: 0;
    transform: scale(var(--tg-scale-stamp));
  }
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="damga.tsx" %}
```tsx
import { Image, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { stampSources } from '@tofygo/art/native';
import { animate, fade, useTokens, type Keyframes } from '@tofygo/react-native';

export default function StampPress() {
  const t = useTokens();
  // Yukarıda bekler, hızlı basar. Bekleme token'ın içindedir.
  const press: Keyframes = {
    from: { transform: [{ rotate: `${t.tilt.stamp}deg` }, { scale: t.scale.stamp }] },
    to: { transform: [{ rotate: `${t.tilt.stamp}deg` }, { scale: 1 }] },
  };
  // Bastıktan sonra mürekkep halkası açılır ve söner: iz bırakır.
  const ring: Keyframes = {
    '0%': { opacity: 0, transform: [{ scale: 0.8 }] },
    '20%': { opacity: 1, transform: [{ scale: 0.9 }] },
    '100%': { opacity: 0, transform: [{ scale: t.scale.stamp }] },
  };

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={[
          // token-dışı: örnek damganın ölçüsü
          { position: 'absolute', width: 128, height: 128, borderRadius: t.radius.full, borderWidth: t.lineWidth.focus, borderColor: t.tone.record.emblem },
          animate([ring, t.motion.stampRing]),
        ]}
      />
      <Animated.View style={animate([press, t.motion.stampPress], [fade, t.motion.fade])}>
        {/* token-dışı: örnek damganın ölçüsü */}
        <Image source={stampSources.istanbul} accessibilityLabel="Istanbul stamp" style={{ width: 128, height: 128 }} />
      </Animated.View>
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
