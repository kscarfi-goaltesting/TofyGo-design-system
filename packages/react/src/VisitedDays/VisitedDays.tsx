import { useState } from 'react';
import { totalVisitedDays, useLocale, useMessages, VisitedDaysTexts, visitedWeek, weekdayNames, type VisitedDaysProps as CoreVisitedDaysProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import { PawGlyph } from '../internal/paw.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface VisitedDaysProps extends CoreVisitedDaysProps, WebProps<HTMLDivElement> {}

export function VisitedDays({ days, today, total, size = 'md', testID, className, id, ref }: VisitedDaysProps) {
  const messages = useMessages(VisitedDaysTexts);
  const { locale } = useLocale();
  // Açılışta duran izler kıpırdamaz, yalnızca gözün önünde basılan iz oynar.
  const [known] = useState(days);
  const names = weekdayNames(locale);
  const short = weekdayNames(locale, 'short');
  return (
    <div ref={ref} id={id} className={cx('tg-visited-days', className)} data-size={size} data-testid={testID}>
      <p className="tg-visited-days__total">{messages.total(total ?? totalVisitedDays(days))}</p>
      <ol className="tg-visited-days__week" aria-label={messages.week}>
        {visitedWeek(days, today).map(({ day, weekday, visited, isToday }) => {
          const name = names[weekday]!;
          const said = isToday ? (visited ? messages.todayVisited(name) : messages.today(name)) : visited ? messages.visited(name) : name;
          return (
            <li key={day} className="tg-visited-days__day" data-visited={visited || undefined} data-today={isToday || undefined} data-new={(visited && !known.includes(day)) || undefined}>
              <span className="tg-hidden">{said}</span>
              <span className="tg-visited-days__spot" aria-hidden="true">
                <span className="tg-visited-days__paw">
                  <PawGlyph />
                </span>
              </span>
              <span className="tg-visited-days__name" aria-hidden="true">
                {short[weekday]}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
