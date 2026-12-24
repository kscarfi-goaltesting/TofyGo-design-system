import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { animate, fade, useTokens, type Keyframes } from '@tofygo/react-native';

export default function Toes() {
  const t = useTokens();
  const land: Keyframes = {
    from: { transform: [{ translateY: -t.offset.enter }, { scale: t.scale.lifted }] },
    to: { transform: [{ translateY: 0 }, { scale: 1 }] },
  };

  return (
    <View style={{ flexDirection: 'row', gap: t.space.xs }}>
      {[0, 1, 2, 3].map((toe) => {
        // Her parmak bir öncekinden biraz sonra basar.
        const delay = toe * t.delay.toe;
        return (
          <Animated.View
            key={toe}
            style={[
              { width: t.size.icon.md, aspectRatio: 3 / 4, borderRadius: t.radius.full, backgroundColor: t.fill.progress.full },
              animate([land, t.motion.place, { delay }], [fade, t.motion.fade, { delay }]),
            ]}
          />
        );
      })}
    </View>
  );
}
