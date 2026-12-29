import { useState, type CSSProperties } from 'react';
import { loadPrintedStamp, loadStamp } from '@ds/art';
import { isDrawnCity, stampBox, stampFrame, stampOutline, StampTexts, stampTurn, stampWords, useCityName, useMessages, useMoment, type StampProps as CoreStampProps } from '@ds/core';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { usePlaying } from '../internal/playing.ts';
import { SvgArt } from '../internal/SvgArt.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface StampProps extends CoreStampProps, WebProps<HTMLSpanElement> {}

export function Stamp({ city, state = 'stamped', tilt, ink, size = 'md', animated, decorative, testID, className, id, ref }: StampProps) {
  const messages = useMessages(StampTexts);
  const moment = useMoment();
  const name = useCityName()(city);
  const stamped = state === 'stamped';
  const { playing, end } = usePlaying(animated && stamped ? city : null);
  // Boş yer, damganın çizimi inene kadar durur: damganın yeri bir an bile boş kalmaz. Baştan basılı duran damga boş yer göstermez.
  const [waited, setWaited] = useState(false);
  if ((!stamped || playing) && !waited) setWaited(true);
  // Büyük boyda baskının titrek kenarı ve eksik mürekkebi görünür. Mürekkebi verilen iz bu dokudan başlar, dolusu üstüne iner.
  const [load, art] = (ink === undefined ? size === 'xl' : ink < 1) ? [loadPrintedStamp, `printed-${city}`] : [loadStamp, city];
  return (
    <span
      ref={ref}
      id={id}
      className={cx('ds-stamp', className)}
      data-size={size}
      data-state={state}
      data-playing={playing || undefined}
      data-testid={testID}
      style={{ '--_turn': stampTurn(city, tilt) } as CSSProperties}
      onAnimationEnd={({ animationName }) => {
        if (animationName === 'ds-stamp-press') {
          moment('stamp');
        }
        if (animationName === 'ds-stamp-ring') end();
      }}
    >
      <span className="ds-stamp__body" {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': stamped ? messages.stamped(name) : messages.empty(name) })}>
        {waited && (
          <span className="ds-stamp__place">
            <svg viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true" focusable="false">
              <path d={stampOutline} />
            </svg>
          </span>
        )}
        {stamped && (isDrawnCity(city) ? <SvgArt className="ds-stamp__print" name={art} load={() => load(city)} /> : <Plain name={name} />)}
        {stamped && isDrawnCity(city) && ink !== undefined && ink > 0 && ink < 1 && <SvgArt className="ds-stamp__print" name={city} load={() => loadStamp(city)} place={{ opacity: ink }} />}
        {playing && (
          <svg className="ds-stamp__ring" viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true" focusable="false">
            <path d={stampOutline} />
          </svg>
        )}
      </span>
      {animated && stamped && <Announce text={messages.pressed(name)} />}
    </span>
  );
}

/** Markanın çizmediği yer: damganın biçimi durur, içinde adı yazar. */
function Plain({ name }: { name: string }) {
  const { size, lines } = stampWords(name);
  return (
    <svg className="ds-stamp__print" data-plain="" data-ready="" viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true" focusable="false">
      <path d={stampOutline} />
      <path d={stampOutline} transform={stampFrame} />
      {lines.map(({ text, y }) => (
        <text key={y} x={stampBox / 2} y={y} style={{ fontSize: size }}>
          {text}
        </text>
      ))}
    </svg>
  );
}
