import { Component, useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type AnimationEvent, type CSSProperties } from 'react';
import { emblemShape, hasCharacter } from '@ds/brand';
import { CharacterHoldContext, heldPassport, nightPrint, passportParts, useScreens, useMoment, type ScreenTransitionProps as CoreScreenTransitionProps } from '@ds/core';
import { breakpoints } from '@ds/tokens';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { useApp } from '../AppProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { listenAll, useInterrupt } from '../internal/interrupt.ts';
import { toStart } from '../internal/pinned.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ScreenTransitionProps extends CoreScreenTransitionProps, WebProps<HTMLDivElement> {}

/** Yola basılan izler. */
const steps = [0, 1, 2];

/** Çizimdeki pasaport her modda aynı renktir: büyüyen eşi de açık temanın renklerini okur. */
const asDrawn = { className: 'ds-scope', 'data-theme': 'light', 'data-contrast': 'normal' } as const;

/** Gecenin çıktığı parça: günün izi, damga ya da basılan buton. */
const nightSources = ['.ds-skill-progress__emblem', '.ds-stamp'];

/** Büyüyen parçanın yerini hareketin okuduğu değişkenlere yazar. Kaynağı bulunmayan geçişte `false`. */
function place(box: HTMLElement, left: HTMLElement, kind: string | undefined, pressed: Element | null): boolean {
  const { x, y, width, height } = box.getBoundingClientRect();
  const page = { width, height: Math.min(height, window.innerHeight) };
  const seen = (part: Element | null | undefined) => {
    const at = part?.getBoundingClientRect();
    return at?.width ? { x: at.x - x, y: at.y - y, width: at.width, height: at.height } : null;
  };
  const write = (values: Record<string, string | number>) => {
    for (const name in values) box.style.setProperty(`--_${name}`, `${values[name]}`);
    return true;
  };
  const lay = (part: { x: number; y: number; width: number; height: number }) => ({ left: `${part.x}px`, top: `${part.y}px`, wide: `${part.width}px`, tall: `${part.height}px` });
  if (kind === 'cover') {
    const book = heldPassport(seen(left.querySelector('[data-pose="welcome"] > .ds-character-stage__pose')), page);
    if (!book) return false;
    const { from } = book;
    return write({
      ...lay(book),
      corner: `${book.corner}px`,
      middle: `${book.x + book.width / 2}px ${book.y + book.height / 2}px`,
      held: `translate(${from.x}px, ${from.y}px) rotate(${from.turn}deg) skewX(${from.lean}deg)`,
      high: `${from.height}px`,
      scale: from.scale,
    });
  }
  const own = seen(left.querySelector(nightSources[0]!));
  const part = own ?? seen(left.querySelector(nightSources[1]!)) ?? seen(left.contains(pressed) ? pressed!.closest('button') : null) ?? { ...page, x: 0, y: 0 };
  const print = nightPrint(part, page, own !== null);
  return print !== null && write({ ...lay(print), middle: `${print.core.x}px ${print.core.y}px`, scale: print.from, full: print.to });
}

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
  const isGrowing = way.kind === 'cover' || way.kind === 'night';
  /** Kaynağı bulunmayan geçiş: yeni ekran yalnızca belirir. */
  const [sourceless, setSourceless] = useState(0);
  const look = !playing ? undefined : isWalk ? 'walk' : !isGrowing ? 'page' : reduced || sourceless === run ? 'fade' : way.kind;
  const pressed = useRef<Element | null>(null);

  /** Karakter geçti, zemini açılıyor. Yeni ekran altında hazırdır, dokunuşu o alır. */
  const [isLifted, setLifted] = useState(false);
  const isLifting = isLifted && !playing;

  /** Biten son geçiş. Aynı karede biten iki hareket ikisi de haber verir, geçiş bir kez biter. */
  const ended = useRef(0);
  const end = () => {
    if (ended.current === run) return;
    ended.current = run;
    setLifted(isWalk);
    way.end();
    onEnd?.();
  };
  useInterrupt(playing, ({ type }) => {
    // Yeni ekran daha yerine oturmadı: kesen dokunuş altından çıkan butona basmaz.
    const isEarly = isGrowing && type === 'pointerdown' && screen.current?.getAnimations().length !== 0;
    end();
    if (!isEarly) return;
    const stop = listenAll(['click', 'pointerdown'], (event) => {
      stop();
      if (event.type !== 'click') return;
      event.stopPropagation();
      event.preventDefault();
    });
  });
  const change = useEffectEvent(() => {
    if (!box.current) return;
    toStart(box.current);
    if (!left.current || !before.current) return;
    // Giden ekran görüldüğü yerde ve boyda kalır: kaydırılmışsa başına sıçramaz, gelen ekran uzunsa altındaki buton aşağı kaymaz.
    const { top, height } = before.current;
    left.current.style.insetBlock = `${top - box.current.getBoundingClientRect().top}px auto`;
    left.current.style.blockSize = `${height}px`;
    if (isGrowing && !place(box.current, left.current, way.kind, pressed.current)) setSourceless(run);
  });
  useLayoutEffect(() => {
    if (run > 0) change();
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

  const finish = ({ target, currentTarget }: AnimationEvent) => {
    if (playing && target === currentTarget && currentTarget.getAnimations().every(({ playState }) => playState === 'finished')) end();
  };

  return (
    <div
      ref={useMergedRef(box, ref)}
      id={id}
      className={cx('ds-screen-transition', className)}
      data-direction={way.direction}
      data-playing={look}
      data-testid={testID}
      onClickCapture={({ target }) => {
        pressed.current = target as Element;
      }}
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
      {look === 'cover' && (
        <div className="ds-screen-transition__book" aria-hidden="true">
          <div {...asDrawn}>
            <span className="ds-screen-transition__back" />
            <span className="ds-screen-transition__pages" style={passportParts.pages} />
          </div>
          <span className="ds-screen-transition__leaf" style={passportParts.leaf} />
        </div>
      )}
      {look === 'night' && (
        <div className="ds-screen-transition__night" aria-hidden="true">
          <EmblemGlyph flat />
        </div>
      )}
      <div key={now.key} ref={screen} className="ds-screen-transition__screen" onAnimationEnd={isWalk || look === 'cover' ? undefined : finish}>
        <CharacterHoldContext value={isWalk}>{now.children}</CharacterHoldContext>
      </div>
      {look === 'cover' && (
        <div className="ds-screen-transition__book" aria-hidden="true">
          <div {...asDrawn}>
            <div className="ds-screen-transition__front" style={passportParts.front} onAnimationEnd={finish}>
              <span className="ds-screen-transition__spine" style={passportParts.spine} />
              <span className="ds-screen-transition__crest" style={passportParts.crest}>
                {emblemShape.own && <EmblemGlyph flat />}
              </span>
            </div>
          </div>
        </div>
      )}
      {look === 'page' && audience === 'child' && (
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
