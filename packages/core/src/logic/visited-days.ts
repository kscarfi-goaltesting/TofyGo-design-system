import { addDays, startOfWeek, type DayString } from './date-time.ts';

/** Haftanın bir günü. Gelinmeyen gün boş kalır, adlandırılmaz. */
export interface VisitedDay {
  day: DayString;
  /** Pazartesi 0, pazar 6. */
  weekday: number;
  visited: boolean;
  isToday: boolean;
  /** Henüz gelmemiş gün. */
  isAhead: boolean;
}

/** Bugünün haftası, pazartesiden pazara yedi iz. */
export function visitedWeek(visited: readonly DayString[], today: DayString): VisitedDay[] {
  const monday = startOfWeek(today);
  return Array.from({ length: 7 }, (_, weekday) => {
    const day = addDays(monday, weekday);
    return { day, weekday, visited: visited.includes(day), isToday: day === today, isAhead: day > today };
  });
}

/** Yolda geçen toplam gün. Arada boşluk olması bir şeyi değiştirmez; zincir sayılmaz. */
export function totalVisitedDays(visited: readonly DayString[]): number {
  return new Set(visited).size;
}
