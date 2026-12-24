import { useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { loadCityView, pawShape, pawWindow, svgToUrl, type CityName, type ImageUrl } from '@tofygo/art';
import { enterScale, timing, useCityName, windowHeight, windowToes, windowWidth, type CityWindowProps as CoreCityWindowProps, type WindowToe } from '@tofygo/core';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { cx } from '../internal/cx.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { PawGlyph } from '../internal/paw.tsx';
import { usePress } from '../internal/press.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface CityWindowProps extends CoreCityWindowProps, WebProps<HTMLButtonElement> {}

/** Pencere yeterince geniş mi? Dar yerde şehirler seçilmez, düz pati kalır. Ölçülene kadar hiçbiri çizilmez. */
function useIsWide(target: RefObject<HTMLElement | null>): boolean | null {
  const [isWide, setIsWide] = useState<boolean | null>(null);
  useEffect(() => {
    if (!target.current) return;
    const observer = new ResizeObserver(([entry]) => entry && setIsWide(Math.round(entry.contentRect.width) >= pawWindow.minWidth));
    observer.observe(target.current);
    return () => observer.disconnect();
  }, [target]);
  return isWide;
}

export function CityWindow({ city, label, onEnter, size = 'lg', testID, className, id, ref }: CityWindowProps) {
  const reduced = useReducedMotion();
  const name = useCityName()(city);
  const box = useRef<HTMLButtonElement>(null);
  const isWide = useIsWide(box);
  const [phase, setPhase] = useState<'idle' | 'entering' | 'inside'>('idle');
  const [seen, setSeen] = useState<CityName | null>(null);
  const entering = phase === 'entering';

  const enter = () => {
    setSeen(city);
    setPhase('inside');
    onEnter();
  };
  const { props } = usePress<HTMLButtonElement>({
    sound: 'button',
    ref: useMergedRef(box, ref),
    id,
    // Yürüyen hareketi bitiren dokunuş ikinci kez içeri sokmaz. Aynı şehirde hareket bir daha oynamaz.
    onPress: () => {
      if (phase !== 'idle') return;
      if (reduced || seen === city) enter();
      else setPhase('entering');
    },
  });
  useInterrupt(entering && isWide === true, enter);
  // Uygulama başka ekrana geçmediyse pencere eski hâline döner.
  useEffect(() => {
    if (phase !== 'inside') return;
    const timer = setTimeout(() => setPhase('idle'), timing.cityWait);
    return () => clearTimeout(timer);
  }, [phase]);

  const toes = windowToes(city);
  const own = toes.find(({ isOwn }) => isOwn)!;
  const goal = {
    '--_x': own.toe.cx / windowWidth,
    '--_y': own.toe.cy / windowHeight,
    '--_scale': enterScale(own),
  } as CSSProperties;
  return (
    <button {...props} type="button" className={cx('tg-press tg-city-window', className)} aria-label={label} data-size={size} data-phase={phase} data-testid={testID}>
      <span
        className="tg-city-window__view"
        style={goal}
        onAnimationEnd={({ animationName }) => {
          if (animationName === 'tg-city-window-enter') enter();
        }}
        aria-hidden="true"
      >
        {isWide === false && <PawGlyph flat />}
        {isWide && (
          <svg className="tg-city-window__paw" viewBox={pawShape.viewBox} focusable="false">
            <path d={pawShape.pad} />
            {toes.map((toe) => (
              <ToeView key={toe.toe.cx} {...toe} />
            ))}
          </svg>
        )}
        {isWide !== null && <span className="tg-city-window__name">{name}</span>}
      </span>
      {entering && isWide === false && (
        <span className="tg-city-window__tofy" aria-hidden="true">
          <TofyStage motion="pass-by" size="lg" alt="" onEnd={enter} />
        </span>
      )}
    </button>
  );
}

function ToeView({ city, toe, rx, ry, frame, view, isOwn }: WindowToe) {
  const clip = useId();
  const [art, setArt] = useState<{ city: CityName; url: ImageUrl } | null>(null);
  useEffect(() => {
    let live = true;
    void loadCityView(city).then((svg) => {
      if (live) setArt({ city, url: svgToUrl(svg) });
    });
    return () => {
      live = false;
    };
  }, [city]);
  const turn = `rotate(${toe.rotate} ${toe.cx} ${toe.cy})`;
  return (
    <g className="tg-city-window__toe" data-own={isOwn || undefined}>
      <ellipse className="tg-city-window__frame" cx={toe.cx} cy={toe.cy} rx={rx + frame} ry={ry + frame} transform={turn} />
      <ellipse className="tg-city-window__wait" cx={toe.cx} cy={toe.cy} rx={rx} ry={ry} transform={turn} />
      <clipPath id={clip}>
        <ellipse cx={toe.cx} cy={toe.cy} rx={rx} ry={ry} transform={turn} />
      </clipPath>
      {art?.city === city && <image className="tg-city-window__city" href={art.url} {...view} preserveAspectRatio="none" clipPath={`url(#${clip})`} />}
    </g>
  );
}
