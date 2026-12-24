import { useId, useRef } from 'react';
import { TableTexts, useMessages, useTable, type TableProps as CoreTableProps } from '@tofygo/core';
import { ArrowDownIcon, ArrowUpIcon, SortIcon } from '@tofygo/icons';
import { Checkbox } from '../Checkbox/Checkbox.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Select } from '../Select/Select.tsx';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { useNarrowBox } from '../internal/narrow.ts';
import { usePress } from '../internal/press.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface TableProps<Row> extends CoreTableProps<Row>, WebProps<HTMLDivElement> {}

/** Beklerken çizilen satır sayısı. */
const WAITING = [0, 1, 2, 3];

export function Table<Row>({ caption, hideCaption, empty, size = 'md', testID, className, id, ref, ...data }: TableProps<Row>) {
  const messages = useMessages(TableTexts);
  const root = useRef<HTMLDivElement>(null);
  const captionId = useId();
  const narrow = useNarrowBox(root, '--tg-table-narrow');
  const table = useTable(data);
  const form = { ...data, table, captionId };
  return (
    <div ref={useMergedRef(root, ref)} id={id} className={cx('tg-table', className)} data-size={size} data-narrow={narrow || undefined} data-testid={testID}>
      <div className="tg-table__top" data-quiet={(hideCaption && !table.selects) || undefined}>
        <span id={captionId} className={hideCaption ? 'tg-hidden' : 'tg-table__caption'}>
          {caption}
        </span>
        {table.selects && (
          <span className="tg-table__count" role="status">
            {table.count > 0 && messages.selected(table.count)}
          </span>
        )}
      </div>
      {table.isEmpty ? <div className="tg-table__empty">{empty ?? messages.empty}</div> : narrow ? <Cards {...form} /> : <Rows {...form} />}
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
    <table className="tg-table__sheet" aria-labelledby={captionId} aria-busy={loading || undefined}>
      <thead>
        <tr className="tg-table__head">
          {table.selects && (
            <th scope="col" className="tg-table__select">
              <Checkbox size="sm" hideLabel label={messages.selectAll} checked={table.all} indeterminate={table.some} disabled={rows.length === 0} onChange={() => table.toggleAll(!table.all)} />
            </th>
          )}
          {columns.map((column) => {
            const direction = table.directionOf(column);
            return (
              <th key={column.id} scope="col" className="tg-table__header" data-align={column.align} aria-sort={table.isSortable(column) ? (direction ?? 'none') : undefined}>
                {table.isSortable(column) ? <SortButton label={column.header} direction={direction} onPress={() => table.sortBy(column)} /> : column.header}
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {table.isWaiting
          ? WAITING.map((line) => (
              <tr key={line} className="tg-table__row">
                {table.selects && <td className="tg-table__select" />}
                {columns.map((column, index) => (
                  <td key={column.id} className="tg-table__cell">
                    <Skeleton count={1} label={line + index === 0 ? messages.loading : undefined} />
                  </td>
                ))}
              </tr>
            ))
          : rows.map((row) => {
              const key = rowId(row);
              const selected = table.isSelected(key);
              return (
                <tr key={key} className="tg-table__row" data-selected={selected || undefined}>
                  {table.selects && (
                    <td className="tg-table__select">
                      <Checkbox size="sm" hideLabel label={messages.select(rowLabel(row))} checked={selected} onChange={(on) => table.toggle(key, on)} />
                    </td>
                  )}
                  {columns.map((column) =>
                    column === table.primary ? (
                      <th key={column.id} scope="row" className="tg-table__cell tg-table__cell--name" data-align={column.align}>
                        {column.cell(row)}
                      </th>
                    ) : (
                      <td key={column.id} className="tg-table__cell" data-align={column.align}>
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
    <button {...props} type="button" className="tg-table__sort tg-press" aria-label={messages.sortBy(label)} data-sorted={direction !== undefined || undefined}>
      {label}
      <Icon icon={direction === undefined ? SortIcon : direction === 'ascending' ? ArrowUpIcon : ArrowDownIcon} tone="inherit" />
    </button>
  );
}

/** Dar kap: her satır bir kart. Sütun adı değerin yanında yazar. Tümünü seçme ve sıralama, tablonun başlığındaki gibi üstte tek satırdır. */
function Cards<Row>({ columns, rows, rowId, rowLabel, loading, table, captionId }: FormProps<Row>) {
  const messages = useMessages(TableTexts);
  const sorts = table.sortOptions.length > 0;
  const { sorted } = table;
  if (table.isWaiting) return <Skeleton shape="row" count={WAITING.length} label={messages.loading} />;
  const all = <Checkbox hideLabel={sorts} label={messages.selectAll} checked={table.all} indeterminate={table.some} onChange={() => table.toggleAll(!table.all)} />;
  return (
    <>
      {(sorts || table.selects) && (
        <div className="tg-table__tools">
          {table.selects && (sorts ? <span className="tg-table__select">{all}</span> : all)}
          {sorts && (
            <div className="tg-table__order">
              <div className="tg-table__by">
                <Select hideLabel label={messages.sort} size="md" options={table.sortOptions} value={sorted?.id ?? null} onChange={table.chooseSort} />
              </div>
              {sorted && <IconButton icon={table.directionOf(sorted) === 'descending' ? ArrowDownIcon : ArrowUpIcon} label={table.written} variant="secondary" size="md" onPress={() => table.sortBy(sorted)} />}
            </div>
          )}
        </div>
      )}
      <ul className="tg-table__cards" aria-labelledby={captionId} aria-busy={loading || undefined}>
        {rows.map((row) => {
          const key = rowId(row);
          const selected = table.isSelected(key);
          return (
            <li key={key} className="tg-table__card" data-selected={selected || undefined}>
              <div className="tg-table__card-head">
                {table.selects && (
                  <span className="tg-table__select">
                    <Checkbox hideLabel label={messages.select(rowLabel(row))} checked={selected} onChange={(on) => table.toggle(key, on)} />
                  </span>
                )}
                <span className="tg-table__name">{table.primary?.cell(row)}</span>
              </div>
              <dl className="tg-table__facts">
                {columns
                  .filter((column) => column !== table.primary)
                  .map((column) => (
                    <div key={column.id} className="tg-table__fact">
                      <dt>{column.header}</dt>
                      <dd>{column.cell(row)}</dd>
                    </div>
                  ))}
              </dl>
            </li>
          );
        })}
      </ul>
    </>
  );
}
