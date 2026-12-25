import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { QuestionHeaderTexts, useFresh, useMessages, type QuestionHeaderProps as CoreQuestionHeaderProps } from '@ds/core';
import { AudioButton } from '../AudioButton/AudioButton.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAtLeast, useRowItem } from '../internal/container.tsx';
import { useInk } from '../internal/ink.ts';
import { useMoves } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface QuestionHeaderProps extends CoreQuestionHeaderProps, NativeProps {}

export function QuestionHeader({ children, audio, onListen, playing, position, testID, style, ref }: QuestionHeaderProps) {
  const messages = useMessages(QuestionHeaderTexts);
  const t = useTokens();
  const ink = useInk();
  const rowItem = useRowItem();
  // Uzaktan bakılan geniş ekranda soru da büyür.
  const type = t.questionHeader.type[useAtLeast('md') ? 'wide' : 'narrow'];
  const listens = audio !== undefined || onListen !== undefined;
  // Başlık yerindeyken gelen yeni soru alttan gelir. Ekranla birlikte gelen soru ayrıca oynamaz.
  const [key, fresh] = useFresh(children);
  const { arriving } = useMoves('rise');
  return (
    // Okuyucu önce soruyu söyler: yazı önde yazılır, buton `row-reverse` ile solda durur.
    <View ref={ref} testID={testID} style={[styles.row, { gap: t.questionHeader.gap }, rowItem, style]}>
      <Animated.Text
        key={key}
        role="heading"
        aria-level={1}
        accessibilityLanguage="en"
        aria-label={position ? `${position}. ${children}` : undefined}
        textBreakStrategy="balanced"
        lineBreakStrategyIOS="push-out"
        // Geniş ekranda soru tek uzun satıra yayılmaz, gözün bir kerede alacağı ende kalır.
        style={[type, styles.text, { color: ink, maxWidth: t.size.content.narrow }, fresh && arriving]}
      >
        {children}
      </Animated.Text>
      {listens && <AudioButton text={children} label={messages.listen} source={audio} onPress={onListen} playing={playing} style={styles.middle} />}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'flex-end' },
  text: { flexShrink: 1 },
  middle: { alignSelf: 'center' },
});
