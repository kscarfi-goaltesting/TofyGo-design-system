import type { CommonProps } from './shared.ts';

export const reportBarsSizes = ['md', 'lg'] as const;
export type ReportBarsSize = (typeof reportBarsSizes)[number];

/** Yatay çubuklar. En uzunu Passport, kalanı Dusk. Sayı çubuğun yanında durur. @adult */
export interface ReportBarsProps extends CommonProps {
  /** Neyin sayısı: "Minutes this week". */
  caption: string;
  /** Çubuklar: kimlik, ad ve değer. */
  items: readonly { id: string; label: string; value: number; valueLabel?: string | undefined }[];
  /** Çubukların ölçeği. Verilmezse en büyük değer. */
  max?: number | undefined;
  /** Veri beklenirken `true`. Yeri baştan ayrılır, sayfa zıplamaz. */
  loading?: boolean | undefined;
  /** Veri yokken görünen cümle. */
  emptyText?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: ReportBarsSize | undefined;
}
