import { useRef, useState } from 'react';
import { totalVisitedDays, useLocale, useMessages, VisitedDaysTexts, visitedWeek, weekdayNames, type VisitedDaysProps as CoreVisitedDaysProps } from '@ds/core';
import { CheckIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from '../internal/cx.ts';
import { choiceForms, useFit } from '../internal/fit.ts';
import { StampShape } from '../internal/stamp-shape.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface VisitedDaysProps extends CoreVisitedDaysProps, WebProps<HTMLDivElement> {}

export function VisitedDays({ days, today, total, size = 'md', testID, className, id, ref }: VisitedDaysProps) {
  const messages = useMessages(VisitedDaysTexts);
  const { locale } = useLocale();
  // Açılışta duran damgalar kıpırdamaz, yalnızca gözün önünde basılan oynar.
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
                {/* Yeni damga boş yerin üstüne basılır, basılırken yeri boş kalmaz. */}
                {(!visited || isNew) && <StampShape waiting={isToday} />}
                {visited && (
                  <span className="ds-visited-days__stamp">
                    <StampShape />
                    <Icon icon={CheckIcon} size={size === 'lg' ? 'md' : 'sm'} tone="inherit" />
                  </span>
                )}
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
