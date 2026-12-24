import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { commonTexts, useLoadingDelay, useMessages, type SpinnerProps as CoreSpinnerProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { useLiveRegion } from '../internal/announce.ts';
import { useInk } from '../internal/ink.ts';
import { animate, curve, fade, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PawGlyph, pawRatio } from '../internal/paw.tsx';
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

/** Parmak kendi sırasında dolar, dördü dolunca birlikte silinir. */
const fill = (toe: number, empty: number): Keyframes => ({
  '0%': { opacity: empty },
  [`${5 + toe * 20}%`]: { opacity: empty },
  [`${8.33 + toe * 20}%`]: { opacity: 1 },
  '80%': { opacity: 1 },
  '95%': { opacity: empty },
  '100%': { opacity: empty },
});
const toes = [0, 1, 2, 3];
const fills = toes.map((toe) => fill(toe, 0));
/** Boş hâli saydam değil soluk olan parmak: rengini yazıdan alan göstergede boş parmak ayrı renk taşımaz. */
const faintFills = fromTokens((t) => toes.map((toe) => fill(toe, t.opacity.rest)));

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
      style={[{ width, height: width / pawRatio }, style]}
      {...(said ? { ...region, role: 'progressbar', 'aria-label': said, 'aria-busy': true } : { 'aria-hidden': true })}
    >
      {!waiting && (
        <Animated.View style={animate([fade, t.motion.fade])}>
          <PawGlyph
            size={width}
            empty={inherit ? 'transparent' : t.spinner.empty}
            full={inherit ? ink : t.spinner.full}
            toeStyle={(toe) => animate([pressing, t.motion.loading, { delay: t.delay.loadingToe * toe, loop: true }])}
            fullStyle={(toe) => [{ opacity: 1 }, animate([filling[toe]!, t.motion.loading, { loop: true }])]}
            {...(inherit && { padFullStyle: { opacity: t.opacity.rest } })}
          />
        </Animated.View>
      )}
    </View>
  );
}
