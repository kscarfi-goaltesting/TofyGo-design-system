import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { useAnswerFlow, type AnswerGroupProps as CoreAnswerGroupProps } from '@tofygo/core';
import { AnswerOption } from '../AnswerOption/AnswerOption.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { useContainer } from '../internal/container.tsx';
import { useInterrupt } from '../internal/interrupt.tsx';
import { animate, fade } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { SettledContext } from '../internal/settled.ts';

export interface AnswerGroupProps extends CoreAnswerGroupProps, NativeProps {}

export function AnswerGroup({ label, options, flow: shared, onChoose, onResult, answer, hasHint, hintAfter, revealAfter, layout = 'list', size, testID, style, ref }: AnswerGroupProps) {
  const t = useTokens();
  const own = useAnswerFlow({ answer, hasHint, hintAfter, revealAfter, onChoose, onResult });
  const flow = shared ?? own;
  const { width, onLayout } = useContainer();
  useInterrupt(flow.feedback !== null && !flow.settled, flow.settle);

  // Kutular eşit genişlikte: sığdığı kadar yan yana, kalanı alt satıra. Son satırdaki kutu uzamaz.
  const gap = t.space.xs;
  const columns = width === null ? 0 : Math.min(options.length, Math.max(1, Math.floor((width + gap) / (t.answerOption.tileMin + gap))));
  const tile = columns ? { width: Math.floor((width! - gap * (columns - 1)) / columns) } : { flexGrow: 1, flexBasis: t.answerOption.tileMin };
  return (
    // Şıklar birlikte belirir, teker teker gelmez: hepsi aynı anda okunabilmeli.
    <Animated.View ref={ref as never} testID={testID} role="radiogroup" aria-label={label} onLayout={onLayout} style={[{ gap }, layout === 'grid' && styles.grid, animate([fade, t.motion.fade]), style]}>
      <SettledContext value={flow.feedback !== null && flow.settled}>
        {options.map((option) => {
          const { status, isOpen } = flow.option(option.value);
          return <AnswerOption key={option.value} {...option} size={size} layout={layout} status={status} onChoose={isOpen ? flow.choose : undefined} style={layout === 'grid' && tile} />;
        })}
      </SettledContext>
    </Animated.View>
  );
}

const styles = StyleSheet.create({ grid: { flexDirection: 'row', flexWrap: 'wrap' } });
