import type { IconData } from '@ds/icons';
import type { CommonProps, MessageTone } from './shared.ts';

export const timelineSizes = ['sm', 'md'] as const;
export type TimelineSize = (typeof timelineSizes)[number];

/** Zaman çizgisinde bir an. */
export interface TimelineEntry {
  /** Değişmeyen kimlik. */
  id: string;
  /** Ne oldu: "London stamp earned". */
  title: string;
  /** Ek cümle. */
  description?: string | undefined;
  /** Ne zaman: `Timestamp` ile aynı değerleri alır. Yazıyla verilirse olduğu gibi yazılır: "Week 1". */
  at: Date | number | string;
  /** Noktanın içindeki ikon. */
  icon?: IconData | undefined;
  /** Rengi ve anlamı. Verilmezse sade noktadır. */
  tone?: MessageTone | undefined;
}

/** Olanlar, sırasıyla: dersin, sınıfın ya da hesabın geçmişi. Yapılacak adımlar için Stepper kullanılır. @adult */
export interface TimelineProps extends CommonProps {
  /** Neyin geçmişi: "This week". */
  label: string;
  /** Olaylar, en yenisi başta. Aynı günün olayları tek gün başlığı altında toplanır. */
  entries: readonly TimelineEntry[];
  /** Olay yokken: "The first lesson will show here." */
  empty?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: TimelineSize | undefined;
}
