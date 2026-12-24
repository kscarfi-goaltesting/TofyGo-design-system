import type { CSSProperties } from 'react';
import { loadPrintedStamp, loadStamp } from '@tofygo/art';
import { stampBox, stampOutline, StampTexts, stampTurn, useCityName, useMessages, type StampProps as CoreStampProps } from '@tofygo/core';
import { useEffects } from '../TofyProvider/context.ts';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { useMoment } from '../internal/moment.ts';
import { PawGlyph } from '../internal/paw.tsx';
import { SvgArt } from '../internal/SvgArt.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface StampProps extends CoreStampProps, WebProps<HTMLSpanElement> {}

export function Stamp({ city, state = 'stamped', tilt, size = 'md', animated, decorative, testID, className, id, ref }: StampProps) {
  const messages = useMessages(StampTexts);
  const effects = useEffects();
  const name = useCityName()(city);
  const stamped = state === 'stamped';
  const { playing, end } = useMoment(animated && stamped ? city : null);
  // Büyük boyda baskının titrek kenarı ve eksik mürekkebi görünür.
  const [load, art] = size === 'xl' ? [loadPrintedStamp, `printed-${city}`] : [loadStamp, city];
  return (
    <span
      ref={ref}
      id={id}
      className={cx('tg-stamp', className)}
      data-size={size}
      data-state={state}
      data-playing={playing || undefined}
      data-testid={testID}
      style={{ '--_turn': stampTurn(city, tilt) } as CSSProperties}
      onAnimationEnd={({ animationName }) => {
        if (animationName === 'tg-stamp-press') {
          effects.sound('stamp');
          effects.haptic('stamp');
        }
        if (animationName === 'tg-stamp-ring') end();
      }}
    >
      <span className="tg-stamp__body" {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': stamped ? messages.stamped(name) : messages.empty(name) })}>
        {(!stamped || playing) && (
          <span className="tg-stamp__place">
            <svg viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true" focusable="false">
              <path d={stampOutline} />
            </svg>
            <PawGlyph flat />
          </span>
        )}
        {stamped && <SvgArt className="tg-stamp__print" name={art} load={() => load(city)} />}
        {playing && (
          <svg className="tg-stamp__ring" viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true" focusable="false">
            <path d={stampOutline} />
          </svg>
        )}
      </span>
      {animated && stamped && <Announce text={messages.pressed(name)} />}
    </span>
  );
}
