import { useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { SpeakButtonTexts, useLoadingDelay, useMessages, type SpeakButtonProps as CoreSpeakButtonProps } from '@tofygo/core';
import { ListenIcon, MicrophoneIcon, MicrophoneOffIcon, SpeakingIcon } from '@tofygo/icons';
import { Button } from '../Button/Button.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useReducedMotion, useTokens } from '../TofyProvider/context.ts';
import { Waveform } from '../Waveform/Waveform.tsx';
import { useAnnounce } from '../internal/announce.ts';
import { useUpTo } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { InkContext } from '../internal/ink.ts';
import { useLevel } from '../internal/level.ts';
import { animate, fade, settleFrom, transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { fromTokens } from '../internal/styles.ts';

export interface SpeakButtonProps extends CoreSpeakButtonProps, NativeProps {}

const arrive = fromTokens((t) => settleFrom(t.scale.mark));

export function SpeakButton({ text, phase, onStart, onStop, level = 0, onSkip, size = 'xl', disabled: off, privacyNote, testID, style, ref }: SpeakButtonProps) {
  const messages = useMessages(SpeakButtonTexts);
  const disabled = useDisabled(off);
  const t = useTokens();
  const token = t.speakButton;
  const upTo = useUpTo(token.width);
  const reduced = useReducedMotion();
  const listening = phase === 'listening';
  const waiting = phase === 'asking' || phase === 'processing';
  const shut = phase === 'denied' || phase === 'unavailable';
  const late = !['idle', 'waiting'].includes(useLoadingDelay(waiting));
  const talking = listening || phase === 'asking';
  const inactive = disabled || phase === 'unavailable';
  const colors = shut ? token.off : token;
  const side = token.size[size];
  const { ringRest: rest, ringFull: full } = token;
  // Dinlemezken zemin butonun arkasına iner. Payı 0 iken boyu `ringRest`, tam seste `ringFull` olur.
  const hidden = (1 - rest) / (full - rest);
  const loudness = useLevel(listening && !reduced ? level : 0, listening ? t.motion.state : t.motion.place);
  const grow = useAnimatedStyle(() => ({ transform: [{ scale: rest + (listening ? loudness.value : hidden) * (full - rest) }] }));
  const face = late ? 'wait' : listening || phase === 'processing' ? 'wave' : shut ? 'off' : phase === 'heard' ? 'heard' : 'mic';
  const hint = listening || phase === 'denied';
  useAnnounce(messages[phase], useRef(false));
  return (
    <View style={[upTo, styles.root, { gap: token.gap }, style]}>
      <View style={[styles.stage, { width: side * full, height: side * full }]}>
        <Animated.View aria-hidden style={[styles.ring, { width: side, height: side, borderRadius: t.radius.full, backgroundColor: token.ring, opacity: listening ? 1 : t.opacity.hidden }, transition(t.motion.fade, 'opacity'), grow]} />
        <PressBox
          ref={ref}
          testID={testID}
          onPress={talking ? onStop : onStart}
          sound={talking ? 'mic-off' : 'mic-on'}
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
              <Animated.View key={face} style={animate([arrive(t), t.motion.check], [fade, t.motion.fade])}>
                {face === 'wait' ? (
                  <Spinner size="md" delayed={false} label="" tone="inherit" />
                ) : face === 'wave' ? (
                  <Waveform state="listening" level={listening ? level : 0} tone="inherit" />
                ) : (
                  <Icon icon={face === 'off' ? MicrophoneOffIcon : face === 'heard' ? SpeakingIcon : MicrophoneIcon} size="lg" tone="inherit" playKey={presses} />
                )}
              </Animated.View>
            </InkContext>
          )}
        </PressBox>
      </View>
      <View style={[styles.words, { gap: token.textGap }]}>
        <Text textBreakStrategy="balanced" lineBreakStrategyIOS="push-out" style={[token.label, styles.text, { color: t.text.default }]}>{messages[phase]}</Text>
        {/* Yeri baştan ayrılır: dinleme başlayınca altındaki hiçbir şey kaymaz. */}
        {phase !== 'unavailable' && (
          <Text style={[token.hint, styles.text, { color: t.text.soft, opacity: hint ? 1 : t.opacity.hidden }]} aria-hidden={!hint}>
            {phase === 'denied' ? messages.help : messages.stop}
          </Text>
        )}
      </View>
      {shut && onSkip && (
        <Button icon={ListenIcon} onPress={onSkip} style={styles.middle}>
          {messages.skip}
        </Button>
      )}
      {privacyNote && <Text style={[token.note, styles.text, { color: t.text.soft }]}>{privacyNote}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center' },
  middle: { alignSelf: 'center' },
  stage: { alignItems: 'center', justifyContent: 'center' },
  ring: { position: 'absolute', pointerEvents: 'none' },
  press: { alignItems: 'center', justifyContent: 'center' },
  words: { maxWidth: '100%' },
  text: { textAlign: 'center' },
});
