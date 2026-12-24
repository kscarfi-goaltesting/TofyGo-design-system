import { describe, expect, it } from 'vitest';
import {
  fillPaw,
  inkGain,
  isPawDone,
  journey,
  journeyStop,
  keepHighest,
  lessonProgress,
  orderSkills,
  pawProgress,
  readWatch,
  runMachine,
  startWatch,
  stopWatch,
  totalVisitedDays,
  visitedWeek,
  type JourneyEvent,
} from '../src/logic/index.ts';

describe('kazanım geri alınmaz', () => {
  it('iki değerden büyüğü kalır', () => {
    expect(keepHighest(6, 4)).toBe(6);
    expect(keepHighest(6, 7)).toBe(7);
    expect(keepHighest(6, Number.NaN)).toBe(6);
  });

  it('ilk değer geçersizse sonraki geçerli değeri alır', () => {
    expect(keepHighest(Number.NaN, 3)).toBe(3);
  });
});

describe('ders ilerlemesi', () => {
  it('sınırın dışına çıkmaz', () => {
    expect(lessonProgress(6, 10)).toEqual({ value: 6, total: 10, ratio: 0.6, done: false });
    expect(lessonProgress(12, 10)).toMatchObject({ value: 10, done: true });
    expect(lessonProgress(-1, 10)).toMatchObject({ value: 0, ratio: 0 });
    expect(lessonProgress(Number.NaN, 0)).toEqual({ value: 0, total: 1, ratio: 0, done: false });
  });
});

describe('pati ilerlemesi', () => {
  it('parmak sırası gelen verinin sırasından etkilenmez', () => {
    expect(orderSkills({ writing: true, reading: true, speaking: false })).toEqual(['reading', 'writing']);
  });

  it('ilk çizimde dolum canlandırılmaz', () => {
    expect(pawProgress({ reading: true })).toEqual({ done: ['reading'], filling: [], duration: 0 });
  });

  it('birden çok parmak 110 ms arayla dolar', () => {
    const paw = fillPaw(pawProgress({ listening: true }), { reading: true, listening: true, writing: true });
    expect(paw.done).toEqual(['reading', 'listening', 'writing']);
    expect(paw.filling).toEqual([
      { skill: 'reading', delay: 0 },
      { skill: 'writing', delay: 110 },
    ]);
    expect(paw.duration).toBe(450);
    expect(isPawDone(paw)).toBe(false);
  });

  it('dolu parmak boşalmaz, veri değişmediyse durum da değişmez', () => {
    const paw = pawProgress({ reading: true, listening: true });
    expect(fillPaw(paw, { reading: true })).toBe(paw);
    expect(fillPaw(paw, {})).toBe(paw);
  });

  it('dördü de dolunca şehir biter', () => {
    expect(isPawDone(pawProgress({ reading: true, listening: true, speaking: true, writing: true }))).toBe(true);
  });
});

describe('mürekkep', () => {
  it('yalnızca artışı duyurur', () => {
    expect(inkGain(100, 120)).toEqual({ gained: 20, total: 120 });
    expect(inkGain(120, 120)).toBeNull();
    expect(inkGain(120, 90)).toBeNull();
  });
});

describe('gelinen günler', () => {
  // 23 Aralık 2026 çarşambadır.
  const week = visitedWeek(['2026-12-21', '2026-12-23', '2026-12-13'], '2026-12-23');

  it('hafta pazartesi başlar', () => {
    expect(week.map((day) => day.day)).toEqual(['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27']);
    expect(week.map((day) => day.weekday)).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });

  it('gelinen günü, bugünü ve gelecek günü ayırır', () => {
    expect(week.filter((day) => day.visited).map((day) => day.weekday)).toEqual([0, 2]);
    expect(week.filter((day) => day.isToday).map((day) => day.weekday)).toEqual([2]);
    expect(week.filter((day) => day.isAhead).map((day) => day.weekday)).toEqual([3, 4, 5, 6]);
  });

  it('toplam gün araya giren boşluktan etkilenmez, aynı gün iki kez sayılmaz', () => {
    expect(totalVisitedDays(['2026-12-01', '2026-12-02', '2026-12-20', '2026-12-20'])).toBe(3);
  });
});

describe('yolculuk', () => {
  const map = journey(5, 1, 3);
  const step: JourneyEvent = { type: 'step' };

  it('adım adım yürür, son adımda durağa varır', () => {
    const walking = runMachine(map, [{ type: 'travel', to: 2 }, step, step]);
    expect(walking).toEqual({ at: 1, to: 2, step: 2, reached: 1 });
    expect(map.reduce(walking, step)).toEqual({ at: 2, to: null, step: 0, reached: 2 });
  });

  it('dokunuş yürüyüşü bitirir', () => {
    expect(runMachine(map, [{ type: 'travel', to: 3 }, step, { type: 'arrive' }])).toEqual({ at: 3, to: null, step: 0, reached: 3 });
  });

  it('yürürken gelen yeni istek önce varılan durağa oturur', () => {
    expect(runMachine(map, [{ type: 'travel', to: 2 }, step, { type: 'travel', to: 3 }])).toEqual({ at: 2, to: 3, step: 0, reached: 2 });
    expect(runMachine(map, [{ type: 'travel', to: 2 }, step, { type: 'travel', to: 2 }])).toEqual({ at: 2, to: null, step: 0, reached: 2 });
  });

  it('haritanın dışına çıkmaz, aynı durağa yürümez', () => {
    expect(runMachine(map, [{ type: 'travel', to: 99 }, { type: 'arrive' }]).at).toBe(4);
    expect(map.reduce(map.initial, { type: 'travel', to: 1 })).toBe(map.initial);
    expect(map.reduce(map.initial, step)).toBe(map.initial);
    expect(journey(0, 3).initial.at).toBe(0);
  });

  it('durakların hâlini söyler', () => {
    expect([0, 1, 2, 3].map((index) => journeyStop(1, index))).toEqual(['done', 'current', 'next', 'ahead']);
  });

  it('geri dönülünce gezilen şehir gezilmiş kalır', () => {
    const state = runMachine(map, [{ type: 'travel', to: 3 }, { type: 'arrive' }, { type: 'travel', to: 0 }, { type: 'arrive' }]);
    expect(state).toMatchObject({ at: 0, reached: 3 });
    expect([0, 1, 2, 3, 4].map((index) => journeyStop(state.at, index, state.reached))).toEqual(['current', 'done', 'done', 'done', 'next']);
  });
});

describe('ileri sayan süre', () => {
  it('durup devam edince kaldığı yerden sayar', () => {
    const paused = stopWatch(startWatch({ elapsed: 0, startedAt: null }, 1000), 4000);
    expect(paused).toEqual({ elapsed: 3000, startedAt: null });
    expect(readWatch(startWatch(paused, 10_000), 12_000)).toBe(5000);
  });

  it('cihazın saati geri alınsa da azalmaz', () => {
    const watch = startWatch({ elapsed: 3000, startedAt: null }, 10_000);
    expect(readWatch(watch, 5000)).toBe(3000);
    expect(startWatch(watch, 20_000)).toBe(watch);
  });
});
