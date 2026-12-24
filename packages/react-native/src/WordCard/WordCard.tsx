import { StyleSheet, View } from 'react-native';
import { useMessages, WordCardTexts, type WordCardProps as CoreWordCardProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { useRowItem } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { StateLayer } from '../internal/StateLayer.tsx';
import { ListenButton, useWordAudio } from '../internal/word-audio.tsx';
import { FaceBadge, faceState, WordFace } from '../internal/word-face.tsx';

export interface WordCardProps extends CoreWordCardProps, NativeProps {}

export function WordCard({ text, word, source, onPress, status = 'idle', audio, size = 'md', testID, style, ref }: WordCardProps) {
  const messages = useMessages(WordCardTexts);
  const t = useTokens();
  const rowItem = useRowItem();
  const sound = useWordAudio(audio);
  const token = t.wordCard;
  const { fill, border } = t.wordFace;
  const mark = status === 'idle' ? null : status;
  const line = onPress ? t.lineWidth.control : 0;
  const padding = token.padding[size];
  const box = {
    padding: padding - line,
    // Dinle butonunun yeri: kartın içinde durur ama kartın butonunun dışındadır.
    paddingBottom: padding - line + (sound.has ? t.audioButton.size.md + token.gap : 0) + (sound.failed ? t.wordFace.message : 0),
    borderWidth: line,
    borderColor: border.default,
    borderRadius: token.radius,
    backgroundColor: fill.default,
  };
  const name = mark ? `${text}, ${messages[mark]}` : text;
  const inside = (
    <>
      <StateLayer {...faceState(t, mark)} radius={token.radius} boxLine={line} />
      <WordFace text={text} word={word} source={source} size={size} speaking={sound.speaking} />
    </>
  );
  return (
    <View ref={ref} testID={testID} style={[styles.card, rowItem, { maxWidth: token.maxWidth[size] }, style]}>
      {onPress ? (
        <PressBox onPress={onPress} sound="select" pressedFill={fill.pressed} radius={token.radius} line={line} aria-label={name} style={[styles.box, box]}>
          {inside}
        </PressBox>
      ) : (
        <View accessible role="article" aria-label={name} style={[styles.box, box]}>
          {inside}
        </View>
      )}
      <FaceBadge status={mark} label={mark ? messages[mark] : undefined} />
      {sound.has && (
        <View style={[styles.audio, { bottom: padding }]}>
          <ListenButton audio={sound} text={text} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%' },
  box: { flexGrow: 1, justifyContent: 'center' },
  audio: { position: 'absolute', alignSelf: 'center' },
});
