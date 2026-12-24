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
