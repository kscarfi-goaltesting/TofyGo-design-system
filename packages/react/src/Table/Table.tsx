import { useId, useRef } from 'react';
import { TableTexts, useMessages, useTable, type TableProps as CoreTableProps } from '@ds/core';
import { ArrowDownIcon, ArrowUpIcon, SortIcon } from '@ds/icons';
import { Checkbox } from '../Checkbox/Checkbox.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Select } from '../Select/Select.tsx';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { dissolving, moving } from '../internal/moving.ts';
import { useNarrowBox } from '../internal/narrow.ts';
import { usePress } from '../internal/press.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface TableProps<Row> extends CoreTableProps<Row>, WebProps<HTMLDivElement> {}

/** Sıralanınca satırlar yeni yerlerine kayar, gelen satır yerinde belirir. */
const rows = moving('.ds-table__row, .ds-table__card:not([data-waiting])');

/** Beklerken çizilen satır sayısı. */
const WAITING = [0, 1, 2, 3];

export function Table<Row>({ caption, hideCaption, empty, size = 'md', testID, className, id, ref, ...data }: TableProps<Row>) {
  const messages = useMessages(TableTexts);
  const root = useRef<HTMLDivElement>(null);
  const captionId = useId();
  const narrow = useNarrowBox(root, '--ds-table-narrow');
  const table = useTable(data);
  const form = { ...data, table, captionId };
  return (
    <div ref={useMergedRef(root, ref, rows)} id={id} className={cx('ds-table', 'ds-wide', className)} data-size={size} data-narrow={narrow || undefined} data-testid={testID}>
      <div className="ds-table__top" data-quiet={(hideCaption && !table.selects) || undefined}>
        <span id={captionId} className={hideCaption ? 'ds-hidden' : 'ds-table__caption'}>
          {caption}
        </span>
        {table.selects && (
          <span className="ds-table__count" role="status">
            {table.count > 0 && messages.selected(table.count)}
          </span>
        )}
      </div>
      {table.isEmpty ? <div className="ds-table__empty">{empty ?? messages.empty}</div> : narrow ? <Cards {...form} /> : <Rows {...form} />}
      <Announce text={table.news} />
    </div>
  );
}

interface FormProps<Row> extends Omit<CoreTableProps<Row>, 'caption'> {
  table: ReturnType<typeof useTable<Row>>;
  captionId: string;
}

/** Geniş kap: gerçek tablo. */
function Rows<Row>({ columns, rows, rowId, rowLabel, loading, table, captionId }: FormProps<Row>) {
  const messages = useMessages(TableTexts);
  return (
    <table className="ds-table__sheet" aria-labelledby={captionId} aria-busy={loading || undefined}>
      {/* Sütunun eni içerikten değil payından gelir: satırlar yüklenince başlıklar yerinden oynamaz. */}
      <colgroup>
        {table.selects && <col />}
        {columns.map((column) => (
          <col key={column.id} style={{ inlineSize: `${(100 * table.shareOf(column)) / table.whole}%` }} />
        ))}
      </colgroup>
      <thead>
        <tr className="ds-table__head">
          {table.selects && (
            <th scope="col" className="ds-table__select">
              <Checkbox size="sm" hideLabel label={messages.selectAll} checked={table.all} indeterminate={table.some} disabled={rows.length === 0} onChange={() => table.toggleAll(!table.all)} />
            </th>
          )}
          {columns.map((column) => {
            const direction = table.directionOf(column);
            return (
              <th key={column.id} scope="col" className="ds-table__header" data-align={column.align} aria-sort={table.isSortable(column) ? (direction ?? 'none') : undefined}>
                {table.isSortable(column) ? <SortButton label={column.header} direction={direction} onPress={() => table.sortBy(column)} /> : column.header}
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {table.isWaiting
          ? WAITING.map((line) => (
              <tr key={line} className="ds-table__row">
                {table.selects && <td className="ds-table__select" />}
                {columns.map((column, index) => (
                  <td key={column.id} className="ds-table__cell">
                    <Skeleton count={1} label={line + index === 0 ? messages.loading : undefined} />
                  </td>
                ))}
              </tr>
            ))
          : rows.map((row) => {
              const key = rowId(row);
              const selected = table.isSelected(key);
              return (
                <tr key={key} className="ds-table__row" data-selected={selected || undefined}>
                  {table.selects && (
                    <td className="ds-table__select">
                      <Checkbox size="sm" hideLabel label={messages.select(rowLabel(row))} checked={selected} onChange={(on) => table.toggle(key, on)} />
                    </td>
                  )}
                  {columns.map((column) =>
                    column === table.primary ? (
                      <th key={column.id} scope="row" className="ds-table__cell ds-table__cell--name" data-align={column.align}>
                        {column.cell(row)}
                      </th>
                    ) : (
                      <td key={column.id} className="ds-table__cell" data-align={column.align}>
                        {column.cell(row)}
                      </td>
                    ),
                  )}
                </tr>
              );
            })}
      </tbody>
    </table>
  );
}

function SortButton({ label, direction, onPress }: { label: string; direction: ReturnType<ReturnType<typeof useTable>['directionOf']>; onPress: () => void }) {
  const messages = useMessages(TableTexts);
  const { props } = usePress({ onPress });
  return (
    <button {...props} type="button" className="ds-table__sort ds-press" aria-label={messages.sortBy(label)} data-sorted={direction !== undefined || undefined}>
      {label}
      <Icon icon={direction === undefined ? SortIcon : direction === 'ascending' ? ArrowUpIcon : ArrowDownIcon} tone="inherit" />
    </button>
  );
}

/** Beklenen yazının yeri: yazının kendi satırı kadar yüksek. */
const Blank = ({ label }: { label?: string | undefined }) => (
  <div className="ds-table__blank">
    <Skeleton count={1} label={label} />
  </div>
);

/** Dar kap: her satır bir kart. Sütun adı değerin yanında yazar. Tümünü seçme ve sıralama, tablonun başlığındaki gibi üstte tek satırdır. */
function Cards<Row>({ columns, rows, rowId, rowLabel, loading, table, captionId }: FormProps<Row>) {
  const messages = useMessages(TableTexts);
  const sorts = table.sortOptions.length > 0;
  const { sorted } = table;
  const facts = columns.filter((column) => column !== table.primary);
  const all = <Checkbox hideLabel={sorts} label={messages.selectAll} checked={table.all} indeterminate={table.some} disabled={rows.length === 0} onChange={() => table.toggleAll(!table.all)} />;
  return (
    <>
      {(sorts || table.selects) && (
        <div className="ds-table__tools">
          {table.selects && (sorts ? <span className="ds-table__select">{all}</span> : all)}
          {table.onlySort && <SortButton label={table.onlySort.header} direction={table.directionOf(table.onlySort)} onPress={() => table.sortBy(table.onlySort!)} />}
          {sorts && !table.onlySort && (
            <div className="ds-table__order">
              <div className="ds-table__by">
                <Select hideLabel label={messages.sort} size="md" options={table.sortOptions} value={sorted?.id ?? null} onChange={table.chooseSort} />
              </div>
              {sorted && <IconButton icon={table.directionOf(sorted) === 'descending' ? ArrowDownIcon : ArrowUpIcon} label={table.written} variant="secondary" size="md" onPress={() => table.sortBy(sorted)} />}
            </div>
          )}
        </div>
      )}
      {table.isWaiting ? (
        // Gelecek kartın kutusu ve satırları: kart aynı yere gelir, sayfa zıplamaz.
        <div ref={dissolving} className="ds-table__cards">
          {WAITING.map((line) => (
            <div key={line} className="ds-table__card" data-waiting>
              <div className="ds-table__card-head">
                {table.selects && <span className="ds-table__select" />}
                <div className="ds-table__name">
                  <Blank label={line === 0 ? messages.loading : undefined} />
                </div>
              </div>
              <div className="ds-table__facts">
                {facts.map((column) => (
                  <div key={column.id} className="ds-table__fact">
                    <Blank />
                    <Blank />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <ul className="ds-table__cards" aria-labelledby={captionId} aria-busy={loading || undefined}>
          {rows.map((row) => {
            const key = rowId(row);
            const selected = table.isSelected(key);
            return (
              <li key={key} className="ds-table__card" data-selected={selected || undefined}>
                <div className="ds-table__card-head">
                  {table.selects && (
                    <span className="ds-table__select">
                      <Checkbox hideLabel label={messages.select(rowLabel(row))} checked={selected} onChange={(on) => table.toggle(key, on)} />
                    </span>
                  )}
                  <span className="ds-table__name">{table.primary?.cell(row)}</span>
                </div>
                <dl className="ds-table__facts">
                  {facts.map((column) => (
                    <div key={column.id} className="ds-table__fact">
                      <dt>{column.header}</dt>
                      <dd>{column.cell(row)}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
