import { useId, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { clampNumber, formatNumber, ratioOf, reportPrints, ReportBarsTexts, useFresh, useLocale, useMessages, type ReportBarsProps as CoreReportBarsProps } from '@ds/core';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { Text } from '../Text/Text.tsx';
import { cx } from '../internal/cx.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { holdPlace } from '../internal/pinned.ts';
import { usePress } from '../internal/press.ts';
import { SectionArrow } from '../internal/section.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface ReportBarsProps extends CoreReportBarsProps, WebProps<HTMLElement> {}

export function ReportBars({ caption, items: given, max, marks = 'bar', selected, onSelectedChange, detail, loading, emptyText, size = 'md', testID, className, id, ref }: ReportBarsProps) {
  const messages = useMessages(ReportBarsTexts);
  const { locale } = useLocale();
  const captionId = useId();
  const items = given.map((item) => ({ ...item, value: clampNumber(item.value) }));
  const root = { ref: ref as never, id, className: cx('ds-report-bars', 'ds-wide', className), 'data-size': size, 'data-testid': testID };
  if (loading || items.length === 0)
    return (
      <div {...root}>
        <p className="ds-report-bars__caption">{caption}</p>
        {loading ? <Skeleton label={messages.loading} count={items.length || 4} /> : <Text>{emptyText ?? messages.empty}</Text>}
      </div>
    );
  const longest = Math.max(...items.map((item) => item.value));
  const scale = max ?? longest;
  const prints =
    marks === 'bar'
      ? null
      : reportPrints(
          items.map((item) => item.value),
          max,
        );
  const layout = { 'data-counted': prints !== null || undefined };
  const rows = items.map((item, index) => {
    // Seçim varken koyu olan seçilendir, yoksa en uzunu.
    const first = selected ? item.id === selected : item.value === longest;
    return {
      ...item,
      text: item.valueLabel ?? formatNumber(item.value, locale),
      mark: prints ? <Counted count={prints} value={item.value} index={index} marks={marks} /> : <Bar ratio={ratioOf(item.value, scale)} value={item.value} index={index} first={first} />,
    };
  });
  if (selected !== undefined)
    return (
      <div {...root} {...layout} data-opens={detail !== undefined || undefined}>
        <p id={captionId} className="ds-report-bars__caption">
          {caption}
        </p>
        <PressRows rows={rows} labelledBy={captionId} selected={selected} onSelectedChange={onSelectedChange} detail={detail} />
      </div>
    );
  return (
    // Tablo ızgarayla dizilir; Safari o zaman tablo olduğunu unutur, roller bu yüzden açıkça yazılır.
    <table {...root} {...layout} role="table">
      <caption className="ds-report-bars__caption">{caption}</caption>
      <tbody role="rowgroup" className="ds-report-bars__rows">
        {rows.map(({ id: key, label, text, mark }) => (
          <tr key={key} role="row" className="ds-report-bars__row">
            <th scope="row" role="rowheader" className="ds-report-bars__label">
              {label}
            </th>
            <td role="cell" className="ds-report-bars__cell">
              {mark}
              <span className="ds-report-bars__value">{text}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const Bar = ({ ratio, value, index, first }: { ratio: number; value: number; index: number; first: boolean }) => (
  <span className="ds-report-bars__track" aria-hidden="true">
    {value > 0 && <span className="ds-report-bars__bar" data-first={first || undefined} style={{ '--_ratio': ratio, '--_index': index } as CSSProperties} />}
  </span>
);

/** Sayının kendisi kadar iz: küçük kareler ya da amblemler. Boş kalanların yalnızca yeri vardır. */
const Counted = ({ count, value, index, marks }: { count: number; value: number; index: number; marks: ReportBarsProps['marks'] }) => (
  <span className="ds-report-bars__prints" data-marks={marks} aria-hidden="true">
    {Array.from({ length: count }, (_, print) => (
      <span key={print} className="ds-report-bars__print" data-full={print < value || undefined} style={{ '--_index': index + print } as CSSProperties}>
        {marks === 'emblem' && <EmblemGlyph />}
      </span>
    ))}
  </span>
);

interface PressRow {
  id: string;
  label: string;
  text: string;
  mark: ReactNode;
}

/** Basılan satırlar: her biri adını ve sayısını birlikte söyleyen bir butondur. */
function PressRows({ rows, labelledBy, selected, onSelectedChange, detail }: { rows: PressRow[]; labelledBy: string } & Pick<ReportBarsProps, 'selected' | 'onSelectedChange' | 'detail'>) {
  const id = useId();
  const [, moved] = useFresh(selected);
  const hold = useRef<(() => void) | null>(null);
  // Yukarıdaki satır kapanınca basılan satır yerinde kalır.
  useLayoutEffect(() => {
    hold.current?.();
    hold.current = null;
  }, [selected]);
  return (
    <ul className="ds-report-bars__rows" aria-labelledby={labelledBy}>
      {rows.map((row) => {
        const isSelected = row.id === selected;
        const isOpen = isSelected && detail !== undefined;
        const press = (button: Element) => {
          if (isSelected && !detail) return;
          hold.current = holdPlace(button);
          onSelectedChange?.(isSelected ? null : row.id);
        };
        return (
          <li key={row.id} className="ds-report-bars__item" data-selected={isSelected || undefined}>
            <span className="ds-state" data-visible={isSelected || undefined} />
            <RowButton label={`${row.label}, ${row.text}`} onPress={press} {...(detail ? { 'aria-expanded': isOpen, 'aria-controls': isOpen ? id : undefined } : { 'aria-pressed': isSelected })}>
              {/* Aradaki boşluk çizilmez: ad ile sayı, sayfanın yazısında bitişik kelime sayılmasın. */}
              <span className="ds-report-bars__label">{row.label}</span>{' '}
              <span className="ds-report-bars__cell">
                {row.mark}
                <span className="ds-report-bars__value">{row.text}</span>
              </span>
              {detail && <SectionArrow />}
            </RowButton>
            {isOpen && (
              <div id={id} role="group" aria-label={row.label} className="ds-report-bars__detail ds-section__panel" data-entering={moved}>
                {detail(row.id)}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function RowButton({ label, onPress, children, ...state }: { label: string; onPress: (button: Element) => void; children: ReactNode; 'aria-expanded'?: boolean; 'aria-controls'?: string | undefined; 'aria-pressed'?: boolean }) {
  const button = useRef<HTMLButtonElement>(null);
  const { props } = usePress({ onPress: () => onPress(button.current!), moment: 'select', ref: button });
  return (
    <button {...props} {...state} type="button" className="ds-report-bars__press ds-press" aria-label={label}>
      {children}
    </button>
  );
}
