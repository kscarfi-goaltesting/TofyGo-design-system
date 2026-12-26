import { Component, useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { hasCharacter } from '@ds/brand';
import { CharacterHoldContext, useScreens, useMoment, type ScreenTransitionProps as CoreScreenTransitionProps } from '@ds/core';
import { breakpoints } from '@ds/tokens';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { useApp } from '../AppProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { toStart } from '../internal/pinned.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ScreenTransitionProps extends CoreScreenTransitionProps, WebProps<HTMLDivElement> {}

/** Yola basılan izler. */
const steps = [0, 1, 2];

/** Ekran değişmeden hemen önce haber verir. Eski ekran kalkınca sayfa kısalabilir ve tarayıcı kaydırmayı geri alır; yeri ondan önce okunur. */
class Before extends Component<{ run: number; read: () => void }> {
  override getSnapshotBeforeUpdate({ run }: { run: number }) {
    if (run !== this.props.run) this.props.read();
    return null;
  }
  override componentDidUpdate() {}
  override render() {
    return null;
  }
}

export function ScreenTransition({ screenKey, children, direction, kind, onEnd, testID, className, id, ref }: ScreenTransitionProps) {
  const moment = useMoment();
  const { audience } = useApp();
  const reduced = useReducedMotion();
  const { now, leaving, run, playing, ...way } = useScreens({ screenKey, children, direction, kind });
  const box = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const left = useRef<HTMLDivElement>(null);
  const before = useRef<DOMRect | null>(null);
  const [isWide, setIsWide] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) => entry && setIsWide(entry.contentRect.width >= breakpoints.md));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);
  /** Dar kapta karakter geçer. Geniş kapta şehre CityWindow girer; burada yalnızca sayfa kayar. */
  const isWalk = hasCharacter && playing && way.kind === 'city' && !isWide && !reduced;

  /** Karakter geçti, zemini açılıyor. Yeni ekran altında hazırdır, dokunuşu o alır. */
  const [isLifted, setLifted] = useState(false);
  const isLifting = isLifted && !playing;

  const end = () => {
    setLifted(isWalk);
    way.end();
    onEnd?.();
  };
  useInterrupt(playing, end);
  useLayoutEffect(() => {
    if (run === 0 || !box.current) return;
    toStart(box.current);
    if (!left.current || !before.current) return;
    // Giden ekran görüldüğü yerde ve boyda kalır: kaydırılmışsa başına sıçramaz, gelen ekran uzunsa altındaki buton aşağı kaymaz.
    const { top, height } = before.current;
    left.current.style.insetBlock = `${top - box.current.getBoundingClientRect().top}px auto`;
    left.current.style.blockSize = `${height}px`;
  }, [run]);
  const arrive = useEffectEvent(() => {
    if (!isWalk) moment('screen-change');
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
      <Before
        run={run}
        read={() => {
          before.current = box.current?.getBoundingClientRect() ?? null;
        }}
      />
      {leaving && (
        <div key={leaving.key} ref={left} className="ds-screen-transition__screen" data-leaving="" inert aria-hidden="true">
          <CharacterHoldContext value>{leaving.children}</CharacterHoldContext>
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
        <CharacterHoldContext value={isWalk}>{now.children}</CharacterHoldContext>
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
      {(isWalk || isLifting) && (
        <div
          className="ds-screen-transition__walk"
          data-lifting={isLifting || undefined}
          aria-hidden="true"
          onAnimationEnd={({ target, currentTarget }) => {
            if (isLifting && target === currentTarget) setLifted(false);
          }}
        >
          {isWalk && (
            <div className="ds-screen-transition__scene">
              <CharacterStage key={run} motion="pass-by" size="lg" alt="" onEnd={end} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
