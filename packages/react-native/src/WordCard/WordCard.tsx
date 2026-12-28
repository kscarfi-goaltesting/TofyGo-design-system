import { StyleSheet, View } from 'react-native';
import { useMessages, WordCardTexts, type WordCardProps as CoreWordCardProps } from '@ds/core';
import { useUpTo } from '../internal/container.tsx';
import { Lit, useLitTokens } from '../internal/lit.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { StateLayer } from '../internal/StateLayer.tsx';
import { useTextScale } from '../internal/text-scale.ts';
import { ListenButton, useWordAudio } from '../internal/word-audio.tsx';
import { FaceBadge, faceState, WordFace } from '../internal/word-face.tsx';

export interface WordCardProps extends CoreWordCardProps, NativeProps {}

export function WordCard({ text, word, source, onPress, status = 'idle', audio, parts, spokenPart, size = 'md', testID, style, ref }: WordCardProps) {
  const messages = useMessages(WordCardTexts);
  const lit = status === 'correct' || status === 'not-yet';
  const t = useLitTokens(lit);
  const sound = useWordAudio(audio);
  const token = t.wordCard;
  const upTo = useUpTo(token.maxWidth[size] * useTextScale(t.wordFace.type[size].fontSize));
  // Ses gelmeyince dinle butonunun altına iki kısa satır söz yazılır: kart onun boyu kadar uzar.
  const { gap, message } = t.audioButton;
  const said = gap + 2 * message.lineHeight * useTextScale(message.lineHeight);
  const { fill, border } = t.wordFace;
  const mark = status === 'idle' ? null : status;
  const line = onPress ? t.lineWidth.control : 0;
  const padding = token.padding[size];
  const box = {
    // Aynı sıradaki çizimler hizalı durur: kelimesi kısa kartta boşluk altta kalır. Çizimsiz kelime ortadadır.
    justifyContent: word === undefined && source === undefined ? ('center' as const) : ('flex-start' as const),
    padding: padding - line,
    // Dinle butonunun yeri: kartın içinde durur ama kartın butonunun dışındadır.
    paddingBottom: padding - line + (sound.has ? t.audioButton.size.md + token.gap : 0) + (sound.failed ? said : 0),
    borderWidth: line,
    borderColor: border.default,
    borderRadius: token.radius,
    backgroundColor: fill.default,
  };
  // Yalnızca kelimeyse İngilizce okunur. Durum arayüz dilindedir, native'de ad tek dil taşır.
  const name = mark ? `${text}, ${messages[mark]}` : text;
  const inside = (
    <Lit on={lit}>
      <StateLayer {...faceState(t, mark)} radius={token.radius} boxLine={line} />
      <WordFace text={text} word={word} source={source} size={size} speaking={sound.speaking} spot={!lit} parts={parts} spokenPart={spokenPart} />
    </Lit>
  );
  return (
    <View ref={ref} testID={testID} style={[upTo, style]}>
      {onPress ? (
        <PressBox onPress={onPress} moment="select" pressedFill={fill.pressed} radius={token.radius} line={line} aria-label={name} accessibilityLanguage={mark ? undefined : 'en'} style={[styles.box, box]}>
          {inside}
        </PressBox>
      ) : (
        <View accessible role="article" aria-label={name} accessibilityLanguage={mark ? undefined : 'en'} style={[styles.box, box]}>
          {inside}
        </View>
      )}
      <Lit on={lit}>
        {mark && (
          // İşaretin yeri kenarın içinden ölçülür: basılan kartta da köşeye aynı uzaklıktadır.
          <View style={[styles.mark, { top: line, bottom: line, start: line, end: line }]}>
            <FaceBadge status={mark} label={messages[mark]} />
          </View>
        )}
        {sound.has && (
          <View style={[styles.audio, { bottom: padding }]}>
            <ListenButton audio={sound} text={text} />
          </View>
        )}
      </Lit>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexGrow: 1 },
  mark: { position: 'absolute', pointerEvents: 'none' },
  audio: { position: 'absolute', alignSelf: 'center' },
});
