import { useEffect, useEffectEvent, useState } from 'react';
import { AppState, Image, Pressable, StyleSheet, View } from 'react-native';
import LottieView from 'lottie-react-native';
import { shouldTofyPlay, timing, TofyStageTexts, useMessages, useTofyStage, type TofyMotion, type TofyStageProps as CoreTofyStageProps } from '@tofygo/core';
import { tofyMotions } from '@tofygo/motion';
import { tofyMotionSources } from '@tofygo/motion/native/motions';
import { tofyStillSources } from '@tofygo/motion/native/stills';
import { useEffects, useReducedMotion, useTokens } from '../TofyProvider/context.ts';
import { useInterrupt } from '../internal/interrupt.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface TofyStageProps extends CoreTofyStageProps, NativeProps {}

/** Sakin döngüler bir tur atıp durur: kendiliğinden başlayan hareket beş saniyeyi geçmez (WCAG 2.2.2). */
const calm: readonly TofyMotion[] = ['breathe', 'think', 'rest'];

/** Uygulama arka plandayken Tofy durur. */
function useForeground(): boolean {
  const [active, setActive] = useState(AppState.currentState !== 'background');
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => setActive(state === 'active'));
    return () => subscription.remove();
  }, []);
  return active;
}

export function TofyStage({ motion, size = 'md', playKey, paused, delay = 0, alt, interactive, onEnd, testID, style, ref }: TofyStageProps) {
  const messages = useMessages(TofyStageTexts);
  const effects = useEffects();
  const t = useTokens();
  const reducedMotion = useReducedMotion();
  const isVisible = useForeground();

  // Dokununca selam: istenen hareket ya da `playKey` değişince yeniden uygulamanın dediği oynar.
  const asked = `${motion}|${playKey ?? ''}`;
  const [greeting, setGreeting] = useState({ asked, count: 0 });
  const greets = greeting.asked === asked ? greeting.count : 0;

  const canPlay = shouldTofyPlay({ isVisible, reducedMotion, paused });
  const stage = useTofyStage({ motion: greets > 0 ? 'hello' : motion, playKey: `${asked}|${greets}`, paused: !canPlay, delay: greets > 0 ? 0 : delay, onEnd });
  const { loop, sound, cues } = tofyMotions[stage.motion];
  const plays = stage.phase !== 'still';
  const run = `${stage.motion}|${asked}|${greets}|${plays}`;
  const [drawn, setDrawn] = useState<string | null>(null);

  const cue = useEffectEvent(() => {
    if (sound) effects.sound(sound);
  });
  const started = drawn === run;
  useEffect(() => {
    if (!started) return;
    const timers = cues.map((at) => setTimeout(cue, at));
    return () => timers.forEach(clearTimeout);
  }, [started, run, cues]);

  // Azaltılmış harekette hiçbir şey oynamaz, ama bekleyen uygulama takılmaz.
  const finish = useEffectEvent(() => onEnd?.(motion));
  const skips = reducedMotion && !tofyMotions[motion].loop;
  useEffect(() => {
    if (!skips) return;
    const timer = setTimeout(finish, delay + timing.reduced);
    return () => clearTimeout(timer);
  }, [skips, asked, delay]);

  useInterrupt(stage.phase === 'playing' && !loop, stage.end);

  const shown = plays ? stage.motion : motion;
  const label = alt ?? messages[shown];
  const side = t.tofyStage.size[size];
  return (
    <View ref={ref} testID={testID} style={[{ width: side, height: side, maxWidth: '100%' }, style]} {...(interactive ? {} : label ? { role: 'img', 'aria-label': label, accessible: true } : { 'aria-hidden': true })}>
      {/* Hareket gelene kadar ve azaltılmış harekette en anlamlı kare durur. */}
      {!started && <Image source={tofyStillSources[shown] as never} style={styles.fill} resizeMode="contain" accessible={false} />}
      {plays && (
        <LottieView
          key={run}
          source={tofyMotionSources[stage.motion] as never}
          autoPlay
          loop={loop && !calm.includes(stage.motion)}
          resizeMode="contain"
          onAnimationLoaded={() => setDrawn(run)}
          onAnimationFinish={(cancelled) => {
            if (!cancelled && !loop) stage.end();
          }}
          style={[styles.fill, !started && styles.waiting]}
        />
      )}
      {interactive && <Pressable role="button" aria-label={messages.greet} onPress={() => setGreeting({ asked, count: greets + 1 })} style={[styles.fill, { borderRadius: t.radius.card }]} />}
    </View>
  );
}

const styles = StyleSheet.create({ fill: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' }, waiting: { opacity: 0 } });
