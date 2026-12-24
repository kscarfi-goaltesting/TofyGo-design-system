import { useId, type CSSProperties, type ReactNode } from 'react';
import { PassportPageTexts, stampSpot, useCityName, useMessages, type PassportPageProps as CorePassportPageProps } from '@tofygo/core';
import { Heading } from '../Heading/Heading.tsx';
import { Stamp } from '../Stamp/Stamp.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Text } from '../Text/Text.tsx';
import { cx } from '../internal/cx.ts';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface PassportPageProps extends CorePassportPageProps, WebProps<HTMLElement> {}

export function PassportPage({ title, stamps, newStamp, onPressStamp, size = 'md', testID, className, id, ref }: PassportPageProps) {
  const messages = useMessages(PassportPageTexts);
  const nameOf = useCityName();
  const heading = useId();
  const count = stamps.filter(({ stamped }) => stamped).length;
  return (
    <section ref={ref} id={id} className={cx('tg-passport-page', className)} data-size={size} data-testid={testID} aria-labelledby={heading}>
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
            const label = stamped ? note : nameOf(city);
            const face = (
              <>
                <Stamp city={city} state={stamped ? 'stamped' : 'empty'} size={size} animated={stamped && city === newStamp} />
                {/* Boş yerin adını damganın okunuşu zaten söyler. */}
                {label && (
                  <span className="tg-passport-page__label" data-note={stamped || undefined} aria-hidden={stamped ? undefined : true}>
                    {label}
                  </span>
                )}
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
