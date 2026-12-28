import { useId } from 'react';
import { AlertTexts, isInstant, timelineDays, TimelineTexts, TimestampTexts, timeWords, useLocale, useMessages, type MessageTone, type TimelineEntry, type TimelineProps as CoreTimelineProps } from '@ds/core';
import { CheckCircleIcon, InfoIcon, NotYetIcon, WarningIcon, type IconData } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Text } from '../Text/Text.tsx';
import { Timestamp } from '../Timestamp/Timestamp.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { cx } from '../internal/cx.ts';
import { moving } from '../internal/moving.ts';
import { useReaderNow } from '../internal/reader-now.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface TimelineProps extends CoreTimelineProps, WebProps<HTMLOListElement> {}

/** Renk tek başına anlam taşımaz: ikonu verilmeyen tonun kendi ikonu vardır. */
const icons: Record<MessageTone, IconData> = { info: InfoIcon, correct: CheckCircleIcon, 'not-yet': NotYetIcon, danger: WarningIcon };

/** Yeni olay yerine oturur, öbürleri kayarak yer açar. */
const makeRoom = moving('.ds-timeline__row, .ds-timeline__day');

export function Timeline({ label, entries, empty, size = 'md', testID, className, id, ref }: TimelineProps) {
  const texts = useMessages(TimelineTexts);
  const near = useMessages(TimestampTexts);
  const tones = useMessages(AlertTexts);
  const { locale } = useLocale();
  const now = useReaderNow();
  const base = useId();
  // Sunucudan gelen sayfada olaylar okuyanın gününe geçerken oynamaz.
  const root = useMergedRef(ref, now === null ? undefined : makeRoom);
  useAdultOnly('danger', entries.some(({ tone }) => tone === 'danger'));

  const days = timelineDays(entries, now, locale, near);
  const order = days.flatMap(({ events }) => events);

  const row = ({ id: key, title, description, at, tone, icon = tone && icons[tone] }: TimelineEntry) => (
    <li key={key} className="ds-timeline__row" data-icon={icon && ''} data-first={key === order[0]!.id || undefined} data-last={key === order.at(-1)!.id || undefined}>
      <span className="ds-timeline__rail" aria-hidden="true">
        {icon ? (
          <span className="ds-notice__icon" data-tone={tone} data-lit={tone === 'correct' || tone === 'not-yet' || undefined}>
            <Icon icon={icon} tone="inherit" />
          </span>
        ) : (
          <span className="ds-timeline__dot" />
        )}
      </span>
      <div className="ds-timeline__body">
        <div className="ds-timeline__head">
          <span className="ds-timeline__title">
            {tone && <span className="ds-hidden">{tones[tone]}: </span>}
            {title}
          </span>
          {isInstant(at) ? (
            <Timestamp value={at} format="time" size="helper" tone="soft" className="ds-timeline__time" />
          ) : (
            timeWords(at) && (
              <Text as="span" size="helper" tone="soft" className="ds-timeline__time">
                {timeWords(at)}
              </Text>
            )
          )}
        </div>
        {description && (
          <Text size="helper" tone="soft">
            {description}
          </Text>
        )}
      </div>
    </li>
  );

  const none = order.length === 0;
  return (
    <ol
      ref={root}
      id={id}
      // Olay yokken liste değildir: ekran okuyucu "0 satır" demez, cümleyi okur.
      role={none ? 'group' : 'list'}
      aria-label={label}
      className={cx('ds-timeline', className)}
      data-size={size}
      data-plain={!entries.some(({ icon, tone }) => icon ?? tone) || undefined}
      data-testid={testID}
    >
      {none && (
        <li role="none" className="ds-timeline__row" data-empty data-first data-last>
          <span className="ds-timeline__rail" aria-hidden="true">
            <span className="ds-timeline__dot" />
          </span>
          <Text tone="soft" className="ds-timeline__body">
            {empty ?? texts.empty}
          </Text>
        </li>
      )}
      {days.map(({ key, name, events }) =>
        name === undefined ? (
          events.map(row)
        ) : (
          <li key={key}>
            <p id={`${base}${key}`} className="ds-timeline__day" data-first={events[0] === order[0] || undefined}>
              {name}
            </p>
            <ol role="list" aria-labelledby={`${base}${key}`} className="ds-timeline__events">
              {events.map(row)}
            </ol>
          </li>
        ),
      )}
    </ol>
  );
}
