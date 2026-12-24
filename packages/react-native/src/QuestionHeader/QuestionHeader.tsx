import { StyleSheet, Text, View } from 'react-native';
import { QuestionHeaderTexts, useMessages, type QuestionHeaderProps as CoreQuestionHeaderProps } from '@tofygo/core';
import { AudioButton } from '../AudioButton/AudioButton.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { useRowItem } from '../internal/container.tsx';
import { useInk } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface QuestionHeaderProps extends CoreQuestionHeaderProps, NativeProps {}

export function QuestionHeader({ children, audio, onListen, playing, position, testID, style, ref }: QuestionHeaderProps) {
  const messages = useMessages(QuestionHeaderTexts);
  const t = useTokens();
  const ink = useInk();
  const rowItem = useRowItem();
  const listens = audio !== undefined || onListen !== undefined;
  return (
    // Okuyucu önce soruyu söyler: yazı önde yazılır, buton `row-reverse` ile solda durur.
    <View ref={ref} testID={testID} style={[styles.row, { gap: t.questionHeader.gap }, rowItem, style]}>
      <Text
        role="heading"
        aria-level={1}
        accessibilityLanguage="en"
        aria-label={position ? `${position}. ${children}` : undefined}
        textBreakStrategy="balanced"
        lineBreakStrategyIOS="push-out"
        style={[t.questionHeader.type, styles.text, { color: ink }]}
      >
        {children}
      </Text>
      {listens && <AudioButton text={children} label={messages.listen} source={audio} onPress={onListen} playing={playing} style={styles.middle} />}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'flex-end' },
  text: { flex: 1, minWidth: 0 },
  middle: { alignSelf: 'center' },
});
