import { useId, useRef, type CSSProperties, type ReactNode } from 'react';
import { PassportPageTexts, stampBox, stampOutline, stampSpot, stampTurn, useCityName, useMessages, type PassportPageProps as CorePassportPageProps } from '@tofygo/core';
import { Heading } from '../Heading/Heading.tsx';
import { Stamp } from '../Stamp/Stamp.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Text } from '../Text/Text.tsx';
import { cx } from '../internal/cx.ts';
import { useNarrowBox } from '../internal/narrow.ts';
import { usePress } from '../internal/press.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';
import { Whole } from '../internal/whole.tsx';

export interface PassportPageProps extends CorePassportPageProps, WebProps<HTMLElement> {}

export function PassportPage({ title, stamps, newStamp, onPressStamp, size = 'lg', testID, className, id, ref }: PassportPageProps) {
  const messages = useMessages(PassportPageTexts);
  const nameOf = useCityName();
  const heading = useId();
  const page = useRef<HTMLElement>(null);
  // Boyu CSS verir. Burada yalnızca çizim seçilir: en büyük boyda baskının dokusu görünür.
  const art = useNarrowBox(page, '--tg-passport-page-wide') ? size : 'xl';
  const count = stamps.filter(({ stamped }) => stamped).length;
  return (
    <section ref={useMergedRef(page, ref)} id={id} className={cx('tg-passport-page', className)} data-size={size} data-testid={testID} aria-labelledby={heading}>
      <Surface tone="paper" padding="lg" rounded>
        <div className="tg-passport-page__head">
          <Heading level={2} id={heading}>
            {title}
          </Heading>
          <Text tone="soft">{count === 0 ? messages.empty : messages.count(count)}</Text>
        </div>
        <ul className="tg-passport-page__stamps">
          {stamps.map(({ city, stamped, note }, index) => {
            const { drop, shift } = stampSpot(index);
            const isNew = stamped && city === newStamp;
            const face = (
              <>
                <span className="tg-passport-page__stamp" style={{ '--_turn': stampTurn(city) } as CSSProperties}>
                  {isNew && (
                    <svg className="tg-passport-page__ink" viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true" focusable="false">
                      <path d={stampOutline} />
                    </svg>
                  )}
                  <Stamp city={city} state={stamped ? 'stamped' : 'empty'} size={art} animated={isNew} />
                </span>
                <span className="tg-passport-page__label">
                  {/* Şehrin adını damganın okunuşu zaten söyler. */}
                  <span className="tg-passport-page__name" aria-hidden="true">
                    <Whole>{nameOf(city)}</Whole>
                  </span>
                  {stamped && note && (
                    <span className="tg-passport-page__note">
                      <Whole>{note}</Whole>
                    </span>
                  )}
                </span>
              </>
            );
            return (
              <li key={city} className="tg-passport-page__spot" style={{ '--_drop': drop, '--_shift': shift } as CSSProperties}>
                {stamped && onPressStamp ? <Press onPress={() => onPressStamp(city)}>{face}</Press> : <div className="tg-passport-page__print">{face}</div>}
              </li>
            );
          })}
        </ul>
      </Surface>
    </section>
  );
}

function Press({ onPress, children }: { onPress: () => void; children: ReactNode }) {
  const { props } = usePress({ onPress });
  return (
    <button {...props} type="button" className="tg-press tg-passport-page__print">
      {children}
    </button>
  );
}
