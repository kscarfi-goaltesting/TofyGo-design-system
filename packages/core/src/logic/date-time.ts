import type { Locale } from './locale.ts';
import { localeTag } from './locale.ts';
import { clampNumber, realLimit } from './number-input.ts';

/** Gün: "2026-12-23". Saat dilimi taşımaz, iki platformda aynıdır. */
export type DayString = string;

/** Saat: "18:30". Her dilde 24 saatlik düzen. */
export type TimeString = string;

const DAY_MS = 86_400_000;
const two = (value: number) => String(value).padStart(2, '0');
const utc = (day: DayString) => {
  const [year = 0, month = 1, date = 1] = day.split('-').map(Number);
  return Date.UTC(year, month - 1, date);
};
const fromUtc = (ms: number): DayString => {
  const date = new Date(ms);
  return dayString(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
};

/** Yıl, ay (1-12) ve günden "2026-12-23" üretir. */
export function dayString(year: number, month: number, date: number): DayString {
  return `${String(year).padStart(4, '0')}-${two(month)}-${two(date)}`;
}

/** Yazı gerçek bir gün mü? "2026-02-30" değildir. */
export function isDay(text: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  return fromUtc(utc(text)) === text;
}

/** Cihazın bulunduğu yerde bugün. */
export function today(now: Date = new Date()): DayString {
  return dayString(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

/** Günü ileri ya da geri alır. */
export function addDays(day: DayString, count: number): DayString {
  return fromUtc(utc(day) + count * DAY_MS);
}

/** Ayı ileri ya da geri alır. 31 Ocak'tan sonraki ay 28 Şubat'tır. */
export function addMonths(day: DayString, count: number): DayString {
  const [year = 0, month = 1, date = 1] = day.split('-').map(Number);
  const first = new Date(Date.UTC(year, month - 1 + count, 1));
  const last = daysInMonth(first.getUTCFullYear(), first.getUTCMonth() + 1);
  return dayString(first.getUTCFullYear(), first.getUTCMonth() + 1, Math.min(date, last));
}

/** Aydaki gün sayısı. Ay 1-12. */
export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** Haftanın günü: pazartesi 0, pazar 6. */
export function weekdayIndex(day: DayString): number {
  return (new Date(utc(day)).getUTCDay() + 6) % 7;
}

/** Haftanın pazartesisi. */
export function startOfWeek(day: DayString): DayString {
  return addDays(day, -weekdayIndex(day));
}

/** İki gün arasındaki fark, gün olarak. İkincisi sonraysa artıdır. */
export function daysBetween(from: DayString, to: DayString): number {
  return Math.round((utc(to) - utc(from)) / DAY_MS);
}

/** Gün sınırların içinde mi? Sınır verilmezse o yan açıktır. */
export function isDayInRange(day: DayString, min?: DayString, max?: DayString): boolean {
  return (min === undefined || day >= min) && (max === undefined || day <= max);
}

/** Günü sınırların içine çeker. */
export function clampDay(day: DayString, min?: DayString, max?: DayString): DayString {
  if (min !== undefined && day < min) return min;
  return max !== undefined && day > max ? max : day;
}

/** Takvimdeki bir gün. */
export interface CalendarDay {
  day: DayString;
  date: number;
  /** Gösterilen ayın günü mü? */
  inMonth: boolean;
}

/** Ayın haftaları, pazartesiden başlar. Yalnızca gereken haftalar gelir. */
export function monthWeeks(year: number, month: number): CalendarDay[][] {
  const first = startOfWeek(dayString(year, month, 1));
  const last = dayString(year, month, daysInMonth(year, month));
  const weeks: CalendarDay[][] = [];
  for (let start = first; start <= last; start = addDays(start, 7)) {
    weeks.push(
      Array.from({ length: 7 }, (_, index) => {
        const day = addDays(start, index);
        return { day, date: Number(day.slice(8)), inMonth: day.slice(0, 7) === last.slice(0, 7) };
      }),
    );
  }
  return weeks;
}

const formatters = new Map<string, Intl.DateTimeFormat>();
const format = (locale: Locale, options: Intl.DateTimeFormatOptions) => {
  const key = `${locale}:${JSON.stringify(options)}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(localeTag[locale], { timeZone: 'UTC', ...options });
    formatters.set(key, formatter);
  }
  return formatter;
};

/** Günün yazılışı. `long`: "23 Aralık 2026", `full`: haftanın günüyle, `month`: "Aralık 2026", `short`: "23 Ara". */
export function formatDay(day: DayString, locale: Locale, style: 'numeric' | 'short' | 'long' | 'full' | 'month' = 'long'): string {
  if (style === 'numeric') {
    const [year, month, date] = day.split('-');
    return locale === 'tr' ? `${date}.${month}.${year}` : `${month}/${date}/${year}`;
  }
  const options: Record<'short' | 'long' | 'full' | 'month', Intl.DateTimeFormatOptions> = {
    short: { day: 'numeric', month: 'short' },
    long: { day: 'numeric', month: 'long', year: 'numeric' },
    full: { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' },
    month: { month: 'long', year: 'numeric' },
  };
  return format(locale, options[style]).format(utc(day));
}

/** Haftanın gün adları, pazartesiden pazara. */
export function weekdayNames(locale: Locale, style: 'long' | 'short' = 'long'): string[] {
  // 5 Ocak 2026 pazartesidir.
  return Array.from({ length: 7 }, (_, index) => format(locale, { weekday: style }).format(Date.UTC(2026, 0, 5 + index)));
}

/** Ay adları, ocaktan aralığa. */
export function monthNames(locale: Locale, style: 'long' | 'short' = 'long'): string[] {
  return Array.from({ length: 12 }, (_, index) => format(locale, { month: style }).format(Date.UTC(2026, index, 1)));
}

/**
 * Elle yazılan tarihi okur. Türkçede gün önce, İngilizcede ay önce. Okunamazsa `null`.
 * Rakam klavyesinde ayraç bulunmayabilir; "23122026" da okunur.
 */
export function parseTypedDay(text: string, locale: Locale): DayString | null {
  const trimmed = text.trim();
  if (isDay(trimmed)) return trimmed;
  const parts = trimmed.replace(/^(\d{2})(\d{2})(\d{4})$/, '$1.$2.$3').split(/[./\-\s]+/);
  if (parts.length !== 3 || parts.some((part) => !/^\d+$/.test(part))) return null;
  const [first = 0, second = 0, year = 0] = parts.map(Number);
  if (String(parts[2]).length !== 4) return null;
  const day = locale === 'tr' ? dayString(year, second, first) : dayString(year, first, second);
  return isDay(day) ? day : null;
}

/** Bugün, dün, yarın ya da başka bir gün. */
export function relativeDay(day: DayString, reference: DayString): 'today' | 'yesterday' | 'tomorrow' | 'other' {
  const difference = daysBetween(reference, day);
  if (difference === 0) return 'today';
  if (difference === -1) return 'yesterday';
  return difference === 1 ? 'tomorrow' : 'other';
}

/** Saat ve dakikadan "18:30" üretir. */
export function timeString(hour: number, minute: number): TimeString {
  return `${two(hour)}:${two(minute)}`;
}

/** Elle yazılan saati okur: "18:30", "18.30", "1830", "9". Okunamazsa `null`. */
export function parseTypedTime(text: string): TimeString | null {
  const match = /^(\d{1,2})(?:[:.\s]?(\d{2}))?$/.exec(text.trim());
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2] ?? 0);
  return hour < 24 && minute < 60 ? timeString(hour, minute) : null;
}

/** Saatin gün içindeki dakikası. */
export function minutesOf(time: TimeString): number {
  const [hour = 0, minute = 0] = time.split(':').map(Number);
  return hour * 60 + minute;
}

/** Seçilebilecek saatler, eşit arayla. */
export function timeOptions(options: { step?: number | undefined; min?: TimeString | undefined; max?: TimeString | undefined } = {}): TimeString[] {
  const { min = '00:00', max = '23:59' } = options;
  const gap = Math.max(1, Math.floor(realLimit(options.step) ?? 30));
  const times: TimeString[] = [];
  for (let minute = Math.ceil(minutesOf(min) / gap) * gap; minute <= minutesOf(max); minute += gap) {
    times.push(timeString(Math.floor(minute / 60), minute % 60));
  }
  return times;
}

/** Süreyi yazar: 65 saniye "1:05". */
export function formatDuration(seconds: number): string {
  const whole = Math.floor(clampNumber(seconds, { min: 0 }));
  const hours = Math.floor(whole / 3600);
  const minutes = Math.floor((whole % 3600) / 60);
  return hours > 0 ? `${hours}:${two(minutes)}:${two(whole % 60)}` : `${minutes}:${two(whole % 60)}`;
}
