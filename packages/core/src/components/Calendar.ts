import type { DayString } from '../logic/date-time.ts';
import type { CommonProps } from './shared.ts';

export const calendarSizes = ['md', 'lg'] as const;
export type CalendarSize = (typeof calendarSizes)[number];

/** Ay görünümü. Hafta pazartesi başlar. Dar kapta gün, ay ve yıl ayrı seçilir. @adult */
export interface CalendarProps extends CommonProps {
  /** Takvimin adı: "Report day". */
  label: string;
  /** `2026-12-23` biçiminde gün. Saat dilimi karışmaz. */
  value?: DayString | null | undefined;
  defaultValue?: DayString | null | undefined;
  onChange?: ((value: DayString) => void) | undefined;
  min?: DayString | undefined;
  max?: DayString | undefined;
  /** Seçilemeyen günler. Neden seçilemediği ekranda yazar. */
  isUnavailable?: ((day: DayString) => boolean) | undefined;
  size?: CalendarSize | undefined;
}
