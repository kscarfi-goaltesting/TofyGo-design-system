import { useEffect, useEffectEvent, useRef, useState, type CSSProperties } from 'react';
import { hasCharacter } from '@ds/brand';
import { useScreens, type ScreenTransitionProps as CoreScreenTransitionProps } from '@ds/core';
import { breakpoints } from '@ds/tokens';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { useEffects, useApp } from '../AppProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ScreenTransitionProps extends CoreScreenTransitionProps, WebProps<HTMLDivElement> {}

/** Yola basılan izler. */
const steps = [0, 1, 2];

export function ScreenTransition({ screenKey, children, direction, kind, onEnd, testID, className, id, ref }: ScreenTransitionProps) {
  const effects = useEffects();
  const { audience } = useApp();
  const reduced = useReducedMotion();
  const { now, leaving, run, playing, ...way } = useScreens({ screenKey, children, direction, kind });
  const box = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [isWide, setIsWide] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) => entry && setIsWide(entry.contentRect.width >= breakpoints.md));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);
  /** Dar kapta karakter geçer. Geniş kapta şehre CityWindow girer; burada yalnızca sayfa kayar. */
  const isWalk = hasCharacter && playing && way.kind === 'city' && !isWide && !reduced;

  const end = () => {
    way.end();
    onEnd?.();
  };
  useInterrupt(playing, end);
  const arrive = useEffectEvent(() => {
    if (!isWalk) effects.sound('screen-change');
    if (box.current && box.current.getBoundingClientRect().top < 0) box.current.scrollIntoView();
    // Yeni ekran kendi odağını seçtiyse yerinde kalır.
    if (!screen.current || screen.current.contains(document.activeElement)) return;
    const goal = screen.current.querySelector<HTMLElement>('h1, h2, h3, h4, h5, h6') ?? screen.current;
    if (!goal.hasAttribute('tabindex')) goal.setAttribute('tabindex', '-1');
    goal.focus({ preventScroll: true });
  });
  useEffect(() => {
    if (run > 0) arrive();
  }, [run]);

  return (
    <div
      ref={useMergedRef(box, ref)}
      id={id}
      className={cx('ds-screen-transition', className)}
      data-direction={way.direction}
      data-playing={playing ? (isWalk ? 'walk' : 'page') : undefined}
      data-testid={testID}
    >
      {leaving && (
        <div key={leaving.key} className="ds-screen-transition__screen" data-leaving="" inert aria-hidden="true">
          {leaving.children}
        </div>
      )}
      <div
        key={now.key}
        ref={screen}
        className="ds-screen-transition__screen"
        onAnimationEnd={({ target, currentTarget }) => {
          if (playing && !isWalk && target === currentTarget && currentTarget.getAnimations().length === 0) end();
        }}
      >
        {now.children}
      </div>
      {playing && !isWalk && audience === 'child' && (
        <div className="ds-screen-transition__steps" aria-hidden="true">
          {steps.map((step) => (
            <span key={step} className="ds-screen-transition__step" style={{ '--_turn': step } as CSSProperties}>
              <EmblemGlyph flat />
            </span>
          ))}
        </div>
      )}
      {isWalk && (
        <div className="ds-screen-transition__walk" aria-hidden="true">
          <CharacterStage key={run} motion="pass-by" size="lg" alt="" onEnd={end} />
        </div>
      )}
    </div>
  );
}
