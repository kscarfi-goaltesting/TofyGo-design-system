import { use, useEffect, useEffectEvent, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AppState, Image, Pressable, StyleSheet, useWindowDimensions, View, type HostInstance, type LayoutChangeEvent } from 'react-native';
import Animated from 'react-native-reanimated';
import LottieView from 'lottie-react-native';
import { characterStages, isCharacterPose, shouldCharacterPlay, timing, CharacterStageTexts, useMessages, useCharacterStage, useMoment, useStore, type CharacterMotion, type CharacterStageProps as CoreCharacterStageProps } from '@ds/core';
import { poses } from '@ds/art';
import { poseSources } from '@ds/art/native';
import { hasCharacter } from '@ds/brand';
import { characterMotions, sceneFrame, standIn, widePoses } from '@ds/motion';
import { characterMotionSources } from '@ds/motion/native/motions';
import { characterStillSources } from '@ds/motion/native/stills';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { useAtLeast } from '../internal/container.tsx';
import { useInterrupt } from '../internal/interrupt.tsx';
import { animate, settleFrom, travel } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useCharacterTaken, useOrigin } from '../internal/origin.tsx';
import { useMergedRef } from '../internal/refs.ts';
import { inScene, SceneContext } from '../internal/scene.ts';

export interface CharacterStageProps extends CoreCharacterStageProps, NativeProps {}

/** Sakin döngüler bir tur atıp durur: kendiliğinden başlayan hareket beş saniyeyi geçmez (WCAG 2.2.2). */
const calm: readonly CharacterMotion[] = ['breathe', 'think', 'rest'];

/** Karakteri başka boyda, başka yerde ya da bastığı izle bırakan hareketler. Bitince son karede kalırlar: nefese dönse karakter sıçrar, iz silinirdi. */
const stays: readonly CharacterMotion[] = ['peek-in', 'stamp', 'jump', 'pass-by'];

/** Çizimi karenin kenarına dayanan hareket: karakter kenardan gelir. */
const fromEdge = (motion: CharacterMotion) => characterMotions[motion].trim.start === 0;

/**
 * Hareketin başladığı duruş. Çizim açılana ve sırası gelene kadar bu kare durur, hareket onun üstünden başlar: karakter duruş atlamaz.
 * Bir kez oynayan hareket ayakta başlar, döngü kendi duruşunda. Kenardan gelen karakter baştan görünmez.
 */
const startOf = (motion: CharacterMotion): CharacterMotion | undefined => (fromEdge(motion) ? undefined : characterMotions[motion].loop && motion !== 'speak' ? motion : 'breathe');

/** Uygulama arka plandayken karakter durur. */
function useForeground(): boolean {
  const [active, setActive] = useState(AppState.currentState !== 'background');
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => setActive(state === 'active'));
    return () => subscription.remove();
  }, []);
  return active;
}

/** Maskotu olmayan markada hiçbir şey çizilmez, ama hareketin bitmesini bekleyen uygulama takılmaz. */
export function CharacterStage(props: CharacterStageProps) {
  return hasCharacter ? <Stage {...props} /> : <Nobody {...props} />;
}

function Nobody({ motion, playKey, delay = 0, onEnd }: CharacterStageProps) {
  const finish = useEffectEvent(() => motion && onEnd?.(motion));
  useEffect(() => {
    const timer = setTimeout(finish, delay + timing.reduced);
    return () => clearTimeout(timer);
  }, [motion, playKey, delay]);
  return null;
}

function Stage({ motion: wanted, pose: wantedPose, size = 'md', grounded, playKey, paused, delay = 0, alt, interactive, onEnd, testID, style, ref }: CharacterStageProps) {
  const messages = useMessages(CharacterStageTexts);
  const moment = useMoment();
  const t = useTokens();
  const reducedMotion = useReducedMotion();
  const isVisible = useForeground();
  const window = useWindowDimensions();
  const wide = useAtLeast('md');
  const motion = wanted ?? 'breathe';
  // Marka bu pozu çizmemişse karakter hareketiyle kalır, ekrandan kaybolmaz.
  const pose = wantedPose && isCharacterPose(wantedPose) ? wantedPose : undefined;
  const held = useOrigin(pose === 'welcome' ? 'passport' : null);
  const isAway = useCharacterTaken();

  // Dokununca selam: istenen hareket ya da `playKey` değişince yeniden uygulamanın dediği oynar.
  const asked = `${motion}|${playKey ?? ''}`;
  const [greeting, setGreeting] = useState({ asked, count: 0 });
  const greets = greeting.asked === asked ? greeting.count : 0;

  // Poz, hareket bitince gelir ve kalır. Oynayacak hareket yoksa baştan durur.
  const turn = `${asked}|${greets}`;
  const played = greets > 0 ? 'hello' : motion;
  const [ended, setEnded] = useState<string | null>(null);
  /** Oynamayacak tur: çizimi açılmadı ya da kenardan gelen karakter yarıda kesildi. Karakter duran karesinde kalır. */
  const [halted, setHalted] = useState<string | null>(null);
  /** Kendi bitip son karesinde kalan tur. */
  const [rested, setRested] = useState<string | null>(null);
  const goes = shouldCharacterPlay({ isVisible: true, reducedMotion, paused }) && halted !== turn;
  const moves = goes && (greets > 0 || (wanted !== undefined && !characterMotions[wanted].loop));
  const posed = pose !== undefined && (!moves || ended === turn);

  const canPlay = goes && isVisible && !posed;
  const stage = useCharacterStage({
    motion: played,
    playKey: turn,
    paused: !canPlay,
    delay: greets > 0 ? 0 : delay,
    onEnd: (done) => {
      setEnded(turn);
      onEnd?.(done);
    },
  });
  const plays = stage.phase !== 'still';
  const now = stage.phase === 'breathing' && rested === turn ? played : stage.motion;
  // Bütün çizimler sahnenin asıl hareketindeki boyda ve yerdedir.
  const outer = use(SceneContext);
  const scene = outer ?? played;
  /** Damga ve zıplama karakteri küçük çizer: sahne değişince karakter eski boyunda başlar, yenisine oturur. */
  const [stood, setStood] = useState({ scene, before: scene });
  if (stood.scene !== scene) setStood({ scene, before: stood.scene });
  const { loop, moment: own, cues } = characterMotions[now];
  const run = `${now}|${turn}`;
  /** Çizimi açılıp ekrana gelen son hareket. Hareket değişince yenisi açılana kadar yerinde durur: karakter bir an bile kaybolmaz. */
  const [drawn, setDrawn] = useState<{ run: string; motion: CharacterMotion } | null>(null);
  if (!plays && drawn) setDrawn(null);
  const layers = [...(drawn && drawn.run !== run ? [drawn] : []), { run, motion: now }];

  const cue = useEffectEvent(() => {
    if (own) moment(own);
  });
  const started = drawn?.run === run;
  useEffect(() => {
    if (!started) return;
    const timers = cues.map((at) => setTimeout(cue, at));
    return () => timers.forEach(clearTimeout);
  }, [started, run, cues]);

  // Azaltılmış harekette hiçbir şey oynamaz, ama bekleyen uygulama takılmaz.
  const finish = useEffectEvent(() => onEnd?.(motion));
  const skips = reducedMotion && !characterMotions[motion].loop;
  useEffect(() => {
    if (!skips) return;
    const timer = setTimeout(finish, delay + timing.reduced);
    return () => clearTimeout(timer);
  }, [skips, asked, delay]);

  useInterrupt(stage.phase === 'playing' && !loop, () => {
    if (fromEdge(played)) setHalted(turn);
    stage.end();
  });

  const waitsTurn = useStore(characterStages) !== null && !stage.isActive;
  const still = canPlay && !waitsTurn ? startOf(now) : motion;
  const shown = plays ? now : motion;
  const label = alt ?? messages[pose ?? shown];
  const { size: sizes, tallest, share } = t.characterStage;
  const fills = size === 'fill';
  const full = size === 'xl' || fills || grounded;
  // Dokununca gelen selam pencereyi değiştirmez: ölçü, uygulamanın istediği harekettendir.
  const trim = sceneFrame(outer ?? motion, fills && pose ? poses[pose].aspectRatio : undefined);
  const across = !full || shown === 'pass-by' || shown === 'peek-in' || (pose && widePoses.includes(pose)) ? 1 : 1 - 2 * trim.inline;
  // Kenardan bakan, karenin altından çıkar: altta kırpılacak pay yoktur.
  const down = full ? 1 - trim.peak - (shown === 'peek-in' ? 0 : trim.bottom) : 1;
  const room = useRoom(fills);
  const basis = wide ? 'wide' : 'narrow';
  // Kırpılan karede saydam pay yer tutmaz, figür kutusunu doldurur. Tam ekranda, kısa ekrana başlık ve buton da sığsın diye küçülür: ölçü karenin değil, pencerenin boyudur.
  const tall = (tallest[basis] * window.height) / down;
  const side = fills
    ? Math.min(sizes.fill, (share[basis] * (room.width ?? window.width)) / across, room.height === undefined ? tall : room.height / down)
    : Math.min(sizes[size], size === 'xl' ? tall : Infinity);
  // Kare kutuya göre ölçülür: dar kapta kutuyla birlikte daralır. Saydam payı yandan taşar, bu pencere onu keser; üstü ve altı serbesttir.
  // Kalan yeri dolduranda yan da serbesttir: selam veren kol pozdan geniş açılırsa kutudan biraz taşar.
  const view = full ? ({ top: `${(-100 * trim.peak) / down}%`, height: `${100 / down}%`, overflow: fills ? 'visible' : 'hidden' } as const) : styles.fill;
  const frame = full ? ({ left: `${50 - 50 / across}%`, width: `${100 / across}%`, height: '100%' } as const) : styles.fill;
  const resize = useMemo(() => {
    const from = standIn(stood.before, stood.scene);
    return from && travel({ away: [{ translateX: `${(100 * from.x) / across}%` }, { translateY: `${100 * from.y}%` }, { scale: from.scale }], home: [{ translateX: '0%' }, { translateY: '0%' }, { scale: 1 }] });
  }, [stood, across]);
  const place = { position: 'absolute', left: 0, right: 0, top: `${(100 * (trim.top - (full ? trim.peak : 0))) / down}%`, bottom: full ? 0 : `${100 * trim.bottom}%` } as const;
  return (
    <View
      ref={useMergedRef(room.ref, ref)}
      onLayout={room.onLayout}
      testID={testID}
      style={[fills ? [styles.room, { minHeight: sizes.sm }] : [styles.box, { width: side * across }], isAway && styles.waiting, style]}
      {...(interactive ? {} : label ? { role: 'img', 'aria-label': label, accessible: true } : { 'aria-hidden': true })}
    >
      {/* Oran içeridedir: sınırlanan kutunun kendisinde Yoga yalnızca eni küçültür, boyu ilk enden hesaplar. */}
      <View style={fills ? { width: side * across, height: side * down } : { width: '100%', aspectRatio: across / down }}>
        <Animated.View style={[styles.view, view, resize && !reducedMotion && animate([resize, t.motion.place])]}>
          {/* Hareket gelene kadar onun ilk duruşu, oynamayacaksa en anlamlı kare durur. Belirerek gelmez: hareket yarı saydam bir karenin yerini almaz. */}
          {!drawn && !posed && still && <Image source={characterStillSources[still] as never} fadeDuration={0} style={[styles.layer, frame, inScene(scene, still)]} resizeMode="contain" accessible={false} />}
          {plays &&
            layers.map((layer) => (
              <LottieView
                key={layer.run}
                source={characterMotionSources[layer.motion] as never}
                autoPlay
                loop={characterMotions[layer.motion].loop && !calm.includes(layer.motion)}
                resizeMode="contain"
                onAnimationLoaded={() => setDrawn(layer)}
                onAnimationFailure={() => {
                  // Çizim açılmazsa bekleyen uygulama takılmaz.
                  if (layer.run !== run || now !== played) return;
                  setHalted(turn);
                  if (!loop) onEnd?.(played);
                }}
                onAnimationFinish={(cancelled) => {
                  if (layer.run !== run || cancelled || loop) return;
                  if (stays.includes(now)) setRested(turn);
                  stage.end();
                }}
                style={[styles.layer, frame, inScene(scene, layer.motion), layer.run !== drawn?.run && styles.waiting]}
              />
            ))}
        </Animated.View>
        {pose && (
          // Çizim baştan hazır bekler: hareket bitince araya boşluk girmez.
          <Animated.View ref={held.ref} style={[place, !posed && styles.waiting, posed && moves && animate([settleFrom(t.scale.pressed), t.motion.place])]}>
            <Image source={poseSources[pose] as never} style={[styles.fill, inScene(scene)]} resizeMode="contain" accessible={false} />
          </Animated.View>
        )}
        {interactive && (
          // Ayaklar kenara basar, dokunma alanı basmaz: alttaki karta basan parmak karaktere değmez.
          <Pressable
            android_disableSound
            role="button"
            aria-label={messages.greet}
            onPress={() => setGreeting({ asked, count: greets + 1 })}
            style={[styles.fill, { borderRadius: t.radius.card }, full && !fills && { height: 'auto', bottom: t.space.xs }]}
          />
        )}
      </View>
    </View>
  );
}

/** Kalan yeri dolduran sahne kendi kutusunu ölçer. İlk kare de ölçülü çizilir, ölçü bilmeyen ortamda ekrandan tahmin edilir. */
function useRoom(fills: boolean) {
  const ref = useRef<HostInstance>(null);
  const [room, setRoom] = useState<{ width?: number; height?: number }>({});
  const take = (width: number, height: number) => setRoom((last) => (last.width === width && last.height === height ? last : { width, height }));
  useLayoutEffect(() => {
    const target = ref.current;
    if (!fills || !target || !('getBoundingClientRect' in target)) return;
    const { width, height } = target.getBoundingClientRect();
    if (width > 0) take(width, height);
  }, [fills]);
  return { ...room, ref, onLayout: fills ? ({ nativeEvent: { layout } }: LayoutChangeEvent) => take(layout.width, layout.height) : undefined };
}

const styles = StyleSheet.create({
  box: { maxWidth: '100%' },
  /** Çizim düzene girmez: ayakları alt kenardadır, yer dar gelince kısalan odur. */
  room: { alignSelf: 'stretch', flexGrow: 1, flexShrink: 1, flexBasis: 0, alignItems: 'center', justifyContent: 'flex-end' },
  fill: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  // Taşan saydam pay yanındaki butonun üstüne gelebilir: çizim dokunuşu tutmaz.
  view: { position: 'absolute', left: 0, right: 0, overflow: 'hidden', pointerEvents: 'none' },
  layer: { position: 'absolute', top: 0 },
  waiting: { opacity: 0 },
});
