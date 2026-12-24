import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { FlashCardTexts, useControllableState, useMessages, type FlashCardProps as CoreFlashCardProps } from '@tofygo/core';
import { FlashcardsIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { announce } from '../internal/announce.ts';
import { useRowItem } from '../internal/container.tsx';
import { Flip, useTurn } from '../internal/flip.tsx';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { ListenButton, useWordAudio } from '../internal/word-audio.tsx';
import { FacePaw, WordFace } from '../internal/word-face.tsx';

export interface FlashCardProps extends CoreFlashCardProps, NativeProps {}

export function FlashCard({ text, word, source, back, backLang = 'en', audio, flipped, defaultFlipped = false, onFlip, testID, style, ref }: FlashCardProps) {
  const messages = useMessages(FlashCardTexts);
  const t = useTokens();
  const rowItem = useRowItem();
  const token = t.flashCard;
  const [open, setOpen] = useControllableState({ value: flipped, defaultValue: defaultFlipped, onChange: onFlip });
  const side = open ? 'back' : 'front';
  const { turning, from } = useTurn(side, t.motion.flip);
  const sound = useWordAudio(audio);
  const said = !turning && from !== side ? (open ? back : text) : '';
  useEffect(() => {
    if (said) announce(said);
  }, [said]);

  const face = {
    flexGrow: 1,
    minHeight: token.height,
    padding: token.padding,
    // Dinle butonunun yeri iki yüzde de hazır bekler. Ses gelmeyince altına yazılan cümleye de yer açılır.
    paddingBottom: token.padding + (sound.has ? t.audioButton.size.md + token.gap : 0) + (sound.failed ? t.wordFace.message : 0),
    borderRadius: token.radius,
  };
  // Kartın arkası olduğunu gösteren işaret.
  const hint = (
    <View style={[styles.hint, { top: t.space.sm, end: t.space.sm }]}>
      <Icon icon={FlashcardsIcon} size="md" />
    </View>
  );
  return (
    <View style={[styles.card, { maxWidth: token.maxWidth }, rowItem, style]}>
      <PressBox
        ref={ref}
        testID={testID}
        onPress={() => setOpen(!open)}
        sound="card-flip"
        pressedFill="transparent"
        radius={token.radius}
        aria-label={`${messages[side]}. ${open ? back : text}`}
        accessibilityLanguage={open ? backLang : 'en'}
        accessibilityHint={messages.flip}
      >
        <Flip
          open={open}
          turning={turning}
          motion={t.motion.flip}
          front={
            <View style={[styles.face, face, { backgroundColor: token.front.fill }]}>
              <FacePaw color={token.front.paw} radius={token.radius} />
              <WordFace text={text} word={word} source={source} size="lg" speaking={sound.speaking} />
              {hint}
            </View>
          }
          back={
            <View style={[styles.face, face, { backgroundColor: token.back.fill }]}>
              <FacePaw color={token.back.paw} radius={token.radius} />
              <Text accessibilityLanguage={backLang} style={[token.backType, styles.meaning, { color: t.text.default }]}>
                {back}
              </Text>
              {hint}
            </View>
          }
        />
      </PressBox>
      {/* Kart dönerken buton çekilir, kart yerine oturunca geri gelir. Yeri değişmez, hep basılır. */}
      {sound.has && (
        <Animated.View style={[styles.audio, { bottom: token.padding, opacity: turning ? t.opacity.hidden : 1 }, transition(t.motion.fade, 'opacity')]}>
          <ListenButton audio={sound} text={text} />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%' },
  face: { alignItems: 'center', justifyContent: 'center' },
  meaning: { textAlign: 'center' },
  hint: { position: 'absolute' },
  audio: { position: 'absolute', alignSelf: 'center' },
});
