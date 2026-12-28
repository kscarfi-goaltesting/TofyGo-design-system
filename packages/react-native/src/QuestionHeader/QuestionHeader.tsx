import { use } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { letterWidth, longestWord, QuestionHeaderTexts, sayPlace, useFresh, useMessages, type QuestionHeaderProps as CoreQuestionHeaderProps } from '@ds/core';
import { AudioButton } from '../AudioButton/AudioButton.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { RowContext, useAtLeast, useRowItem } from '../internal/container.tsx';
import { useInk } from '../internal/ink.ts';
import { useMoves } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { useTextScale } from '../internal/text-scale.ts';
import { useWholeWords } from '../internal/whole-words.ts';

export interface QuestionHeaderProps extends CoreQuestionHeaderProps, NativeProps {}

export function QuestionHeader({ children, audio, onListen, playing, position, testID, style, ref }: QuestionHeaderProps) {
  const messages = useMessages(QuestionHeaderTexts);
  const t = useTokens();
  const ink = useInk();
  const row = use(RowContext);
  const rowItem = useRowItem();
  const token = t.questionHeader;
  // Uzaktan bakılan geniş ekranda soru bir basamak daha büyür.
  const given = token.type[useAtLeast('md') ? 'wide' : 'narrow'];
  const { type, lines } = useWholeWords(children, given, letterWidth);
  const listens = audio !== undefined || onListen !== undefined;
  // Kalan yer sınırdan ya da en uzun kelimeden darsa soru dinle butonunun altına iner. Eni içindekinden gelen dizide sınır
  // yazılmaz: dizi ona kadar daralırdı.
  const grown = useTextScale(given.fontSize);
  const least = Math.max(token.textWidth, longestWord(children) * letterWidth * given.fontSize) * grown;
  const wraps = listens && (row === false || row === 'cell');
  // Geniş ekranda soru tek uzun satıra yayılmaz, gözün bir kerede alacağı ende kalır. Sarılan satırda sınır satırındır: orada soru
  // küçülmez, kendi sınırı kabından geniş olsaydı ekrandan taşardı.
  const most = token.maxWidth * grown;
  // Başlık yerindeyken gelen yeni soru alttan gelir. Ekranla birlikte gelen soru ayrıca oynamaz.
  const [key, fresh] = useFresh(children);
  const { arriving } = useMoves('rise');
  return (
    // Okuyucu önce soruyu söyler: yazı önde yazılır, buton `row-reverse` ile solda, `wrap-reverse` ile üstte durur.
    <View ref={ref} testID={testID} style={[styles.row, wraps && [styles.wrap, { maxWidth: t.audioButton.size.lg + token.gap + most }], { gap: token.gap }, rowItem, style]}>
      <Animated.Text
        key={key}
        role="heading"
        aria-level={1}
        accessibilityLanguage="en"
        aria-label={position ? `${sayPlace(position, messages.position)}. ${children}` : undefined}
        textBreakStrategy="balanced"
        lineBreakStrategyIOS="push-out"
        {...lines}
        style={[type, styles.text, wraps && [styles.rest, { width: least }], { color: ink, maxWidth: wraps ? '100%' : most }, fresh && arriving]}
      >
        {children}
      </Animated.Text>
      {listens && <AudioButton text={children} label={messages.listen} source={audio} onPress={onListen} playing={playing} style={styles.middle} />}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'flex-end' },
  wrap: { flexWrap: 'wrap-reverse' },
  text: { flexShrink: 1 },
  // Küçülebilen yazının enini Yoga satırı bölerken sıfır sayar, soru alta inmez.
  rest: { flexGrow: 1, flexShrink: 0 },
  middle: { alignSelf: 'center' },
});
