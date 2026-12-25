import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { AudioButtonTexts, audioRates, soundGate, toSharedAudio, useAudioPlayer, useLoadingDelay, useMessages, type AudioButtonProps as CoreAudioButtonProps } from '@ds/core';
import { ListenIcon, SlowIcon, SoundOffIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useApp, useTokens } from '../AppProvider/context.ts';
import { useAnnounceChange } from '../internal/announce.ts';
import { missingAudio } from '../internal/audio.ts';
import { useFitItem } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { InkContext } from '../internal/ink.ts';
import { animate, fade, transition, transitions } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { usePill } from '../internal/pill.ts';
import { PressBox } from '../internal/press.tsx';
import { useTextScale } from '../internal/text-scale.ts';

export interface AudioButtonProps extends CoreAudioButtonProps, NativeProps {}

export function AudioButton({ text, label, source, onPress, playing: given, loading: waiting, onEnd, slow, size = slow ? 'md' : 'lg', disabled: off, testID, style, ref }: AudioButtonProps) {
  const messages = useMessages(AudioButtonTexts);
  const disabled = useDisabled(off);
  const t = useTokens();
  const fitItem = useFitItem();
  const token = t.audioButton;
  const { createAudio = missingAudio } = useApp();
  const [shared, file] = typeof source === 'object' ? [source] : [undefined, source];
  const own = useAudioPlayer({ source: file ?? '', createAudio, rate: slow ? audioRates[0] : 1, onPhaseChange: (phase) => phase === 'ended' && onEnd?.() });
  const audio = shared ?? toSharedAudio(own);
  const playing = given ?? audio.playing;
  const loading = waiting ?? audio.loading;
  const { failed } = audio;
  const late = !['idle', 'waiting'].includes(useLoadingDelay(loading));
  const announceChange = useAnnounceChange(failed ? messages.error : late ? messages.loading : '');

  // Sesi uygulama kendi çalıcısıyla çalıyorsa kapıyı da buton kapatır: kelime sürerken efekt çalmaz.
  const held = given && source === undefined;
  useEffect(() => (held ? soundGate.hold() : undefined), [held]);

  // Dalga ses başladığında bir kez oynar, sonra ikon sakin durur.
  const [wave, setWave] = useState({ playing, count: 0 });
  if (wave.playing !== playing) setWave({ playing, count: wave.count + (playing ? 1 : 0) });

  const press = () => {
    onPress?.();
    if (source === undefined) return;
    announceChange();
    // Kelime sürerken yeniden dokunan çocuk onu baştan duymak istiyor.
    audio.replay();
    if (playing) setWave((last) => ({ ...last, count: last.count + 1 }));
  };
  const side = token.size[size];
  const { radius } = usePill(undefined, side, token.radius[size]);
  const halo = token.halo[size];
  const colors = slow ? token.slow : token;
  // Söz butonun enine sarılır: ses gelmeyince buton yeniden dokunacak parmağın altından kaymaz.
  const across = Math.max(side, token.messageWidth * token.message.fontSize * useTextScale(token.message.fontSize));
  return (
    <View style={[fitItem, styles.root, { gap: token.gap }, style]}>
      <View>
        <Animated.View
          aria-hidden
          style={[
            styles.halo,
            { top: -halo, bottom: -halo, left: -halo, right: -halo, borderRadius: radius + halo, backgroundColor: token.trace, opacity: playing ? 1 : t.opacity.hidden, transform: [{ scale: playing ? 1 : t.scale.rest }] },
            transitions([t.motion.fade, 'opacity'], [t.motion.place, 'transform']),
          ]}
        />
        <PressBox
          ref={ref}
          testID={testID}
          onPress={press}
          // Buton efekt istemez: tıklama sesi kelimenin ilk harfini örterdi.
          moment="listen"
          inactive={disabled}
          pressedFill={colors.pressed}
          radius={radius}
          touch={{ width: side, height: side }}
          aria-label={label ?? (slow ? messages.slowText(text) : messages.playText(text))}
          aria-busy={loading || undefined}
          style={[styles.press, { width: side, height: side, backgroundColor: disabled ? token.disabled.fill : colors.fill }]}
        >
          <InkContext value={disabled ? token.disabled.icon : colors.icon}>
            <Animated.View style={[{ opacity: late ? t.opacity.hidden : 1 }, transition(t.motion.fade, 'opacity')]}>
              <Icon icon={failed ? SoundOffIcon : slow ? SlowIcon : ListenIcon} size={size === 'md' ? 'md' : 'lg'} tone="inherit" playKey={wave.count} />
            </Animated.View>
            {late && (
              <View style={styles.wait}>
                <Spinner size={size === 'md' ? 'sm' : 'md'} delayed={false} label="" tone="inherit" />
              </View>
            )}
          </InkContext>
        </PressBox>
      </View>
      {failed && <Animated.Text style={[token.message, styles.message, { maxWidth: across, color: t.text.default }, animate([fade, t.motion.fade])]}>{messages.error}</Animated.Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flexShrink: 0, alignItems: 'center', maxWidth: '100%' },
  halo: { position: 'absolute', pointerEvents: 'none' },
  press: { alignItems: 'center', justifyContent: 'center' },
  wait: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  message: { textAlign: 'center' },
});
