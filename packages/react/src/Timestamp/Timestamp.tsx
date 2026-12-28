import { instantOf, timestampText, TimestampTexts, useLocale, useMessages, type TimestampProps as CoreTimestampProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { useReaderNow } from '../internal/reader-now.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface TimestampProps extends CoreTimestampProps, WebProps<HTMLTimeElement> {}

export function Timestamp({ value, format = 'relative', size, lowercase, tone, testID, className, id, ref }: TimestampProps) {
  const { locale } = useLocale();
  const texts = useMessages(TimestampTexts);
  const now = useReaderNow(format === 'relative');
  const at = instantOf(value);
  const readable = !Number.isNaN(at.getTime());
  return (
    <time
      ref={ref}
      id={id}
      className={cx('ds-text ds-timestamp', className)}
      dateTime={readable ? at.toISOString() : undefined}
      title={readable && format !== 'full' ? timestampText(at, now, 'full', locale, texts) : undefined}
      data-size={size}
      data-tone={tone}
      data-testid={testID}
    >
      {readable && timestampText(at, now, format, locale, texts, lowercase)}
    </time>
  );
}
