import { useEffect, useEffectEvent, useRef, useState, type RefObject } from 'react';
import { loadPose } from '@ds/art';
import { hasCharacter } from '@ds/brand';
import { loadCharacterMotion, loadCharacterStill, characterMotions } from '@ds/motion';
import { shouldCharacterPlay, timing, CharacterStageTexts, useMessages, useCharacterStage, type CharacterMotion, type CharacterStageProps as CoreCharacterStageProps } from '@ds/core';
import { useEffects } from '../AppProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { playLottie } from '../internal/lottie-player.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { SvgArt } from '../internal/SvgArt.tsx';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface CharacterStageProps extends CoreCharacterStageProps, WebProps<HTMLDivElement> {}

/** Sakin döngüler bir tur atıp durur: kendiliğinden başlayan hareket beş saniyeyi geçmez (WCAG 2.2.2). */
const calm: readonly CharacterMotion[] = ['breathe', 'think', 'rest'];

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

function Stage({ motion: wanted, pose, size = 'md', playKey, paused, delay = 0, alt, interactive, onEnd, testID, className, id, ref }: CharacterStageProps) {
  const messages = useMessages(CharacterStageTexts);
  const effects = useEffects();
  const reducedMotion = useReducedMotion();
  const holder = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const isVisible = useVisible(holder);
  const motion = wanted ?? 'breathe';

  // Dokununca selam: istenen hareket ya da `playKey` değişince yeniden uygulamanın dediği oynar.
  const asked = `${motion}|${playKey ?? ''}`;
  const [greeting, setGreeting] = useState({ asked, count: 0 });
  const greets = greeting.asked === asked ? greeting.count : 0;

  // Poz, hareket bitince gelir ve kalır. Oynayacak hareket yoksa baştan durur.
  const turn = `${asked}|${greets}`;
  const [ended, setEnded] = useState<string | null>(null);
  const moves = shouldCharacterPlay({ isVisible: true, reducedMotion, paused }) && (greets > 0 || (wanted !== undefined && !characterMotions[wanted].loop));
  const posed = pose !== undefined && (!moves || ended === turn);

  const canPlay = shouldCharacterPlay({ isVisible, reducedMotion, paused }) && !posed;
  const stage = useCharacterStage({
    motion: greets > 0 ? 'hello' : motion,
    playKey: turn,
    paused: !canPlay,
    delay: greets > 0 ? 0 : delay,
    onEnd: (done) => {
      setEnded(turn);
      onEnd?.(done);
    },
  });
  const { loop, sound, cues } = characterMotions[stage.motion];
  const plays = stage.phase !== 'still';
  /** Ekranda çizili duran hareket. Yenisi çizilene kadar yerinde kalır: karakter iki hareket arasında kaybolmaz. */
  const shown = useRef<AbortController | null>(null);
  const [drawn, setDrawn] = useState(false);

  const cue = useEffectEvent(() => {
    if (sound) effects.sound(sound);
  });
  const end = useEffectEvent(stage.end);
  useEffect(() => {
    if (!plays || !box.current) return;
    const run = new AbortController();
    let current = true;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const cueAll = () => cues.forEach((at) => timers.push(setTimeout(cue, at)));
    const goesOn = loop && !calm.includes(stage.motion);
    void playLottie(
      box.current,
      loadCharacterMotion(stage.motion),
      {
        loop: goesOn,
        onStart: () => {
          shown.current?.abort();
          shown.current = run;
          setDrawn(true);
          cueAll();
        },
        onLoop: stage.motion === 'walk' ? () => current && cueAll() : undefined,
        onEnd: loop ? undefined : () => current && end(),
      },
      run.signal,
    );
    return () => {
      current = false;
      timers.forEach(clearTimeout);
      if (shown.current !== run) run.abort();
    };
  }, [plays, stage.motion, asked, greets, loop, cues]);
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

  useInterrupt(stage.phase === 'playing' && !loop, stage.end);

  const still = stage.phase === 'still' ? motion : stage.motion;
  const label = alt ?? messages[pose ?? still];
  return (
    <div
      ref={useMergedRef(holder, ref)}
      id={id}
      className={cx('ds-character-stage', className)}
      data-size={size}
      data-motion-name={stage.motion}
      data-playing={drawn || undefined}
      data-pose={pose}
      data-posed={posed || undefined}
      data-testid={testID}
      {...(interactive ? {} : label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {/* Hareket gelene kadar ve azaltılmış harekette en anlamlı kare durur. */}
      {!posed && <SvgArt className="ds-character-stage__still" name={still} load={() => loadCharacterStill(still)} />}
      {pose && <SvgArt className="ds-character-stage__pose" name={pose} load={() => loadPose(pose)} />}
      <div ref={box} className="ds-character-stage__motion" aria-hidden="true" />
      {interactive && <button type="button" className="ds-character-stage__greet" aria-label={messages.greet} onClick={() => setGreeting({ asked, count: greets + 1 })} />}
    </div>
  );
}
