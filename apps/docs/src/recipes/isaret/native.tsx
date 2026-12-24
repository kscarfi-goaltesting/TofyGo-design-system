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
