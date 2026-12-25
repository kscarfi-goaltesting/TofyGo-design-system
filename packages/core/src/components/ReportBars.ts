import type { CommonProps } from './shared.ts';

export const reportBarsSizes = ['md', 'lg'] as const;
export type ReportBarsSize = (typeof reportBarsSizes)[number];

export const reportBarsMarks = ['bar', 'emblem'] as const;
export type ReportBarsMark = (typeof reportBarsMarks)[number];

/** Yatay çubuklar. En uzunu ana renkte, kalanı ondan ayrılan bir tonda. Sayı çubuğun yanında durur, sıfırda çubuk çizilmez. @adult */
export interface ReportBarsProps extends CommonProps {
  /** Neyin sayısı: "Minutes this week". */
  caption: string;
  /** Çubuklar: kimlik, ad ve değer. */
  items: readonly { id: string; label: string; value: number; valueLabel?: string | undefined }[];
  /** Çubukların ölçeği. Verilmezse en büyük değer. */
  max?: number | undefined;
  /** Sayının çizimi. `emblem`: her biri bir amblem. Ölçek ondan büyükse ya da sayı kesirliyse yine çubuk çizilir. */
  marks?: ReportBarsMark | undefined;
  /** Veri beklenirken `true`. Yeri baştan ayrılır, sayfa zıplamaz. */
  loading?: boolean | undefined;
  /** Veri yokken görünen cümle. */
  emptyText?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: ReportBarsSize | undefined;
}
