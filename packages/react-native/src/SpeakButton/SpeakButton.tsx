import { use, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View, type HostInstance } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { SpeakButtonTexts, useLoadingDelay, useMessages, useSpeechHelp, type SpeakButtonProps as CoreSpeakButtonProps } from '@ds/core';
import { ListenIcon, MicrophoneIcon, MicrophoneOffIcon, SpeakingIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { Waveform } from '../Waveform/Waveform.tsx';
import { useAnnounce } from '../internal/announce.ts';
import { useUpTo } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { InkContext } from '../internal/ink.ts';
import { useLevel } from '../internal/level.ts';
import { ListeningCharacter } from '../internal/listening-character.tsx';
import { animate, fade, fadeOut, settleFrom, transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { PressedPartContext } from '../internal/screen.ts';
import { fromTokens } from '../internal/styles.ts';

export interface SpeakButtonProps extends CoreSpeakButtonProps, NativeProps {}

const arrive = fromTokens((t) => settleFrom(t.scale.mark));
const icons = { mic: MicrophoneIcon, heard: SpeakingIcon, off: MicrophoneOffIcon };
type Face = keyof typeof icons | 'wave' | 'wait';

export function SpeakButton({ text, phase, misses, onSample, parts, onStart, onStop, level = 0, onSkip, character = true, size = 'xl', disabled: off, privacyNote, testID, style, ref }: SpeakButtonProps) {
  const messages = useMessages(SpeakButtonTexts);
  const disabled = useDisabled(off);
  const t = useTokens();
  const token = t.speakButton;
  const upTo = useUpTo(token.width);
  const reduced = useReducedMotion();
  const listening = phase === 'listening';
  const waiting = phase === 'asking' || phase === 'processing';
  const help = useSpeechHelp({ phase, misses, onSample });
  const shut = phase === 'denied' || phase === 'unavailable' || phase === 'offline';
  const sentence = messages[phase === 'not-heard' && (help === 'slow' || help === 'other-way') ? help : phase];
  // Kelime parçalandıysa parçalar konuşurken de görünür; "bitince dokun" satırı yerini onlara bırakır.
  const split = parts !== undefined && !shut && phase !== 'heard' && (help === 'slow' || help === 'other-way');
  const late = !['idle', 'waiting'].includes(useLoadingDelay(waiting));
  const talking = listening || phase === 'asking';
  const inactive = disabled || phase === 'unavailable';
  const colors = shut ? token.off : token;
  const side = token.size[size];
  const { ringRest: rest, ringFull: full } = token;
  const follows = listening && !reduced;
  const motion = follows ? t.motion.state : t.motion.place;
  // Dinlemezken zemin butonun boyundadır, arkasında kalır. Dinlerken `ringRest` boyuna çıkar, tam seste `ringFull` olur.
  const open = useLevel(listening ? 1 : 0, motion);
  const loudness = useLevel(follows ? level : 0, motion);
  const grow = useAnimatedStyle(() => ({ transform: [{ scale: 1 + open.value * (rest - 1) + loudness.value * (full - rest) }] }));
  const face: Face = late ? 'wait' : listening || phase === 'processing' ? 'wave' : shut ? 'off' : phase === 'heard' ? 'heard' : 'mic';
  // Önceki yüz yenisi gelirken söner: butonun içi bir an bile boş kalmaz. Sönünce kalkar, görünmeyen bir şey oynamaz.
  const [{ now, last }, setShown] = useState<{ now: Face; last?: Face }>({ now: face });
  if (now !== face) setShown({ now: face, last: now });
  const leaves = t.motion.fade.duration;
  useEffect(() => {
    if (!last) return;
    const timer = setTimeout(() => setShown({ now: face }), leaves);
    return () => clearTimeout(timer);
  }, [last, face, leaves]);
  const hint = listening || phase === 'denied';
  const root = useRef<HostInstance>(null);
  const [stage, setStage] = useState<HostInstance | null>(null);
  const pressedPart = use(PressedPartContext);
  const press = () => {
    // Çubuk gelince yalnızca mikrofon değil, altındaki cümle de görünür kalır.
    if (pressedPart) pressedPart.current = { box: root.current };
    (talking ? onStop : onStart)();
  };
  // Söz duyuldu, mikrofonun işi bitti. Çubuk onu örtüyorsa ekran kaymaz, mikrofon çekilir: çubuk onun yerini alır.
  const heard = phase === 'heard';
  const [gone, setGone] = useState(false);
  if (gone && !heard) setGone(false);
  useEffect(() => {
    if (heard && pressedPart) pressedPart.current = { box: root.current, leave: () => setGone(true) };
  }, [heard, pressedPart]);
  useAnnounce(sentence, useRef(false));
  return (
    <Animated.View ref={root as never} collapsable={false} aria-hidden={gone || undefined} style={[upTo, styles.root, { gap: token.gap, opacity: gone ? 0 : 1, pointerEvents: gone ? 'none' : 'auto' }, transition(t.motion.close, 'opacity'), style]}>
      <View ref={setStage} style={[styles.stage, { width: side * full, height: side * full }]}>
        <Animated.View aria-hidden style={[styles.ring, { width: side, height: side, borderRadius: t.radius.full, backgroundColor: token.ring, opacity: listening ? 1 : t.opacity.hidden }, transition(t.motion.fade, 'opacity'), grow]} />
        <PressBox
          ref={ref}
          testID={testID}
          onPress={press}
          moment={null}
          inactive={inactive || phase === 'processing'}
          pressedFill={colors.pressed}
          radius={t.radius.full}
          touch={{ width: side, height: side }}
          aria-label={listening ? messages.stop : messages.start(text)}
          aria-busy={waiting || undefined}
          style={[styles.press, { width: side, height: side, backgroundColor: disabled ? token.disabled.fill : colors.fill }]}
        >
          {(presses) => (
            <InkContext value={disabled ? token.disabled.icon : colors.icon}>
              {(last ? [face, last] : [face]).map((shown) => (
                <Animated.View key={shown} style={shown === last ? [styles.leaving, animate([fadeOut, t.motion.fade])] : animate([arrive(t), t.motion.check], [fade, t.motion.fade])}>
                  {shown === 'wait' ? (
                    <Spinner size="md" delayed={false} label="" tone="inherit" />
                  ) : shown === 'wave' ? (
                    <Waveform state="listening" level={listening ? level : 0} tone="inherit" />
                  ) : (
                    <Icon icon={icons[shown]} size="lg" tone="inherit" playKey={presses} />
                  )}
                </Animated.View>
              ))}
            </InkContext>
          )}
        </PressBox>
        {character && <ListeningCharacter phase={phase} stage={stage} side={side} />}
      </View>
      <View style={[styles.words, { gap: token.textGap }]}>
        <Text textBreakStrategy="balanced" lineBreakStrategyIOS="push-out" style={[token.label, styles.text, { color: t.text.default }]}>{sentence}</Text>
        {/* Yeri baştan ayrılır: dinleme başlayınca ve kelime parçalanınca altındaki hiçbir şey kaymaz. */}
        {phase !== 'unavailable' && phase !== 'offline' && (
          <View style={[styles.line, parts && [styles.reserved, { minHeight: token.part.height, marginTop: token.part.above - token.textGap }]]}>
            {split ? (
              <View aria-hidden style={[styles.parts, { gap: token.part.gap }]}>
                {parts.map((part, index) => (
                  <Animated.View key={index} style={[styles.part, { minHeight: token.part.height, paddingHorizontal: token.part.padding, borderRadius: token.part.radius, backgroundColor: token.part.fill }, animate([fade, t.motion.fade])]}>
                    <Text accessibilityLanguage="en" style={[token.part.type, { color: token.part.text }]}>
                      {part}
                    </Text>
                  </Animated.View>
                ))}
              </View>
            ) : (
              <Text textBreakStrategy="balanced" lineBreakStrategyIOS="push-out" style={[token.hint, styles.text, { color: t.text.soft, opacity: hint ? 1 : t.opacity.hidden }]} aria-hidden={!hint}>
                {phase === 'denied' ? messages.help : messages.stop}
              </Text>
            )}
          </View>
        )}
      </View>
      {(shut || help === 'other-way') && onSkip && (
        // Mikrofon kapalıyken tek yol budur ve ana butondur. Yeniden denenebiliyorsa mikrofonun yanında ikincidir.
        <Button icon={ListenIcon} variant={shut ? 'primary' : 'secondary'} onPress={onSkip} style={styles.middle}>
          {messages.skip}
        </Button>
      )}
      {privacyNote && <Text textBreakStrategy="balanced" lineBreakStrategyIOS="push-out" style={[token.note, styles.text, { color: t.text.soft }]}>{privacyNote}</Text>}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center' },
  middle: { alignSelf: 'center' },
  stage: { alignItems: 'center', justifyContent: 'center' },
  ring: { position: 'absolute', pointerEvents: 'none' },
  press: { alignItems: 'center', justifyContent: 'center' },
  leaving: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', opacity: 0 },
  words: { maxWidth: '100%' },
  line: { alignItems: 'center', justifyContent: 'center' },
  // Yardımcı satır, parçalara ayrılan alanın başında durur: cümlesinden uzaklaşmaz.
  reserved: { justifyContent: 'flex-start' },
  parts: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  part: { alignItems: 'center', justifyContent: 'center' },
  text: { textAlign: 'center' },
});
