import type { CommonProps } from './shared.ts';

export const reportBarsSizes = ['md', 'lg'] as const;
export type ReportBarsSize = (typeof reportBarsSizes)[number];

/** Yatay çubuklar. En uzunu Passport, kalanı Dusk. Sayı çubuğun yanında durur. @adult */
export interface ReportBarsProps extends CommonProps {
  /** Neyin sayısı: "Minutes this week". */
  caption: string;
  items: readonly { id: string; label: string; value: number; valueLabel?: string | undefined }[];
  /** Çubukların ölçeği. Verilmezse en büyük değer. */
  max?: number | undefined;
  loading?: boolean | undefined;
  /** Veri yokken görünen cümle. */
  emptyText?: string | undefined;
  size?: ReportBarsSize | undefined;
}
