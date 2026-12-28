import type { TimelineEntry } from '../components/Timeline.ts';
import type { TimestampFormat } from '../components/Timestamp.ts';
import type { Messages } from '../messages/en.ts';
import { formatDay, isDay, relativeDay, timeString, today, weekdayIndex, weekdayNames, type DayString } from './date-time.ts';
import { localeTag, type Locale } from './locale.ts';
import { instantOf, relativeTime, type Instant } from './relative-time.ts';

type Texts = Messages['Timestamp'];

/** Anın okuyandaki günü ve saati. Sunucu okuyanın saatini bilmez (`now` null): evrensel saatle yazar ve öyle olduğunu söyler. */
function placeOf(at: Date, now: number | null): { day: DayString; time: string } {
  if (now !== null) return { day: today(at), time: timeString(at.getHours(), at.getMinutes()) };
  const [day = '', time = ''] = at.toISOString().split('T');
  return { day, time: `${time.slice(0, 5)} UTC` };
}

/** Timestamp'ın yazısı. `lowercase` cümlenin ortası içindir: "yesterday, 17:40". */
export function timestampText(at: Date, now: number | null, format: TimestampFormat, locale: Locale, texts: Texts, lowercase = false): string {
  const { day, time } = placeOf(at, now);
  const date = formatDay(day, locale);
  if (format === 'time') return time;
  if (format === 'full') return texts.at(date, time);
  // Sunucu şimdiyi bilmez: göreli yazının yerinde gün durur.
  if (format === 'day' || now === null) return date;
  const word = (text: string) => (lowercase ? text.charAt(0).toLocaleLowerCase(localeTag[locale]) + text.slice(1) : text);
  const near = relativeTime(at, new Date(now));
  if (near.kind === 'now') return word(texts.now);
  if (near.kind === 'minutes') return texts.minutes(near.count);
  if (near.kind === 'near') return texts.at(word(texts[near.day]), time);
  // Uzaklaştıkça ayrıntı azalır: başka bir yılın gününde saat aranmaz.
  return day.slice(0, 4) === today(new Date(now)).slice(0, 4) ? texts.at(formatDay(day, locale, 'short'), time) : date;
}

/** An mı, yazı mı? "Week 1" okunmaz, olduğu gibi yazılır. */
export const isInstant = (at: Instant): boolean => typeof at !== 'string' || /^\d{4}-\d\d-\d\dT/.test(at);
/** Zamanın yerinde olduğu gibi duran yazı. Anı Timestamp yazar, yalnız günü olan zamanı gün başlığı söyler. */
export const timeWords = (at: Instant): string | undefined => (typeof at === 'string' && !isInstant(at) && !isDay(at) ? at : undefined);

/** Satırın zamanı tek yazı olarak: anın saati ya da olduğu gibi yazı. */
export function timeText(at: Instant): string | undefined {
  if (!isInstant(at)) return timeWords(at);
  const moment = instantOf(at);
  return Number.isNaN(moment.getTime()) ? undefined : timeString(moment.getHours(), moment.getMinutes());
}

/** Olayın günü. "2026-12-24" gününü zaten söyler; yazıyla verilen ve okunamayan zamanın günü yoktur. */
function dayOf(at: Instant, now: number | null): DayString | undefined {
  if (typeof at === 'string' && isDay(at)) return at;
  if (!isInstant(at)) return undefined;
  const moment = instantOf(at);
  return Number.isNaN(moment.getTime()) ? undefined : placeOf(moment, now).day;
}

/** Yakın gün adıyla, bu yılın günü haftanın günüyle, eskisi tam tarihle yazılır. */
function dayName(day: DayString, now: number | null, locale: Locale, texts: Texts): string {
  const reference = now === null ? '' : today(new Date(now));
  if (day.slice(0, 4) !== reference.slice(0, 4)) return formatDay(day, locale);
  const place = relativeDay(day, reference);
  return place === 'other' ? texts.at(weekdayNames(locale)[weekdayIndex(day)]!, formatDay(day, locale, 'short')) : texts[place];
}

/** Zaman çizgisinin bir günü. Günü olmayan olay ("Week 1") tek başına durur, başlığı yoktur. */
export interface TimelineDay {
  key: string;
  name: string | undefined;
  events: TimelineEntry[];
}

/** Aynı günün olaylarını tek başlık altında toplar. Sıra verilen sıradır. */
export function timelineDays(entries: readonly TimelineEntry[], now: number | null, locale: Locale, texts: Texts): TimelineDay[] {
  const days = new Map<string, TimelineDay>();
  for (const entry of entries) {
    const day = dayOf(entry.at, now);
    const key = day ?? `${entry.id}:`;
    const known = days.get(key);
    if (known) known.events.push(entry);
    else days.set(key, { key, name: day && dayName(day, now, locale, texts), events: [entry] });
  }
  return [...days.values()];
}
