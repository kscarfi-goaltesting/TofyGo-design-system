import { useEffect, useEffectEvent, useState } from 'react';
import { AppState, Image, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import LottieView from 'lottie-react-native';
import { shouldTofyPlay, timing, TofyStageTexts, useMessages, useTofyStage, type TofyMotion, type TofyStageProps as CoreTofyStageProps } from '@tofygo/core';
import { poseSources } from '@tofygo/art/native';
import { tofyMotions } from '@tofygo/motion';
import { tofyMotionSources } from '@tofygo/motion/native/motions';
import { tofyStillSources } from '@tofygo/motion/native/stills';
import { useEffects, useReducedMotion, useTokens } from '../TofyProvider/context.ts';
import { useAtLeast } from '../internal/container.tsx';
import { useInterrupt } from '../internal/interrupt.tsx';
import { animate, settleFrom } from '../internal/motion.ts';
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

export function TofyStage({ motion: wanted, pose, size = 'md', playKey, paused, delay = 0, alt, interactive, onEnd, testID, style, ref }: TofyStageProps) {
  const messages = useMessages(TofyStageTexts);
  const effects = useEffects();
  const t = useTokens();
  const reducedMotion = useReducedMotion();
  const isVisible = useForeground();
  const { height: screen } = useWindowDimensions();
  const wide = useAtLeast('md');
  const motion = wanted ?? 'breathe';

  // Dokununca selam: istenen hareket ya da `playKey` değişince yeniden uygulamanın dediği oynar.
  const asked = `${motion}|${playKey ?? ''}`;
  const [greeting, setGreeting] = useState({ asked, count: 0 });
  const greets = greeting.asked === asked ? greeting.count : 0;

  // Poz, hareket bitince gelir ve kalır. Oynayacak hareket yoksa baştan durur.
  const turn = `${asked}|${greets}`;
  const [ended, setEnded] = useState<string | null>(null);
  const moves = shouldTofyPlay({ isVisible: true, reducedMotion, paused }) && (greets > 0 || (wanted !== undefined && !tofyMotions[wanted].loop));
  const posed = pose !== undefined && (!moves || ended === turn);

  const canPlay = shouldTofyPlay({ isVisible, reducedMotion, paused }) && !posed;
  const stage = useTofyStage({
    motion: greets > 0 ? 'hello' : motion,
    playKey: turn,
    paused: !canPlay,
    delay: greets > 0 ? 0 : delay,
    onEnd: (done) => {
      setEnded(turn);
      onEnd?.(done);
    },
  });
  const { loop, sound, cues } = tofyMotions[stage.motion];
  const plays = stage.phase !== 'still';
  const run = `${stage.motion}|${turn}|${plays}`;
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
  const label = alt ?? messages[pose ?? shown];
  const { size: sizes, trim, tallest } = t.tofyStage;
  const full = size === 'xl';
  // Tam ekranda karenin saydam payı yer tutmaz, figür kutusunu doldurur. Kısa ekranda başlık ve buton da sığsın diye küçülür.
  const side = full ? Math.min(sizes.xl, tallest[wide ? 'wide' : 'narrow'] * screen) : sizes[size];
  const across = !full || shown === 'pass-by' || shown === 'peek-in' || pose === 'suitcase' ? 1 : 1 - 2 * trim.inline;
  const down = full ? 1 - trim.top - trim.bottom : 1;
  // Kare kutuya göre ölçülür: dar kapta kutuyla birlikte daralır. Saydam payı yandan taşar, bu pencere onu keser; üstü ve altı serbesttir.
  const view = full ? ({ top: `${(-100 * trim.top) / down}%`, height: `${100 / down}%` } as const) : styles.fill;
  const frame = full ? ({ left: `${50 - 50 / across}%`, width: `${100 / across}%`, height: '100%' } as const) : styles.fill;
  const place = full ? styles.fill : ({ position: 'absolute', left: 0, right: 0, top: `${100 * trim.top}%`, bottom: `${100 * trim.bottom}%` } as const);
  return (
    <View
      ref={ref}
      testID={testID}
      style={[styles.box, { width: side * across }, style]}
      {...(interactive ? {} : label ? { role: 'img', 'aria-label': label, accessible: true } : { 'aria-hidden': true })}
    >
      {/* Oran içeridedir: sınırlanan kutunun kendisinde Yoga yalnızca eni küçültür, boyu ilk enden hesaplar. */}
      <View style={{ width: '100%', aspectRatio: across / down }}>
        <View style={[styles.view, view]}>
          {/* Hareket gelene kadar ve azaltılmış harekette en anlamlı kare durur. */}
          {!started && !posed && <Image source={tofyStillSources[shown] as never} style={[styles.layer, frame]} resizeMode="contain" accessible={false} />}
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
              style={[styles.layer, frame, !started && styles.waiting]}
            />
          )}
        </View>
        {pose && (
          // Çizim baştan hazır bekler: hareket bitince araya boşluk girmez.
          <Animated.View style={[place, !posed && styles.waiting, posed && moves && animate([settleFrom(t.scale.pressed), t.motion.place])]}>
            <Image source={poseSources[pose] as never} style={styles.fill} resizeMode="contain" accessible={false} />
          </Animated.View>
        )}
        {interactive && <Pressable android_disableSound role="button" aria-label={messages.greet} onPress={() => setGreeting({ asked, count: greets + 1 })} style={[styles.fill, { borderRadius: t.radius.card }]} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { maxWidth: '100%' },
  fill: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  view: { position: 'absolute', left: 0, right: 0, overflow: 'hidden' },
  layer: { position: 'absolute', top: 0 },
  waiting: { opacity: 0 },
});
