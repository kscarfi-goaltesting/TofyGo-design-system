import { daysBetween, formatDay, type DayString } from './date-time.ts';
import type { Locale } from './locale.ts';

/** İki gün arası. İki uç da içindedir. */
export interface DayRange {
  start: DayString;
  end: DayString;
}

/** İki günden aralık. Hangisi önce seçildiyse seçilsin, erken olan başlangıçtır. */
export const dayRange = (first: DayString, second: DayString): DayRange => (first <= second ? { start: first, end: second } : { start: second, end: first });

/** Aralıktaki gün sayısı. Tek gün birdir. */
export const rangeLength = ({ start, end }: DayRange): number => daysBetween(start, end) + 1;

/** Takvimde süren seçim. `from`: ilk günü seçilmiş, ikincisi bekleniyor. */
export interface RangePick {
  from: DayString | null;
  range: DayRange | null;
}

/** Takvimde bir güne dokunuldu: ilki başlangıçtır, ikincisi aralığı kapatır, üçüncüsü yeniden başlar. */
export const pickDay = (pick: RangePick, day: DayString): RangePick => (pick.from === null ? { from: day, range: null } : { from: null, range: dayRange(pick.from, day) });

/** Günün aralıktaki yeri: şeridin ucu mu, içi mi? */
export function placeInRange(day: DayString, range: DayRange | null): 'start' | 'end' | 'only' | 'inside' | null {
  if (!range || day < range.start || day > range.end) return null;
  if (range.start === range.end) return 'only';
  if (day === range.start) return 'start';
  return day === range.end ? 'end' : 'inside';
}

/** Aralığın iki ucunun kısa yazılışı. Yıl yalnızca gerektiği yerde: iki uç ayrı yıllardaysa ikisinde de. */
export function rangeWords({ start, end }: DayRange, locale: Locale): [start: string, end: string] {
  const year = (day: DayString) => day.slice(0, 4);
  const short = (day: DayString, withYear: boolean) => (withYear ? `${formatDay(day, locale, 'short')}${locale === 'tr' ? ' ' : ', '}${year(day)}` : formatDay(day, locale, 'short'));
  return [short(start, year(start) !== year(end)), short(end, true)];
}
