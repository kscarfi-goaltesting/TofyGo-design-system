import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const tableSizes = ['xs', 'sm', 'md'] as const;
export type TableSize = (typeof tableSizes)[number];

export interface TableColumn<Row> {
  id: string;
  header: string;
  cell: (row: Row) => ReactNode;
  /** Sayı sütunu sona yaslanır. */
  align?: 'start' | 'end' | undefined;
  /** Dar kapta kartın başlığı olan sütun. Bir tane. */
  primary?: boolean | undefined;
  sortable?: boolean | undefined;
}
export interface TableSort {
  column: string;
  direction: 'ascending' | 'descending';
}

/** Sütunlu bilgi. Dar kapta her satır bir karta döner. Çocuk adıyla başarı sıralaması yapılmaz. @adult */
export interface TableProps<Row> extends CommonProps {
  /** Tablonun adı. Ekranda görünür. */
  caption: string;
  /** Yanında aynı başlık varsa adı görünmez yapar. */
  hideCaption?: boolean | undefined;
  columns: readonly TableColumn<Row>[];
  rows: readonly Row[];
  rowId: (row: Row) => string;
  /** Satırın adı. Seçme kutusu ve kart bununla okunur. */
  rowLabel: (row: Row) => string;
  sort?: TableSort | null | undefined;
  onSortChange?: ((sort: TableSort) => void) | undefined;
  /** Verilirse satırların başına seçme kutusu gelir. */
  selected?: readonly string[] | undefined;
  onSelectedChange?: ((ids: string[]) => void) | undefined;
  loading?: boolean | undefined;
  /** Satır yokken görünen parça, çoğunlukla EmptyState. */
  empty?: ReactNode | undefined;
  size?: TableSize | undefined;
}
