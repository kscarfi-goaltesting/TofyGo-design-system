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
