import { useRef, useState } from 'react';
import { totalVisitedDays, useLocale, useMessages, VisitedDaysTexts, visitedWeek, weekdayNames, type VisitedDaysProps as CoreVisitedDaysProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { choiceForms, useFit } from '../internal/fit.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface VisitedDaysProps extends CoreVisitedDaysProps, WebProps<HTMLDivElement> {}

export function VisitedDays({ days, today, total, size = 'md', testID, className, id, ref }: VisitedDaysProps) {
  const messages = useMessages(VisitedDaysTexts);
  const { locale } = useLocale();
  // Açılışta duran izler kıpırdamaz, yalnızca gözün önünde basılan iz oynar.
  const [known] = useState(days);
  const week = useRef<HTMLOListElement>(null);
  useFit(week, choiceForms);
  const names = weekdayNames(locale);
  const short = weekdayNames(locale, 'short');
  return (
    <div ref={ref} id={id} className={cx('ds-visited-days', className)} data-size={size} data-testid={testID}>
      <p className="ds-visited-days__total">{messages.total(total ?? totalVisitedDays(days))}</p>
      <ol ref={week} className="ds-visited-days__week" aria-label={messages.week}>
        {visitedWeek(days, today).map(({ day, weekday, visited, isToday }) => {
          const name = names[weekday]!;
          const isNew = visited && !known.includes(day);
          const said = isToday ? (visited ? messages.todayVisited(name) : messages.today(name)) : visited ? messages.visited(name) : name;
          return (
            <li key={day} className="ds-visited-days__day" data-visited={visited || undefined} data-today={isToday || undefined} data-new={isNew || undefined}>
              <span className="ds-hidden">{said}</span>
              <span className="ds-visited-days__spot" aria-hidden="true">
                <span className="ds-visited-days__emblem">
                  {/* Yeni iz boş izin üstüne basılır, basılırken yeri boş kalmaz. */}
                  {isNew && <EmblemGlyph flat />}
                  <EmblemGlyph />
                </span>
              </span>
              <span className="ds-visited-days__name" aria-hidden="true">
                {short[weekday]}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
