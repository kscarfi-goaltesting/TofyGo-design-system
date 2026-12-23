import { useEffect, useRef, useState } from 'react';
import { loadTofyMotion, loadTofyStill, tofyMotions } from '@tofygo/motion';
import { useBreathLimit, useLocale, useTofyStage, type TofyStageProps as CoreTofyStageProps } from '@tofygo/core';
import { useEffects, useTofy } from '../TofyProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { playLottie } from '../internal/lottie-player.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface TofyStageProps extends CoreTofyStageProps, WebProps {}

/** Görünen kabı izler; sekmesi arka planda ya da ekran dışındaysa Tofy durur. */
function useVisible(element: React.RefObject<HTMLElement | null>): boolean {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const target = element.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)), { threshold: 0.1 });
    observer.observe(target);
    return () => observer.disconnect();
  }, [element]);
  return visible;
}

export function TofyStage({ motion, size = 'md', playKey, paused = false, delay = 0, alt, onEnd, testID, className, id, ref }: TofyStageProps) {
  const holder = useRef<HTMLDivElement>(null);
  const still = useRef<HTMLDivElement>(null);
  const lottieBox = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const visible = useVisible(holder);
  const { locale } = useLocale();
  const effects = useEffects();
  const { motion: motionMode } = useTofy();

  const stage = useTofyStage({ motion, playKey, paused: paused || !visible, delay, onEnd });
  const info = tofyMotions[stage.motion];

  // Nefes, soru okunurken dikkati dağıtmasın diye bir turdan sonra donar; öbür hareketler etkilenmez.
  const breath = useBreathLimit(stage.motion === 'breathe' ? 1 : undefined);
  const showLottie = stage.phase !== 'still' && !reduced && !(stage.motion === 'breathe' && breath.stopped);

  useEffect(() => {
    let cancelled = false;
    void loadTofyStill(stage.motion).then((svg) => {
      if (!cancelled && still.current) still.current.innerHTML = svg;
    });
    return () => {
      cancelled = true;
    };
  }, [stage.motion]);

  useEffect(() => {
    if (!showLottie || !lottieBox.current) return;
    let destroy: (() => void) | undefined;
    let cancelled = false;
    void loadTofyMotion(stage.motion).then((data) => {
      if (cancelled || !lottieBox.current) return;
      void playLottie(lottieBox.current, data, {
        loop: info.loop,
        onEnd: () => {
          if (info.sound) effects.sound(info.sound);
          stage.end();
        },
      }).then((next) => {
        if (cancelled) next();
        else destroy = next;
      });
    });
    const loopTimer = info.loop ? setTimeout(() => breath.loop(), info.duration) : undefined;
    return () => {
      cancelled = true;
      if (loopTimer) clearTimeout(loopTimer);
      destroy?.();
    };
    // Yalnızca oynayan hareket değişince yeniden kurulur; `stage`/`breath`/`effects` her çizimde yeni nesnedir.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showLottie, stage.motion, playKey]);

  const label = alt === '' ? undefined : (alt ?? info.alt[locale === 'tr' ? 'tr' : 'en']);
  return (
    <div
      ref={(node) => {
        holder.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      id={id}
      className={cx('tg-tofy', className)}
      data-size={size}
      data-motion={motionMode === 'reduce' ? 'reduce' : undefined}
      data-testid={testID}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <div ref={still} className="tg-tofy__still" aria-hidden={showLottie || undefined} />
      <div ref={lottieBox} className="tg-tofy__lottie" data-hidden={!showLottie || undefined} aria-hidden="true" />
    </div>
  );
}
