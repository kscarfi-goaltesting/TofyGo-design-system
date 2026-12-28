import { useEffect } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { FlashCardTexts, useControllableState, useMessages, type FlashCardProps as CoreFlashCardProps } from '@ds/core';
import { FlashcardsIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { announce } from '../internal/announce.ts';
import { useUpTo } from '../internal/container.tsx';
import { Flip, useTurn } from '../internal/flip.tsx';
import { Lit, useLitTokens } from '../internal/lit.tsx';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { useTextScale } from '../internal/text-scale.ts';
import { ListenButton, useWordAudio } from '../internal/word-audio.tsx';
import { FaceEmblem, WordFace } from '../internal/word-face.tsx';

export interface FlashCardProps extends CoreFlashCardProps, NativeProps {}

export function FlashCard({ text, word, source, back, backLang = 'en', audio, flipped, defaultFlipped = false, onFlip, testID, style, ref }: FlashCardProps) {
  const messages = useMessages(FlashCardTexts);
  const t = useLitTokens(true);
  const token = t.flashCard;
  const upTo = useUpTo(token.maxWidth);
  const { height: screen } = useWindowDimensions();
  const [open, setOpen] = useControllableState({ value: flipped, defaultValue: defaultFlipped, onChange: onFlip });
  const side = open ? 'back' : 'front';
  const { turning, from } = useTurn(side, t.motion.flip);
  const sound = useWordAudio(audio);
  const message = t.wordFace.message * useTextScale(t.audioButton.message.fontSize);
  const said = !turning && from !== side ? (open ? back : text) : '';
  useEffect(() => {
    if (said) announce(said);
  }, [said]);

  const face = {
    flexGrow: 1,
    // Alçak ekranda kart ve çizimi küçülür: alttaki buton da görünür.
    minHeight: Math.min(token.height, token.tallest.card * screen),
    padding: token.padding,
    // Dinle butonunun yeri iki yüzde de hazır bekler. Ses gelmeyince altına yazılan cümleye de yer açılır.
    paddingBottom: token.padding + (sound.has ? t.audioButton.size.md + token.gap : 0) + (sound.failed ? message : 0),
    borderRadius: token.radius,
  };
  // Kartın arkası olduğunu gösteren işaret.
  const hint = (
    <View style={[styles.hint, { top: t.space.sm, end: t.space.sm }]}>
      <Icon icon={FlashcardsIcon} size="md" />
    </View>
  );
  // Yazının üstünde ve altında kalan eşit boşluk. İz alttakinde durur: yazı izin yerine hiç giremez, uzadıkça iz küçülür.
  const room = !sound.failed && <View style={styles.room} />;
  const emblemRoom = (color: string) =>
    !sound.failed && (
      <View style={styles.room}>
        <FaceEmblem
          corner="bottom"
          color={color}
          radius={token.radius}
          style={[
            { top: t.space.xs, bottom: -face.paddingBottom, start: 0, end: -token.padding },
            // Dinle butonu varsa iz onun sağında kalır.
            sound.has && { start: '50%', marginStart: t.audioButton.size.md / 2 + token.gap },
          ]}
        />
      </View>
    );
  return (
    <View style={[upTo, style]}>
      <PressBox
        ref={ref}
        testID={testID}
        onPress={() => setOpen(!open)}
        moment="card-flip"
        pressedFill="transparent"
        radius={token.radius}
        aria-label={`${messages[side]}. ${open ? back : text}`}
        accessibilityLanguage={open ? backLang : 'en'}
        accessibilityHint={messages.flip}
      >
        <Lit on>
          <Flip
            open={open}
            turning={turning}
            motion={t.motion.flip}
            front={
              <View style={[styles.face, face, { backgroundColor: token.front.fill }]}>
                {room}
                <WordFace text={text} word={word} source={source} size="lg" art={Math.min(t.wordFace.art.lg, token.tallest.picture * screen)} speaking={sound.speaking} />
                {emblemRoom(token.front.emblem)}
                {hint}
              </View>
            }
            back={
              <View style={[styles.face, face, { backgroundColor: token.back.fill }]}>
                {room}
                <Text accessibilityLanguage={backLang} style={[token.backType, styles.meaning, { color: t.text.default }]}>
                  {back}
                </Text>
                {emblemRoom(token.back.emblem)}
                {hint}
              </View>
            }
          />
        </Lit>
      </PressBox>
      {/* Kart dönerken buton çekilir, kart yerine oturunca geri gelir. Yeri değişmez, hep basılır. */}
      {sound.has && (
        <Animated.View style={[styles.audio, { bottom: token.padding, opacity: turning ? t.opacity.hidden : 1 }, transition(t.motion.fade, 'opacity')]}>
          <Lit on>
            <ListenButton audio={sound} text={text} />
          </Lit>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  face: { alignItems: 'center', justifyContent: 'center' },
  room: { flexGrow: 1, flexShrink: 1, flexBasis: 0, alignSelf: 'stretch' },
  meaning: { textAlign: 'center' },
  hint: { position: 'absolute' },
  audio: { position: 'absolute', alignSelf: 'center' },
});
