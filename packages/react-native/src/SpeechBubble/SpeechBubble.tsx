import { StyleSheet, Text } from 'react-native';
import Animated from 'react-native-reanimated';
import { SpeechBubbleTexts, useMessages, type SpeechBubbleProps as CoreSpeechBubbleProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { useRowItem } from '../internal/container.tsx';
import { animate, fade, rise, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { fromTokens } from '../internal/styles.ts';

export interface SpeechBubbleProps extends CoreSpeechBubbleProps, NativeProps {}

const across = (offset: number): Keyframes => ({ from: { transform: [{ translateX: offset }] }, to: { transform: [{ translateX: 0 }] } });
/** Söz Tofy'nin durduğu yandan çıkar. */
const enter = fromTokens((t) => ({ start: across(-t.offset.enter), end: across(t.offset.enter), bottom: rise(t.offset.enter) }));

export function SpeechBubble({ children, side = 'start', lang, size = 'md', testID, style, ref }: SpeechBubbleProps) {
  const messages = useMessages(SpeechBubbleTexts);
  const t = useTokens();
  const rowItem = useRowItem();
  const token = t.speechBubble;
  return (
    <Animated.View
      ref={ref as never}
      testID={testID}
      accessible
      accessibilityLanguage={lang}
      aria-label={`${messages.says} ${children}`}
      style={[
        styles.box,
        { maxWidth: token.width[size], paddingVertical: token.padding[size], paddingHorizontal: token.paddingInline[size], borderRadius: token.radius, backgroundColor: token.fill },
        rowItem,
        style,
        animate([enter(t)[side], t.motion.appear], [fade, t.motion.fade]),
      ]}
    >
      <Text style={[token.type[size], { color: token.text }]}>{children}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({ box: { width: 'fit-content', borderCurve: 'continuous' } });
