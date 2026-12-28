import type { DayString } from '../logic/date-time.ts';
import type { CommonProps } from './shared.ts';

export const visitedDaysSizes = ['md', 'lg'] as const;
export type VisitedDaysSize = (typeof visitedDaysSizes)[number];

/** Haftanın yedi izi ve toplam gün. Zincir değildir: gelinmeyen gün adlandırılmaz. */
export interface VisitedDaysProps extends CommonProps {
  /** Gelinen günler, `2026-12-23` biçiminde. */
  days: readonly DayString[];
  /** Hangi haftanın çizileceğini belirler, o gün işaretli durur: `2026-12-23`. */
  today: DayString;
  /** Bugüne kadarki toplam gün. Verilmezse `days` sayılır. */
  total?: number | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: VisitedDaysSize | undefined;
}
