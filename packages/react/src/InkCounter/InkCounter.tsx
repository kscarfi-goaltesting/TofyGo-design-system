import { useEffect, useEffectEvent, useState } from 'react';
import { formatNumber, InkCounterTexts, useInkCounter, useLocale, useMessages, type InkCounterProps as CoreInkCounterProps } from '@tofygo/core';
import { InkIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useEffects } from '../TofyProvider/context.ts';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface InkCounterProps extends CoreInkCounterProps, WebProps<HTMLSpanElement> {}

export function InkCounter({ value: given, size = 'md', testID, className, id, ref }: InkCounterProps) {
  const messages = useMessages(InkCounterTexts);
  const { locale } = useLocale();
  const effects = useEffects();
  const { value, news } = useInkCounter({ value: given });
  const [first] = useState(value);
  const grew = value > first;
  const land = useEffectEvent(() => {
    effects.sound('ink');
    effects.haptic('stamp');
  });
  useEffect(() => {
    if (grew) land();
  }, [grew, value]);
  return (
    <span ref={ref} id={id} className={cx('tg-ink-counter', className)} data-size={size} data-testid={testID}>
      {/* Her yeni sayı yeni bir damladır: `key` hareketi baştan oynatır. */}
      <span key={value} className="tg-ink-counter__shown" data-new={grew || undefined} aria-hidden="true">
        <span className="tg-ink-counter__drop">
          <Icon icon={InkIcon} size={size} />
        </span>
        <span className="tg-ink-counter__value">{formatNumber(value, locale)}</span>
      </span>
      <span className="tg-hidden">{messages.value(value)}</span>
      {/* Art arda gelen damlalar tek cümlede toplanır. */}
      <span className="tg-hidden" role="status">
        {news && messages.gained(news.gained, news.total)}
      </span>
    </span>
  );
}
