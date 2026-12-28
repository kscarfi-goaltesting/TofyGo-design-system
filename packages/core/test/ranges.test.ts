import { describe, expect, it, vi } from 'vitest';
import {
  activeFilters,
  dayRange,
  filterWords,
  formProblems,
  instantOf,
  pickDay,
  placeInRange,
  rangeLength,
  rangeWords,
  relativeTime,
  resetWarnings,
  withFilter,
  type RangePick,
} from '../src/logic/index.ts';

describe('gün aralığı', () => {
  const none: RangePick = { from: null, range: null };

  it('ters seçilen iki gün sıraya girer, tek gün bir gündür', () => {
    expect(dayRange('2026-12-23', '2026-12-01')).toEqual({ start: '2026-12-01', end: '2026-12-23' });
    expect(rangeLength(dayRange('2026-12-01', '2026-12-23'))).toBe(23);
    expect(rangeLength(dayRange('2026-12-23', '2026-12-23'))).toBe(1);
  });

  it('ilk dokunuş başlangıçtır, ikincisi aralığı kapatır, üçüncüsü yeniden başlar', () => {
    const first = pickDay(none, '2026-12-10');
    expect(first).toEqual({ from: '2026-12-10', range: null });
    const second = pickDay(first, '2026-12-04');
    expect(second).toEqual({ from: null, range: { start: '2026-12-04', end: '2026-12-10' } });
    expect(pickDay(second, '2026-12-20')).toEqual({ from: '2026-12-20', range: null });
  });

  it('günün şeritteki yeri', () => {
    const range = dayRange('2026-12-04', '2026-12-10');
    expect(['2026-12-03', '2026-12-04', '2026-12-07', '2026-12-10', '2026-12-11'].map((day) => placeInRange(day, range))).toEqual([null, 'start', 'inside', 'end', null]);
    expect(placeInRange('2026-12-04', dayRange('2026-12-04', '2026-12-04'))).toBe('only');
    expect(placeInRange('2026-12-04', null)).toBeNull();
  });

  it('yıl yalnızca gerektiği yerde yazılır', () => {
    expect(rangeWords(dayRange('2026-12-01', '2026-12-23'), 'en')).toEqual(['Dec 1', 'Dec 23, 2026']);
    expect(rangeWords(dayRange('2026-12-28', '2027-01-03'), 'en')).toEqual(['Dec 28, 2026', 'Jan 3, 2027']);
    expect(rangeWords(dayRange('2026-12-01', '2026-12-23'), 'tr')[1]).toMatch(/^23 .+ 2026$/);
  });
});

describe('süzgeçler', () => {
  const skills = [
    { value: 'reading', label: 'Reading' },
    { value: 'listening', label: 'Listening' },
    { value: 'speaking', label: 'Speaking' },
  ];

  it('boşalan süzgeç tablodan çıkar, ötekiler kalır', () => {
    const value = withFilter(withFilter({}, 'skill', ['reading']), 'class', ['4A']);
    expect(value).toEqual({ skill: ['reading'], class: ['4A'] });
    expect(activeFilters(value)).toBe(2);
    expect(withFilter(value, 'skill', [])).toEqual({ class: ['4A'] });
    expect(activeFilters({ skill: [] })).toBe(0);
  });

  it('yazıda listedeki ilk seçim ve kalanın sayısı durur', () => {
    expect(filterWords(skills, [])).toBeNull();
    expect(filterWords(skills, ['speaking'])).toEqual({ first: 'Speaking', more: 0 });
    expect(filterWords(skills, ['speaking', 'reading'])).toEqual({ first: 'Reading', more: 1 });
    expect(filterWords(skills, ['yok'])).toBeNull();
  });
});

describe('göreli zaman', () => {
  const now = new Date(2026, 11, 23, 17, 40);
  const at = (...parts: [number, number, number, number, number]) => relativeTime(new Date(...parts), now);

  it('yakın an dakikayla, dün ve yarın adıyla, uzak an tarihle söylenir', () => {
    expect(relativeTime(now, now)).toEqual({ kind: 'now' });
    expect(at(2026, 11, 23, 17, 39)).toEqual({ kind: 'minutes', count: 1 });
    expect(at(2026, 11, 23, 16, 41)).toEqual({ kind: 'minutes', count: 59 });
    expect(at(2026, 11, 23, 16, 40)).toEqual({ kind: 'near', day: 'today', time: '16:40' });
    expect(at(2026, 11, 22, 23, 59)).toEqual({ kind: 'near', day: 'yesterday', time: '23:59' });
    expect(at(2026, 11, 24, 9, 0)).toEqual({ kind: 'near', day: 'tomorrow', time: '09:00' });
    expect(at(2026, 11, 21, 9, 5)).toEqual({ kind: 'date', day: '2026-12-21', time: '09:05' });
  });

  it('gece yarısını geçen yarım saat "dün" değil, dakikayla söylenir', () => {
    expect(relativeTime(new Date(2026, 11, 22, 23, 50), new Date(2026, 11, 23, 0, 20))).toEqual({ kind: 'minutes', count: 30 });
  });

  it('gelecekteki yakın an saatiyle yazılır', () => {
    expect(at(2026, 11, 23, 18, 0)).toEqual({ kind: 'near', day: 'today', time: '18:00' });
  });

  it('okunamayan an geliştiriciye söylenir', () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(Number.isNaN(instantOf('dün').getTime())).toBe(true);
    expect(warn).toHaveBeenCalledOnce();
    expect(instantOf('2026-12-23T17:40:00Z').toISOString()).toBe('2026-12-23T17:40:00.000Z');
    warn.mockRestore();
  });
});

it('hata tablosu, sırası bozulmadan listeye döner; cümlesi olmayan alan yazılmaz', () => {
  expect(formProblems({ name: 'Give the class a name.', code: undefined, level: 'Pick a level.' })).toEqual([
    { name: 'name', message: 'Give the class a name.' },
    { name: 'level', message: 'Pick a level.' },
  ]);
});
