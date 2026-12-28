import { Fragment, useId, useRef } from 'react';
import { TableTexts, useFresh, useMessages, useMoment, useTable, type TableColumn, type TableMark, type TableProps as CoreTableProps } from '@ds/core';
import { ArrowDownIcon, ArrowUpIcon, SortIcon } from '@ds/icons';
import { Badge } from '../Badge/Badge.tsx';
import { Checkbox } from '../Checkbox/Checkbox.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Select } from '../Select/Select.tsx';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { Announce } from '../internal/announce.tsx';
import { ChoiceBox } from '../internal/choice.tsx';
import { cx } from '../internal/cx.ts';
import { dissolving, moving } from '../internal/moving.ts';
import { useNarrowBox } from '../internal/narrow.ts';
import { usePinnedTop } from '../internal/pinned.ts';
import { usePress } from '../internal/press.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface TableProps<Row> extends CoreTableProps<Row>, WebProps<HTMLDivElement> {}

/** Sıralanınca satırlar yeni yerlerine kayar, gelen satır yerinde belirir. */
const rows = moving('.ds-table__row, .ds-table__card:not([data-waiting]), .ds-table__line:not([data-waiting])');

/** Beklerken çizilen satır sayısı. */
const WAITING = [0, 1, 2, 3];

export function Table<Row>({ caption, hideCaption, empty, size = 'md', stickyHeader = false, narrow = 'cards', testID, className, id, ref, ...data }: TableProps<Row>) {
  const messages = useMessages(TableTexts);
  const root = useRef<HTMLDivElement>(null);
  const captionId = useId();
  const isNarrow = useNarrowBox(root, '--ds-table-narrow');
  const table = useTable(data);
  const form = { ...data, table, captionId };
  const Narrow = narrow === 'rows' ? Lines : Cards;
  return (
    <div ref={useMergedRef(root, ref, rows)} id={id} className={cx('ds-table', 'ds-wide', className)} data-size={size} data-narrow={isNarrow || undefined} data-testid={testID}>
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
      {table.isEmpty ? <div className="ds-table__empty">{empty ?? messages.empty}</div> : isNarrow ? <Narrow {...form} /> : <Rows {...form} stickyHeader={stickyHeader} />}
      <Announce text={table.news} />
    </div>
  );
}

interface FormProps<Row> extends Omit<CoreTableProps<Row>, 'caption' | 'narrow'> {
  table: ReturnType<typeof useTable<Row>>;
  captionId: string;
}

/** Durum sonradan geldiyse belirir; ekranla birlikte gelen durur. */
function MarkBadge({ mark }: { mark: TableMark | null | undefined }) {
  const [, fresh] = useFresh(mark?.label);
  return (
    mark && (
      <span className="ds-table__mark" data-fresh={fresh}>
        <Badge size="sm" tone={mark.tone}>
          {mark.label}
        </Badge>
      </span>
    )
  );
}

/** Hücrenin içeriği ve yanındaki durum. */
function Content<Row>({ column, row, table }: { column: TableColumn<Row>; row: Row; table: FormProps<Row>['table'] }) {
  const { value, isBlank } = table.valueOf(column, row);
  const written = isBlank && value ? <span className="ds-table__none">{value}</span> : value;
  if (!column.mark) return written;
  return (
    <span className="ds-table__marked">
      <span>{written}</span>
      <MarkBadge mark={column.mark(row)} />
    </span>
  );
}

const heightOf = (part: HTMLElement) => part.offsetHeight;

/** Geniş kap: gerçek tablo. */
function Rows<Row>({ columns, rows, rowId, rowLabel, loading, table, captionId, stickyHeader = false }: FormProps<Row>) {
  const messages = useMessages(TableTexts);
  const head = useRef<HTMLTableSectionElement>(null);
  usePinnedTop(head, 'head', stickyHeader, heightOf);
  return (
    <table className="ds-table__sheet" data-sticky={stickyHeader || undefined} aria-labelledby={captionId} aria-busy={loading || undefined}>
      {/* Sütunun eni içerikten değil payından gelir: satırlar yüklenince başlıklar yerinden oynamaz. */}
      <colgroup>
        {table.selects && <col />}
        {columns.map((column) => (
          <col key={column.id} style={{ inlineSize: `${(100 * table.shareOf(column)) / table.whole}%` }} />
        ))}
      </colgroup>
      <thead ref={head}>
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
                        <Content column={column} row={row} table={table} />
                      </th>
                    ) : (
                      <td key={column.id} className="ds-table__cell" data-align={column.align}>
                        <Content column={column} row={row} table={table} />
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

/** Sıralanan birden çok sütun varsa sütun listeden, yönü yanındaki butondan seçilir. */
function Order<Row>({ table }: { table: FormProps<Row>['table'] }) {
  const messages = useMessages(TableTexts);
  const { sorted } = table;
  return (
    <div className="ds-table__order">
      <div className="ds-table__by">
        <Select hideLabel label={messages.sort} size="md" options={table.sortOptions} value={sorted?.id ?? null} onChange={table.chooseSort} />
      </div>
      {sorted && <IconButton icon={table.directionOf(sorted) === 'descending' ? ArrowDownIcon : ArrowUpIcon} label={table.written} variant="secondary" size="md" onPress={() => table.sortBy(sorted)} />}
    </div>
  );
}

/**
 * Dar kapta sıkı satır: ad üstte, bilgiler altında tek satırda. Sütun adları listenin başında bir kez yazar, satırda yalnızca okunur.
 * Satırın tamamı seçme kutusunun dokunma alanıdır.
 */
function Lines<Row>({ rows, rowId, rowLabel, loading, table, captionId }: FormProps<Row>) {
  const messages = useMessages(TableTexts);
  const moment = useMoment();
  const { facts, primary, onlySort } = table;
  return (
    <>
      {table.sortOptions.length > 1 && (
        <div className="ds-table__tools">
          <Order table={table} />
        </div>
      )}
      <div className="ds-table__lines">
        <div className="ds-table__lines-head">
          {table.selects && <Checkbox hideLabel label={messages.selectAll} checked={table.all} indeterminate={table.some} disabled={rows.length === 0} onChange={() => table.toggleAll(!table.all)} />}
          <div className="ds-table__line-text">
            {onlySort ? <SortButton label={onlySort.header} direction={table.directionOf(onlySort)} onPress={() => table.sortBy(onlySort)} /> : <span className="ds-table__lines-name">{primary?.header}</span>}
            {/* Her satırda sütunun adı değerden önce okunur; burada ikinci kez okunmaz. */}
            <span className="ds-table__line-facts" aria-hidden="true">
              {facts.map((column, index) => (
                <Fragment key={column.id}>
                  {index > 0 && ' · '}
                  <span data-strong={column.strong || undefined}>{column.header}</span>
                </Fragment>
              ))}
            </span>
          </div>
        </div>
        {table.isWaiting ? (
          <div ref={dissolving}>
            {WAITING.map((line) => (
              <div key={line} className="ds-table__line" data-waiting>
                <div className="ds-table__line-box">
                  {table.selects && <ChoiceBox checked={false} />}
                  <div className="ds-table__line-text">
                    <div className="ds-table__line-top">
                      <Blank label={line === 0 ? messages.loading : undefined} />
                    </div>
                    <div className="ds-table__line-facts">
                      <Blank />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <ul className="ds-table__lines-list" aria-labelledby={captionId} aria-busy={loading || undefined}>
            {rows.map((row) => {
              const key = rowId(row);
              const selected = table.isSelected(key);
              const written = facts.flatMap((column) => {
                const { value, isBlank } = table.valueOf(column, row);
                return isBlank ? [] : [{ column, value }];
              });
              const text = (
                <span className="ds-table__line-text">
                  <span className="ds-table__line-top">
                    <span className="ds-table__line-name">{primary?.cell(row)}</span>
                    {table.columnsWithMark.map((column) => (
                      <MarkBadge key={column.id} mark={column.mark?.(row)} />
                    ))}
                  </span>
                  {written.length > 0 && (
                    <span className="ds-table__line-facts">
                      {written.map(({ column, value }, index) => (
                        <Fragment key={column.id}>
                          {index > 0 && <span aria-hidden="true"> · </span>}
                          <span data-strong={column.strong || undefined}>
                            <span className="ds-hidden">{column.header}: </span>
                            {value}
                          </span>
                        </Fragment>
                      ))}
                    </span>
                  )}
                </span>
              );
              return (
                <li key={key} className="ds-table__line">
                  {table.selects ? (
                    <label className="ds-table__line-box ds-press" data-selected={selected || undefined}>
                      <span className="ds-state" data-under data-visible={selected || undefined} />
                      <input
                        type="checkbox"
                        className="ds-table__line-input"
                        aria-label={messages.select(rowLabel(row))}
                        checked={selected}
                        onChange={({ currentTarget }) => {
                          moment('select');
                          table.toggle(key, currentTarget.checked);
                        }}
                      />
                      <ChoiceBox checked={selected} />
                      {text}
                    </label>
                  ) : (
                    <div className="ds-table__line-box">{text}</div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}

/** Dar kap: her satır bir kart. Sütun adı değerin yanında yazar. Tümünü seçme ve sıralama, tablonun başlığındaki gibi üstte tek satırdır. */
function Cards<Row>({ rows, rowId, rowLabel, loading, table, captionId }: FormProps<Row>) {
  const messages = useMessages(TableTexts);
  const sorts = table.sortOptions.length > 0;
  const { facts } = table;
  const all = <Checkbox hideLabel={sorts} label={messages.selectAll} checked={table.all} indeterminate={table.some} disabled={rows.length === 0} onChange={() => table.toggleAll(!table.all)} />;
  return (
    <>
      {(sorts || table.selects) && (
        <div className="ds-table__tools">
          {table.selects && (sorts ? <span className="ds-table__select">{all}</span> : all)}
          {table.onlySort && <SortButton label={table.onlySort.header} direction={table.directionOf(table.onlySort)} onPress={() => table.sortBy(table.onlySort!)} />}
          {sorts && !table.onlySort && <Order table={table} />}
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
                  <span className="ds-table__name">{table.primary && <Content column={table.primary} row={row} table={table} />}</span>
                </div>
                <dl className="ds-table__facts">
                  {facts.map((column) => (
                    <div key={column.id} className="ds-table__fact">
                      <dt>{column.header}</dt>
                      <dd>
                        <Content column={column} row={row} table={table} />
                      </dd>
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
