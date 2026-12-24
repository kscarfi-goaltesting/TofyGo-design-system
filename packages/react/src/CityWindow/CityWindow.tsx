import { useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { loadCityView, pawShape, pawWindow, svgToUrl, type CityName, type ImageUrl } from '@tofygo/art';
import { enterScale, timing, useCityName, windowHeight, windowToes, windowWidth, type CityWindowProps as CoreCityWindowProps, type WindowToe } from '@tofygo/core';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { cx } from '../internal/cx.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { PawGlyph } from '../internal/paw.tsx';
import { usePress } from '../internal/press.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface CityWindowProps extends CoreCityWindowProps, WebProps<HTMLButtonElement> {}

/** Yastığın yazıya kalan yüksekliği, pati boyunun oranı. */
const padRoom = 0.32;

/**
 * Pencere yeterince geniş mi? Dar yerde şehirler seçilmez, düz pati kalır. Ad yastığa sığıyor mu? Büyük yazıda sığmaz.
 * Ad yastıkta hep durur ve orada ölçülür: yazı küçülünce yerine döner. Ölçülene kadar hiçbiri çizilmez.
 */
function useFit(scene: RefObject<HTMLElement | null>, name: RefObject<HTMLElement | null>): { isWide: boolean | null; isInside: boolean } {
  const [fit, setFit] = useState<{ isWide: boolean | null; isInside: boolean }>({ isWide: null, isInside: true });
  useEffect(() => {
    const [box, text] = [scene.current, name.current];
    if (!box || !text) return;
    const observer = new ResizeObserver(() => {
      const isWide = box.offsetWidth >= pawWindow.minWidth;
      const isInside = text.scrollWidth <= text.clientWidth && text.offsetHeight <= box.offsetHeight * padRoom;
      setFit((last) => (last.isWide === isWide && last.isInside === isInside ? last : { isWide, isInside }));
    });
    observer.observe(box);
    observer.observe(text);
    return () => observer.disconnect();
  }, [scene, name]);
  return fit;
}

export function CityWindow({ city, label, onEnter, size = 'lg', testID, className, id, ref }: CityWindowProps) {
  const reduced = useReducedMotion();
  const name = useCityName()(city);
  const scene = useRef<HTMLSpanElement>(null);
  const nameplate = useRef<HTMLSpanElement>(null);
  const { isWide, isInside } = useFit(scene, nameplate);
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
    ref,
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
      <span ref={scene} className="tg-city-window__scene" aria-hidden="true">
        <span
          className="tg-city-window__view"
          style={goal}
          onAnimationEnd={({ animationName }) => {
            if (animationName === 'tg-city-window-enter') enter();
          }}
        >
          {isWide === false && <PawGlyph flat className="tg-city-window__day" />}
          {isWide && (
            <svg className="tg-city-window__paw" viewBox={pawShape.viewBox} focusable="false">
              <path className="tg-city-window__pad" d={pawShape.pad} />
              {toes.map((toe) => (
                <ToeView key={toe.toe.cx} {...toe} />
              ))}
            </svg>
          )}
          <span ref={nameplate} className="tg-city-window__name" data-visible={(isWide !== null && isInside) || undefined}>
            {name}
          </span>
        </span>
        {entering && isWide === false && (
          <span className="tg-city-window__tofy">
            <TofyStage motion="pass-by" size="lg" alt="" onEnd={enter} />
          </span>
        )}
      </span>
      {!isInside && (
        <span className="tg-city-window__below" aria-hidden="true">
          {name}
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
