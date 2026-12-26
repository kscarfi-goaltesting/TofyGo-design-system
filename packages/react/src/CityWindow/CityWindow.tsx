import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import type { CityName } from '@ds/art';
import { emblemWindow, hasCharacter } from '@ds/brand';
import { enterScale, timing, useCityName, windowHeight, windowLabel, windowSegments, windowWidth, type CityWindowProps as CoreCityWindowProps } from '@ds/core';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { cx } from '../internal/cx.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { EmblemWindow } from '../internal/emblem-window.tsx';
import { usePress } from '../internal/press.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface CityWindowProps extends CoreCityWindowProps, WebProps<HTMLButtonElement> {}

/**
 * Pencere yeterince geniş mi? Dar yerde şehirler seçilmez, düz amblem kalır. Ad amblemin gövdesine sığıyor mu? Büyük yazıda sığmaz.
 * Ad gövdede hep durur ve orada ölçülür: yazı küçülünce yerine döner. Ölçülene kadar hiçbiri çizilmez.
 */
function useFit(scene: RefObject<HTMLElement | null>, name: RefObject<HTMLElement | null>): { isWide: boolean | null; isInside: boolean } {
  const [fit, setFit] = useState<{ isWide: boolean | null; isInside: boolean }>({ isWide: null, isInside: windowLabel !== null });
  useEffect(() => {
    const [box, text] = [scene.current, name.current];
    if (!box || !text) return;
    const observer = new ResizeObserver(() => {
      // Kapalı sekmede genişlik 0'dır: son karar durur, sekme açılınca şehirler yeniden yüklenmez.
      if (!box.offsetWidth) return;
      const isWide = box.offsetWidth >= emblemWindow.minWidth;
      const isInside = windowLabel !== null && text.scrollWidth <= text.clientWidth && text.offsetHeight <= box.offsetHeight * windowLabel.height;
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

  // Hareketin bitişi ile dokunuş aynı ana düşebilir: içeri bir kez girilir.
  const entered = useRef(false);
  const enter = () => {
    if (entered.current) return;
    entered.current = true;
    setSeen(city);
    setPhase('inside');
    onEnter();
  };
  const { props } = usePress<HTMLButtonElement>({
    moment: 'press',
    ref,
    id,
    // Yürüyen hareketi bitiren dokunuş ikinci kez içeri sokmaz. Aynı şehirde hareket bir daha oynamaz.
    onPress: () => {
      if (phase !== 'idle') return;
      // Dar pencerede şehre karakter yürür; maskotu olmayan markada kapı doğrudan açılır.
      if (reduced || seen === city || (!hasCharacter && isWide === false)) enter();
      else setPhase('entering');
    },
  });
  useInterrupt(entering && isWide === true, enter);
  // Uygulama başka ekrana geçmediyse pencere eski hâline döner.
  useEffect(() => {
    if (phase !== 'inside') return;
    const timer = setTimeout(() => {
      entered.current = false;
      setPhase('idle');
    }, timing.cityWait);
    return () => clearTimeout(timer);
  }, [phase]);

  const own = windowSegments(city).find(({ isOwn }) => isOwn)!;
  const goal = {
    '--_x': own.segment.cx / windowWidth,
    '--_y': own.segment.cy / windowHeight,
    '--_scale': enterScale(own),
    ...(windowLabel && { '--_label-x': windowLabel.x, '--_label-y': windowLabel.y, '--_label-width': windowLabel.width }),
  } as CSSProperties;
  return (
    <button {...props} type="button" className={cx('ds-press ds-city-window', className)} aria-label={label} data-size={size} data-phase={phase} data-testid={testID}>
      <span ref={scene} className="ds-city-window__scene" aria-hidden="true">
        <span
          className="ds-city-window__view"
          // Resimli pencere her temada gündüz gibi parlaktır. Dar yerdeki düz amblem temanın renklerini alır: koyu zeminde kaybolmaz.
          data-lit={isWide || undefined}
          style={goal}
          onAnimationEnd={({ animationName }) => {
            if (animationName === 'ds-city-window-enter') enter();
          }}
        >
          {isWide === false && <EmblemGlyph flat className="ds-city-window__day" />}
          {isWide && <EmblemWindow city={city} />}
          <span ref={nameplate} className="ds-city-window__name" data-visible={(isWide !== null && isInside) || undefined}>
            {name}
          </span>
        </span>
        {entering && isWide === false && (
          <span className="ds-city-window__character">
            <CharacterStage motion="pass-by" size="lg" alt="" onEnd={enter} />
          </span>
        )}
      </span>
      {!isInside && (
        <span className="ds-city-window__below" aria-hidden="true">
          {name}
        </span>
      )}
    </button>
  );
}
