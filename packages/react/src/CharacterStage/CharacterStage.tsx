import { use, useEffect, useEffectEvent, useRef, useState, type RefObject } from 'react';
import { loadPose, poses } from '@ds/art';
import { hasCharacter } from '@ds/brand';
import { loadCharacterMotion, loadCharacterStill, characterMotions, widePoses } from '@ds/motion';
import { characterStages, isCharacterPose, shouldCharacterPlay, timing, CharacterStageTexts, useMessages, useCharacterStage, useMoment, useStore, type CharacterMotion, type CharacterStageProps as CoreCharacterStageProps } from '@ds/core';
import { frameOf } from '../internal/character-trim.ts';
import { cx } from '../internal/cx.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { playLottie } from '../internal/lottie-player.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { SvgArt } from '../internal/SvgArt.tsx';
import { useMergedRef } from '../internal/refs.ts';
import { inScene, SceneContext } from '../internal/scene.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface CharacterStageProps extends CoreCharacterStageProps, WebProps<HTMLDivElement> {}

/** Sakin döngüler bir tur atıp durur: kendiliğinden başlayan hareket beş saniyeyi geçmez (WCAG 2.2.2). */
const calm: readonly CharacterMotion[] = ['breathe', 'think', 'rest'];

/** Karakteri başka boyda, başka yerde ya da bastığı izle bırakan hareketler. Bitince son karede kalırlar: nefese dönse karakter sıçrar, iz silinirdi. */
const stays: readonly CharacterMotion[] = ['peek-in', 'stamp', 'jump', 'pass-by'];

/** Çizimi karenin kenarına dayanan hareket: karakter kenardan gelir. */
const fromEdge = (motion: CharacterMotion) => characterMotions[motion].trim.start === 0;

/**
 * Hareketin başladığı duruş. Çizim inene ve sırası gelene kadar bu kare durur, hareket onun üstünden başlar: karakter duruş atlamaz.
 * Bir kez oynayan hareket ayakta başlar, döngü kendi duruşunda. Kenardan gelen karakter baştan görünmez.
 */
const startOf = (motion: CharacterMotion): CharacterMotion | undefined => (fromEdge(motion) ? undefined : characterMotions[motion].loop && motion !== 'speak' ? motion : 'breathe');

/** Ekran dışındaki ve arka sekmedeki karakter durur. */
function useVisible(target: RefObject<HTMLElement | null>): boolean {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!target.current) return;
    let onScreen = true;
    const update = () => setVisible(onScreen && document.visibilityState === 'visible');
    const observer = new IntersectionObserver((entries) => {
      onScreen = entries.at(-1)?.isIntersecting ?? true;
      update();
    });
    observer.observe(target.current);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [target]);
  return visible;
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

function Stage({ motion: wanted, pose: wantedPose, size = 'md', grounded, playKey, paused, delay = 0, alt, interactive, onEnd, testID, className, id, ref }: CharacterStageProps) {
  const messages = useMessages(CharacterStageTexts);
  const moment = useMoment();
  const reducedMotion = useReducedMotion();
  const holder = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const isVisible = useVisible(holder);
  const motion = wanted ?? 'breathe';
  // Marka bu pozu çizmemişse karakter hareketiyle kalır, ekrandan kaybolmaz.
  const pose = wantedPose && isCharacterPose(wantedPose) ? wantedPose : undefined;
  const fills = size === 'fill';
  const cropped = size === 'xl' || (grounded && !fills);

  // Dokununca selam: istenen hareket ya da `playKey` değişince yeniden uygulamanın dediği oynar.
  const asked = `${motion}|${playKey ?? ''}`;
  const [greeting, setGreeting] = useState({ asked, count: 0 });
  const greets = greeting.asked === asked ? greeting.count : 0;

  // Poz, hareket bitince gelir ve kalır. Oynayacak hareket yoksa baştan durur.
  const turn = `${asked}|${greets}`;
  const played = greets > 0 ? 'hello' : motion;
  const [ended, setEnded] = useState<string | null>(null);
  /** Oynamayacak tur: çizimi inmedi ya da kenardan gelen karakter yarıda kesildi. Karakter duran karesinde kalır. */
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
  const { loop, moment: own, cues } = characterMotions[now];
  /** Ekranda çizili duran hareket. Yenisi çizilene kadar yerinde kalır: karakter iki hareket arasında kaybolmaz. */
  const shown = useRef<AbortController | null>(null);
  /** Ekrandaki karakterin boyunu veren sahne. Damga ve zıplama karakteri küçük çizer: yenisi eski boyda belirir, sonra oturur. */
  const stood = useRef(scene);
  const [drawn, setDrawn] = useState(false);

  const cue = useEffectEvent(() => {
    if (own) moment(own);
  });
  const end = useEffectEvent(() => {
    if (stays.includes(now)) setRested(turn);
    stage.end();
  });
  // Çizim inmezse bekleyen uygulama takılmaz. Hareketin ardından gelen nefes inmediyse son kare zaten durur.
  const fail = useEffectEvent(() => {
    if (now !== played) return;
    setHalted(turn);
    if (!loop) onEnd?.(played);
  });
  useEffect(() => {
    if (!plays || !box.current) return;
    const run = new AbortController();
    let current = true;
    /** Bu turda daha çizilmemiş vuruşlar. */
    let ahead = [...cues];
    const goesOn = loop && !calm.includes(now);
    // Çizim ilk seferde geç gelir, ses beklemez. Vuruşu daha geçmediyse hareket o kadar ileriden başlar: damga yine sesiyle iner.
    const began = performance.now();
    const from = () => {
      const late = performance.now() - began;
      return !loop && late < (cues[0] ?? 0) ? late : 0;
    };
    playLottie(
      box.current,
      loadCharacterMotion(now),
      {
        loop: goesOn,
        place: inScene(scene, now),
        before: shown.current && stood.current !== scene ? { translate: 'none', scale: 'none', ...inScene(stood.current, now) } : undefined,
        from,
        onStart: () => {
          stood.current = scene;
          shown.current?.abort();
          shown.current = run;
          setDrawn(true);
        },
        // Ses, vuruşun çizildiği karede başlar. En yakın kare için 60 karelik ekranda yarım kare öne bakılır; atlanan kareler tek ses verir.
        onFrame: (at) => {
          const left = ahead.filter((beat) => beat > at + 8);
          if (current && left.length < ahead.length) cue();
          ahead = left;
        },
        onLoop: now === 'walk' ? () => (ahead = [...cues]) : undefined,
        onEnd: loop ? undefined : () => current && end(),
      },
      run.signal,
    ).catch(() => current && fail());
    return () => {
      current = false;
      if (shown.current !== run) run.abort();
    };
  }, [plays, now, asked, greets, loop, cues, scene]);
  useEffect(() => {
    if (!plays) return;
    return () => {
      shown.current?.abort();
      shown.current = null;
      setDrawn(false);
    };
  }, [plays]);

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
  const label = alt ?? messages[pose ?? (plays ? now : motion)];
  return (
    <div
      ref={useMergedRef(holder, ref)}
      id={id}
      className={cx('ds-character-stage', className)}
      // Dokununca gelen selam pencereyi değiştirmez: ölçü, uygulamanın istediği harekettendir.
      style={cropped || fills || pose ? frameOf(outer ?? motion, fills && pose ? poses[pose].aspectRatio : undefined) : undefined}
      data-size={size}
      data-cropped={cropped || undefined}
      data-motion-name={now}
      data-playing={drawn || undefined}
      data-pose={pose}
      data-wide={(pose && widePoses.includes(pose)) || undefined}
      data-posed={posed || undefined}
      data-testid={testID}
      {...(interactive ? {} : label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {/* Hareket gelene kadar onun ilk duruşu, oynamayacaksa en anlamlı kare durur. */}
      {!posed && still && <SvgArt className="ds-character-stage__still" name={still} load={() => loadCharacterStill(still)} place={inScene(scene, still)} />}
      {pose && <SvgArt className="ds-character-stage__pose" name={pose} load={() => loadPose(pose)} place={inScene(scene)} />}
      <div ref={box} className="ds-character-stage__motion" aria-hidden="true" />
      {interactive && <button type="button" className="ds-character-stage__greet" aria-label={messages.greet} onClick={() => setGreeting({ asked, count: greets + 1 })} />}
    </div>
  );
}
