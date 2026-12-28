import { TableTexts, useMessages, useTable } from '@ds/core';
import { ArrowDownIcon, ArrowUpIcon } from '@ds/icons';
import { Checkbox, Icon, VisuallyHidden, type TableProps } from '@ds/ui';
import type { ClassChild } from './TeacherPanel.tsx';

/**
 * Table'ın sıkı dar hâli: her çocuk bir kart değil, tek kartta 72 piksellik bir satır.
 * Sütun adları en üstte bir kez yazar ve satırla aynı dizidedir: altta önce son görev, sonra kalın yazıyla kelimeler.
 */
export function ChildRows({ caption, rows, rowId, rowLabel, ...data }: TableProps<ClassChild>) {
  const messages = useMessages(TableTexts);
  const table = useTable({ ...data, rows, rowId });
  const [last, words] = data.columns.filter((column) => column !== table.primary);
  const { sorted } = table;
  return (
    <div className="ds-table" data-size="md">
      <div className="ds-table__top">
        <span className="ds-table__caption" id="on-kalabalik-caption">
          {caption}
        </span>
        <span className="ds-table__count" role="status">
          {table.count > 0 && messages.selected(table.count)}
        </span>
      </div>
      <div className="on-kalabalik__sheet">
        <div className="on-kalabalik__row on-kalabalik__row--head">
          <span className="ds-table__select">
            <Checkbox hideLabel label={messages.selectAll} checked={table.all} indeterminate={table.some} onChange={() => table.toggleAll(!table.all)} />
          </span>
          <div className="on-kalabalik__text">
            {sorted && (
              <button type="button" className="ds-table__sort ds-press" data-sorted aria-label={messages.sortBy(sorted.header)} onClick={() => table.sortBy(sorted)}>
                {sorted.header}
                <Icon icon={table.directionOf(sorted) === 'descending' ? ArrowDownIcon : ArrowUpIcon} tone="inherit" />
              </button>
            )}
            <span aria-hidden="true">
              {last!.header} · <strong>{words!.header}</strong>
            </span>
          </div>
        </div>
        <ul className="on-kalabalik__rows" role="list" aria-labelledby="on-kalabalik-caption">
          {rows.map((child) => {
            const id = rowId(child);
            const selected = table.isSelected(id);
            return (
              <li key={id} className="on-kalabalik__row" data-selected={selected || undefined}>
                {/* Satırın tamamı kutunun dokunma alanıdır: adın üstüne basmak da seçer. */}
                <span className="ds-table__select">
                  <Checkbox hideLabel label={messages.select(rowLabel(child))} checked={selected} onChange={(on) => table.toggle(id, on)} />
                </span>
                <div className="on-kalabalik__text">
                  <span className="on-kalabalik__name">{table.primary?.cell(child)}</span>
                  <span className="on-kalabalik__facts">
                    <VisuallyHidden>{last!.header}: </VisuallyHidden>
                    {last!.cell(child)}
                    {/* "None" yazılmaz: kelimesi olmayan çocukta satır görevde biter. */}
                    {child.words !== 'None' && (
                      <>
                        {' · '}
                        <VisuallyHidden>{words!.header}: </VisuallyHidden>
                        <strong>{words!.cell(child)}</strong>
                      </>
                    )}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <VisuallyHidden live="polite">{table.news}</VisuallyHidden>
    </div>
  );
}
