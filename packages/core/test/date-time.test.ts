import { describe, expect, it } from 'vitest';
import {
  addDays,
  addMonths,
  clampDay,
  dayString,
  daysBetween,
  daysInMonth,
  formatDay,
  formatDuration,
  isDay,
  isDayInRange,
  minutesOf,
  monthNames,
  monthWeeks,
  parseTypedDay,
  parseTypedTime,
  relativeDay,
  startOfWeek,
  timeOptions,
  today,
  weekdayIndex,
  weekdayNames,
} from '../src/logic/index.ts';

describe('gün', () => {
  it('gerçek olmayan günü tanır', () => {
    expect(isDay('2026-12-23')).toBe(true);
    expect(isDay('2028-02-29')).toBe(true);
    for (const text of ['2026-02-29', '2026-13-01', '2026-00-10', '23.12.2026', '']) expect(isDay(text), text).toBe(false);
  });

  it('bugün cihazın saatine göredir', () => {
    expect(today(new Date(2026, 11, 23, 0, 5))).toBe('2026-12-23');
    expect(today(new Date(2026, 11, 23, 23, 55))).toBe('2026-12-23');
  });

  it('hafta pazartesi başlar', () => {
    expect(weekdayIndex('2026-12-21')).toBe(0);
    expect(weekdayIndex('2026-12-27')).toBe(6);
    expect(startOfWeek('2026-12-27')).toBe('2026-12-21');
    expect(startOfWeek('2027-01-01')).toBe('2026-12-28');
  });

  it('ay ve yıl sınırını, yaz saatini şaşırmaz', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-28', 2)).toBe('2026-03-30');
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28');
    expect(addMonths('2026-01-15', -1)).toBe('2025-12-15');
    expect(daysInMonth(2028, 2)).toBe(29);
    expect(daysBetween('2026-12-23', '2027-01-01')).toBe(9);
    expect(dayString(2026, 3, 7)).toBe('2026-03-07');
  });

  it('sınırların içinde mi, bilir', () => {
    expect(isDayInRange('2026-12-23', '2026-12-23', '2026-12-23')).toBe(true);
    expect(isDayInRange('2026-12-22', '2026-12-23')).toBe(false);
    expect(isDayInRange('2026-12-22')).toBe(true);
    expect(clampDay('2026-12-01', '2026-12-10', '2026-12-20')).toBe('2026-12-10');
    expect(clampDay('2026-12-31', '2026-12-10', '2026-12-20')).toBe('2026-12-20');
  });

  it('bugün, dün ve yarın', () => {
    expect(['2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25'].map((day) => relativeDay(day, '2026-12-23'))).toEqual(['yesterday', 'today', 'tomorrow', 'other']);
  });
});

describe('takvim', () => {
  it('yalnızca gereken haftaları verir', () => {
    // Şubat 2027 pazartesi başlar ve tam dört haftadır.
    expect(monthWeeks(2027, 2)).toHaveLength(4);
    expect(monthWeeks(2026, 12)).toHaveLength(5);
    expect(monthWeeks(2026, 8)).toHaveLength(6);
  });

  it('komşu ayın günlerini ayırır', () => {
    const [first = []] = monthWeeks(2026, 12);
    expect(first[0]).toEqual({ day: '2026-11-30', date: 30, inMonth: false });
    expect(first[1]).toEqual({ day: '2026-12-01', date: 1, inMonth: true });
  });
});

describe('tarihin yazılışı', () => {
  it('Türkçede gün önce, İngilizcede ay önce', () => {
    expect(formatDay('2026-12-03', 'tr', 'numeric')).toBe('03.12.2026');
    expect(formatDay('2026-12-03', 'en', 'numeric')).toBe('12/03/2026');
    expect(formatDay('2026-12-23', 'tr')).toBe('23 Aralık 2026');
    expect(formatDay('2026-12-23', 'en')).toBe('December 23, 2026');
    expect(formatDay('2026-12-23', 'tr', 'full')).toBe('23 Aralık 2026 Çarşamba');
    expect(formatDay('2026-12-23', 'tr', 'month')).toBe('Aralık 2026');
    expect(formatDay('2026-12-23', 'tr', 'short')).toBe('23 Ara');
  });

  it('gün ve ay adları', () => {
    expect(weekdayNames('tr')).toEqual(['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar']);
    expect(weekdayNames('en', 'short')).toEqual(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
    expect(monthNames('tr')[7]).toBe('Ağustos');
    expect(monthNames('en')).toHaveLength(12);
  });

  it('elle yazılanı dilin sırasıyla okur', () => {
    expect(parseTypedDay('3.12.2026', 'tr')).toBe('2026-12-03');
    expect(parseTypedDay('12/3/2026', 'en')).toBe('2026-12-03');
    expect(parseTypedDay(' 03 12 2026 ', 'tr')).toBe('2026-12-03');
    expect(parseTypedDay('2026-12-03', 'tr')).toBe('2026-12-03');
  });

  it('ayraçsız yazılanı da okur', () => {
    expect(parseTypedDay('23122026', 'tr')).toBe('2026-12-23');
    expect(parseTypedDay('12232026', 'en')).toBe('2026-12-23');
    expect(parseTypedDay('23122026', 'en')).toBeNull();
  });

  it('eksik ya da olmayan tarihi okumaz', () => {
    for (const text of ['', '3.12', '3.12.26', '31.02.2026', 'yarın', '3.12.2026.1']) expect(parseTypedDay(text, 'tr'), text).toBeNull();
  });
});

describe('saat', () => {
  it('yazılan saati okur', () => {
    expect(['18:30', '18.30', '1830', '930', '9', ' 07:05 '].map(parseTypedTime)).toEqual(['18:30', '18:30', '18:30', '09:30', '09:00', '07:05']);
    for (const text of ['24:00', '12:60', 'akşam', '', '1:5']) expect(parseTypedTime(text), text).toBeNull();
  });

  it('eşit aralıklı saatleri sınırların içinde verir', () => {
    expect(timeOptions({ step: 30, min: '18:10', max: '20:00' })).toEqual(['18:30', '19:00', '19:30', '20:00']);
    expect(timeOptions()).toHaveLength(48);
    expect(minutesOf('18:30')).toBe(1110);
  });

  it('süreyi yazar', () => {
    expect([0, 65, 3661, -5].map(formatDuration)).toEqual(['0:00', '1:05', '1:01:01', '0:00']);
  });
});
