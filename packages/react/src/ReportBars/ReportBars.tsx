import type { CSSProperties } from 'react';
import { formatNumber, ReportBarsTexts, useLocale, useMessages, type ReportBarsProps as CoreReportBarsProps } from '@tofygo/core';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { Text } from '../Text/Text.tsx';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ReportBarsProps extends CoreReportBarsProps, WebProps<HTMLElement> {}

export function ReportBars({ caption, items, max, loading, emptyText, size = 'md', testID, className, id, ref }: ReportBarsProps) {
  const messages = useMessages(ReportBarsTexts);
  const { locale } = useLocale();
  const root = { ref: ref as never, id, className: cx('tg-report-bars', className), 'data-size': size, 'data-testid': testID };
  if (loading || items.length === 0)
    return (
      <div {...root}>
        <p className="tg-report-bars__caption">{caption}</p>
        {loading ? <Skeleton label={messages.loading} count={items.length || 4} /> : <Text>{emptyText ?? messages.empty}</Text>}
      </div>
    );
  const longest = Math.max(...items.map((item) => item.value));
  const scale = max ?? longest;
  return (
    // Tablo ızgarayla dizilir; Safari o zaman tablo olduğunu unutur, roller bu yüzden açıkça yazılır.
    <table {...root} role="table">
      <caption className="tg-report-bars__caption">{caption}</caption>
      <tbody role="rowgroup" className="tg-report-bars__rows">
        {items.map(({ id: key, label, value, valueLabel }, index) => (
          <tr key={key} role="row" className="tg-report-bars__row">
            <th scope="row" role="rowheader" className="tg-report-bars__label">
              {label}
            </th>
            <td role="cell" className="tg-report-bars__cell">
              <span className="tg-report-bars__track" aria-hidden="true">
                <span
                  className="tg-report-bars__bar"
                  data-first={(value > 0 && value === longest) || undefined}
                  style={{ '--_ratio': scale > 0 ? Math.min(Math.max(value / scale, 0), 1) : 0, '--_index': index } as CSSProperties}
                />
              </span>
              <span className="tg-report-bars__value">{valueLabel ?? formatNumber(value, locale)}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
