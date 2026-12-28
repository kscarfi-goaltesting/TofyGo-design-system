import type { ReactNode } from 'react';
import type { BadgeTone } from './Badge.ts';
import type { CommonProps } from './shared.ts';

export const tableSizes = ['xs', 'sm', 'md'] as const;
export type TableSize = (typeof tableSizes)[number];

export const tableNarrowForms = ['cards', 'rows'] as const;
export type TableNarrowForm = (typeof tableNarrowForms)[number];

/** Değerin yanındaki kısa durum: "On its way". */
export interface TableMark {
  /** Bir ile üç kelime. */
  label: string;
  /** Badge tonu. Anlamı kelime taşır. */
  tone?: BadgeTone | undefined;
}

export interface TableColumn<Row> {
  /** Sütunun kimliği. */
  id: string;
  /** Sütun başlığı. */
  header: string;
  /** Satırdan hücrenin içeriğini çizer. */
  cell: (row: Row) => ReactNode;
  /** Sayı sütunu sona yaslanır. */
  align?: 'start' | 'end' | undefined;
  /** Dar kapta kartın başlığı olan sütun. Bir tane. */
  primary?: boolean | undefined;
  /** Başlığına basınca sıralansın mı? */
  sortable?: boolean | undefined;
  /** Geniş kapta sütunun payı. Verilmezse satırın adı olan sütun iki, öbürleri bir pay alır. Satırlar gelince sütunlar yerinden oynamaz. */
  share?: number | undefined;
  /** Hücre boşsa geniş kapta ve kartta yazan kelime: "None". Sıkı satırda boş bilgi hiç yazılmaz. */
  none?: string | undefined;
  /** Değerin yanındaki kısa durum. Sıkı satırda adın yanında durur, satır uzamaz. */
  mark?: ((row: Row) => TableMark | null | undefined) | undefined;
  /** Sıkı satırda kalın yazılır: adı yazmayan iki bilgi birbirinden böyle ayrılır. */
  strong?: boolean | undefined;
}
export interface TableSort {
  /** Sıralanan sütunun kimliği. */
  column: string;
  /** Artan ya da azalan. */
  direction: 'ascending' | 'descending';
}

/** Sütunlu bilgi. Dar kapta her satır bir karta döner. Çocuk adıyla başarı sıralaması yapılmaz. @adult */
export interface TableProps<Row> extends CommonProps {
  /** Tablonun adı. Ekranda görünür. */
  caption: string;
  /** Yanında aynı başlık varsa adı görünmez yapar. */
  hideCaption?: boolean | undefined;
  /** Soldan sağa dizilir. Dar kapta `primary` olan kartın başlığı, kalanı altındaki satırlardır. */
  columns: readonly TableColumn<Row>[];
  /** Satırların verisi. Sıralamayı siz yaparsınız. */
  rows: readonly Row[];
  /** Satırın değişmeyen kimliğini verir. */
  rowId: (row: Row) => string;
  /** Satırın adı. Seçme kutusu ve kart bununla okunur. */
  rowLabel: (row: Row) => string;
  /** Şimdiki sıralama. Sıralama yoksa `null`. */
  sort?: TableSort | null | undefined;
  /** Başlığa basılınca yeni sıralamayla çalışır. */
  onSortChange?: ((sort: TableSort) => void) | undefined;
  /** Verilirse satırların başına seçme kutusu gelir. */
  selected?: readonly string[] | undefined;
  /** Seçim değişince satır kimlikleriyle çalışır. */
  onSelectedChange?: ((ids: string[]) => void) | undefined;
  /** Veri beklenirken `true`. Yeri baştan ayrılır, sayfa zıplamaz. */
  loading?: boolean | undefined;
  /** Satır yokken görünen parça, çoğunlukla EmptyState. */
  empty?: ReactNode | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: TableSize | undefined;
  /** Sayfa kayarken sütun adları ekranın üstünde kalır. Yalnızca geniş kapta; 600 pikselden kısa ekranda yapışmaz. */
  stickyHeader?: boolean | undefined;
  /** Dar kaptaki biçim. `cards`: her satır bir kart. `rows`: ad üstte, bilgiler altında tek satırda. Kalabalık liste için. */
  narrow?: TableNarrowForm | undefined;
}
