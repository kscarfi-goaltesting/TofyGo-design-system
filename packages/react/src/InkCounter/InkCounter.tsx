import { useEffect, useEffectEvent, useState } from 'react';
import { formatNumber, InkCounterTexts, useInkCounter, useLocale, useMessages, useMoment, type InkCounterProps as CoreInkCounterProps } from '@ds/core';
import { InkIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface InkCounterProps extends CoreInkCounterProps, WebProps<HTMLSpanElement> {}

export function InkCounter({ value: given, size = 'md', testID, className, id, ref }: InkCounterProps) {
  const messages = useMessages(InkCounterTexts);
  const { locale } = useLocale();
  const moment = useMoment();
  const { value, news } = useInkCounter({ value: given });
  const [{ now, last }, setShown] = useState<{ now: number; last?: number }>({ now: value });
  if (now !== value) setShown({ now: value, last: now });
  const grew = last !== undefined;
  const land = useEffectEvent(() => {
    moment('ink');
  });
  useEffect(() => {
    if (grew) land();
  }, [grew, value]);
  return (
    <span ref={ref} id={id} className={cx('ds-ink-counter', className)} data-size={size} data-testid={testID}>
      {/* Her yeni sayı yeni bir damladır: `key` hareketi baştan oynatır. Eskisi onun altından söner, sayaç hiç boş kalmaz. */}
      {(grew ? [value, last] : [value]).map((shown) => (
        <span key={shown} className="ds-ink-counter__shown" data-new={(grew && shown === value) || undefined} data-last={shown === last || undefined} aria-hidden="true">
          <span className="ds-ink-counter__drop">
            <Icon icon={InkIcon} size={size} />
          </span>
          <span className="ds-ink-counter__value">{formatNumber(shown, locale)}</span>
        </span>
      ))}
      <span className="ds-hidden">{messages.value(value)}</span>
      {/* Art arda gelen damlalar tek cümlede toplanır. */}
      <span className="ds-hidden" role="status">
        {news && messages.gained(news.gained, news.total)}
      </span>
    </span>
  );
}
