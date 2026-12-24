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
