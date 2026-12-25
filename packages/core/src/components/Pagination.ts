import type { CommonProps, ShapedProps } from './shared.ts';

export const paginationSizes = ['xs', 'sm', 'md'] as const;
export type PaginationSize = (typeof paginationSizes)[number];

/** Uzun listede sayfalar. Dar kapta "3 / 12" ve iki ok kalır. @adult */
export interface PaginationProps extends CommonProps, ShapedProps {
  /** Neyin sayfaları: "Reports". */
  label: string;
  /** Bulunulan sayfa, 1'den başlar. */
  page: number;
  /** Toplam sayfa sayısı. Tek sayfada bileşen çizilmez. */
  pageCount: number;
  /** Sayfa değişince numarasıyla çalışır. */
  onChange: (page: number) => void;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: PaginationSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
