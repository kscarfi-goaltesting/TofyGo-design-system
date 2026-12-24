import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { TaskStarsTexts, useMessages, type TaskStarsProps as CoreTaskStarsProps } from '@tofygo/core';
import { StarIcon } from '@tofygo/icons';
import { useReducedMotion, useTokens } from '../TofyProvider/context.ts';
import { useMoment } from '../internal/moment.ts';
import { animate, fade, settleFrom } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { fromTokens } from '../internal/styles.ts';

export interface TaskStarsProps extends CoreTaskStarsProps, NativeProps {}

const stars = [1, 2, 3, 4];
const settle = fromTokens((t) => settleFrom(t.scale.mark));

const Star = ({ fill }: { fill: string }) => (
  <Svg width="100%" height="100%" viewBox={`0 0 ${StarIcon.grid} ${StarIcon.grid}`}>
    <Path d={StarIcon.paths[0]!.d} fill={fill} />
  </Svg>
);

export function TaskStars({ value, size = 'md', animated, testID, style, ref }: TaskStarsProps) {
  const messages = useMessages(TaskStarsTexts);
  const t = useTokens();
  const token = t.taskStars;
  const reduced = useReducedMotion();
  const turn = reduced ? 0 : t.delay.toe;
  const { playing } = useMoment(animated ? 'stars' : null, turn * (value - 1) + Math.max(t.motion.place.duration, t.motion.fade.duration));
  const side = token.size[size];
  const rise = token.rise[size];
  return (
    <View ref={ref} testID={testID} role="img" accessible aria-label={messages.stars(value)} style={[styles.row, { gap: token.gap[size], paddingTop: rise }, style]}>
      {stars.map((star) => {
        const options = { delay: turn * (star - 1) };
        return (
          // Büyük boyda dört yıldız patinin parmakları gibi dizilir: ortadaki ikisi yukarıda.
          <View key={star} style={[styles.star, { width: side, transform: [{ translateY: star === 2 || star === 3 ? -rise : 0 }] }]}>
            <Star fill={token.empty} />
            {star <= value && (
              <Animated.View style={[StyleSheet.absoluteFill, playing && animate([fade, t.motion.fade, options], [settle(t), t.motion.place, options])]}>
                <Star fill={token.full} />
              </Animated.View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', maxWidth: '100%' },
  star: { aspectRatio: 1, flexShrink: 1 },
});
