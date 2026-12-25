import { afterEach, expect, test, vi } from 'vitest';
import type { TimelineEntry } from '../src/components/Timeline.ts';
import { Timestamp as english } from '../src/messages/en.ts';
import { Timestamp as turkish } from '../src/messages/tr.ts';
import { isInstant, timelineDays, timestampText, timeText, timeWords } from '../src/logic/timestamp.ts';

const now = new Date(2026, 11, 25, 12, 0).getTime();
const at = (day: number, hour: number, minute = 0, month = 11, year = 2026) => new Date(year, month, day, hour, minute);
const write = (when: Date, format: Parameters<typeof timestampText>[2] = 'relative', lowercase = false) => timestampText(when, now, format, 'en', english, lowercase);

afterEach(() => vi.useRealTimers());

test('yakın an sözle, uzak an tarihle, başka yıl saatsiz yazılır', () => {
  expect(write(at(25, 11, 59))).toBe('1 minute ago');
  expect(write(at(25, 11, 48))).toBe('12 minutes ago');
  expect(write(at(25, 9, 5))).toBe('Today, 09:05');
  expect(write(at(24, 17, 40))).toBe('Yesterday, 17:40');
  expect(write(at(26, 18))).toBe('Tomorrow, 18:00');
  expect(write(at(3, 8))).toMatch(/3.*08:00|08:00/);
  expect(write(at(3, 8, 0, 4, 2025))).not.toContain('08:00');
});

test('cümlenin ortasında yalnızca söz küçülür: dakika ve tarih değişmez', () => {
  expect(write(at(24, 17, 40), 'relative', true)).toBe('yesterday, 17:40');
  expect(write(new Date(now), 'relative', true)).toBe('just now');
  expect(write(at(25, 11, 48), 'relative', true)).toBe('12 minutes ago');
  expect(write(at(3, 8), 'relative', true)).toBe(write(at(3, 8)));
  expect(write(at(24, 17, 40), 'full', true)).toBe(write(at(24, 17, 40), 'full'));
  expect(timestampText(at(25, 9, 5), now, 'relative', 'tr', turkish, true)).toBe('bugün, 09:05');
});

test('sunucu okuyanın saatini bilmez: evrensel saatle yazar ve söyler', () => {
  const moment = new Date('2026-12-24T17:40:00Z');
  expect(timestampText(moment, null, 'time', 'en', english)).toBe('17:40 UTC');
  expect(timestampText(moment, null, 'relative', 'en', english)).toBe(timestampText(moment, null, 'day', 'en', english));
});

test('zaman çizgisi: aynı günün olayları tek başlıkta, sırası verilen sıradır', () => {
  const entry = (id: string, when: TimelineEntry['at']): TimelineEntry => ({ id, title: id, at: when });
  const days = timelineDays([entry('a', at(25, 11)), entry('b', at(24, 17)), entry('c', at(24, 9)), entry('d', '2026-12-20'), entry('e', 'Week 1'), entry('f', 'Week 1')], now, 'en', english);
  expect(days.map(({ name, events }) => [name, events.map(({ id }) => id).join('')])).toEqual([
    ['Today', 'a'],
    ['Yesterday', 'bc'],
    [expect.stringMatching(/^Sunday, .*20/), 'd'],
    [undefined, 'e'],
    [undefined, 'f'],
  ]);
});

test('satırın zamanı: anın saati, yazının kendisi; yalnız gün başlıkta kalır', () => {
  expect(timeText(at(24, 9, 5))).toBe('09:05');
  expect(timeText('Week 1')).toBe('Week 1');
  expect(timeText('2026-12-24')).toBeUndefined();
  expect(timeWords(at(24, 9, 5))).toBeUndefined();
  expect(isInstant('2026-12-24T17:40:00Z')).toBe(true);
});
