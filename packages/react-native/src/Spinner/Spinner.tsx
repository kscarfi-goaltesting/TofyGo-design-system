import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { commonTexts, useLoadingDelay, useMessages, type SpinnerProps as CoreSpinnerProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { useLiveRegion } from '../internal/announce.ts';
import { useInk } from '../internal/ink.ts';
import { animate, curve, fade, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemGlyph, emblemRatio } from '../internal/emblem.tsx';
import { fromTokens } from '../internal/styles.ts';

export interface SpinnerProps extends CoreSpinnerProps, NativeProps {
  /** `inherit` bulunduğu yazının rengini alır. `Button` bunu kullanır. */
  tone?: 'default' | 'inherit' | undefined;
}

/** 2400 ms: kalkış 120, basış 80, oturuş 140. Kareler `Spinner.css` ile aynıdır. */
const press = fromTokens<Keyframes>((t) => ({
  '0%': { transform: [{ scale: 1 }], animationTimingFunction: curve(t.ease.lift) },
  '5%': { transform: [{ scale: t.scale.lifted }], animationTimingFunction: curve(t.ease.press) },
  '8.33%': { transform: [{ scale: t.scale.pressed }], animationTimingFunction: curve(t.ease.settle) },
  '14.17%': { transform: [{ scale: 1 }] },
  '100%': { transform: [{ scale: 1 }] },
}));

/** Parça kendi sırasında dolar, dördü dolunca birlikte silinir. */
const fill = (segment: number, empty: number): Keyframes => ({
  '0%': { opacity: empty },
  [`${5 + segment * 20}%`]: { opacity: empty },
  [`${8.33 + segment * 20}%`]: { opacity: 1 },
  '80%': { opacity: 1 },
  '95%': { opacity: empty },
  '100%': { opacity: empty },
});
const segments = [0, 1, 2, 3];
const fills = segments.map((segment) => fill(segment, 0));
/** Boş hâli saydam değil soluk olan parça: rengini yazıdan alan göstergede boş parça ayrı renk taşımaz. */
const faintFills = fromTokens((t) => segments.map((segment) => fill(segment, t.opacity.rest)));

export function Spinner({ label, size = 'md', delayed = true, tone = 'default', testID, style, ref }: SpinnerProps) {
  const messages = useMessages(commonTexts);
  const t = useTokens();
  const ink = useInk();
  const waiting = useLoadingDelay(true, delayed ? {} : { showAfter: 0 }) === 'waiting';
  const said = waiting ? undefined : (label ?? messages.loading);
  const region = useLiveRegion(said);
  const width = t.spinner.size[size];
  const inherit = tone === 'inherit';
  const pressing = press(t);
  const filling = inherit ? faintFills(t) : fills;
  return (
    <View
      ref={ref}
      testID={testID}
      style={[{ width, height: width / emblemRatio }, style]}
      {...(said ? { ...region, role: 'progressbar', 'aria-label': said, 'aria-busy': true } : { 'aria-hidden': true })}
    >
      {!waiting && (
        <Animated.View style={animate([fade, t.motion.fade])}>
          <EmblemGlyph
            size={width}
            empty={inherit ? 'transparent' : t.spinner.empty}
            full={inherit ? ink : t.spinner.full}
            segmentStyle={(segment) => animate([pressing, t.motion.loading, { delay: t.delay.loadingSegment * segment, loop: true }])}
            fullStyle={(segment) => [{ opacity: 1 }, animate([filling[segment]!, t.motion.loading, { loop: true }])]}
            {...(inherit && { baseFullStyle: { opacity: t.opacity.rest } })}
          />
        </Animated.View>
      )}
    </View>
  );
}
