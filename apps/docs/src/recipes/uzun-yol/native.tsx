import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Text, animate, travel, useTokens, type Keyframes } from '@ds/react-native';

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
