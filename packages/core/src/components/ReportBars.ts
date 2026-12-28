import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const reportBarsSizes = ['md', 'lg'] as const;
export type ReportBarsSize = (typeof reportBarsSizes)[number];

export const reportBarsMarks = ['bar', 'count', 'emblem'] as const;
export type ReportBarsMark = (typeof reportBarsMarks)[number];

/** Yatay çubuklar. En uzunu ana renkte, kalanı ondan ayrılan bir tonda. Sayı çubuğun yanında durur, sıfırda çubuk çizilmez. @adult */
export interface ReportBarsProps extends CommonProps {
  /** Neyin sayısı: "Minutes this week". */
  caption: string;
  /** Çubuklar: kimlik, ad ve değer. */
  items: readonly { id: string; label: string; value: number; valueLabel?: string | undefined }[];
  /** Çubukların ölçeği. Verilmezse en büyük değer. */
  max?: number | undefined;
  /** Sayının çizimi. `count`: her biri küçük bir kare, bir bakışta sayılır. `emblem`: her biri bir amblem. Ölçek ondan büyükse ya da sayı kesirliyse yine çubuk çizilir. */
  marks?: ReportBarsMark | undefined;
  /** Seçili satırın kimliği, yoksa `null`. Verilirse satırlar basılır. */
  selected?: string | null | undefined;
  /** Satıra basılınca kimliğiyle çalışır. `detail` varken açık satıra yeniden basınca `null` verir. */
  onSelectedChange?: ((id: string | null) => void) | undefined;
  /** Seçili satırın hemen altında açılan parça. Ayrıntı yandaki kartta duruyorsa verilmez. */
  detail?: ((id: string) => ReactNode) | undefined;
  /** Veri beklenirken `true`. Yeri baştan ayrılır, sayfa zıplamaz. */
  loading?: boolean | undefined;
  /** Veri yokken görünen cümle. */
  emptyText?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: ReportBarsSize | undefined;
}
