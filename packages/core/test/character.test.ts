import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  breakMinutes,
  celebration,
  celebrationDuration,
  celebrationMotion,
  createCharacterStageRegistry,
  dayDone,
  loadingPhase,
  resetWarnings,
  runMachine,
  shouldCharacterPlay,
  characterStage,
  type DayDoneEvent,
} from '../src/logic/index.ts';
import { trail } from './helpers.ts';

describe('kutlama', () => {
  it('görevde damga ile çak hareketi dönüşümlü gelir', () => {
    const states = trail(celebration(), [{ type: 'task', stars: 2 }, { type: 'task', stars: 3 }, { type: 'task', stars: 4 }]);
    expect(states.slice(1).map((state) => state.show?.motion)).toEqual(['stamp', 'high-five', 'stamp']);
    expect([1, 2, 3].map((number) => celebrationMotion('task', number))).toEqual(['stamp', 'high-five', 'stamp']);
  });

  it('sıra uygulamanın kaydından devam eder', () => {
    expect(runMachine(celebration({ tasks: 1 }), [{ type: 'task', stars: 1 }]).show?.motion).toBe('high-five');
  });

  it('şehir bir kez kutlanır', () => {
    const spec = celebration({ cities: ['london'] });
    const state = runMachine(spec, [{ type: 'city', cityId: 'lisbon' }]);
    expect(state.show).toMatchObject({ kind: 'city', motion: 'jump', cityId: 'lisbon', stars: null });
    expect(spec.reduce(state, { type: 'city', cityId: 'lisbon' })).toBe(state);
    expect(spec.reduce(spec.initial, { type: 'city', cityId: 'london' })).toBe(spec.initial);
  });

  it('dokunuş atlar, kapanınca görev sayısı ve şehir kalır', () => {
    const spec = celebration();
    const state = runMachine(spec, [{ type: 'task', stars: 3 }, { type: 'settle' }]);
    expect(state.show?.settled).toBe(true);
    expect(spec.reduce(state, { type: 'settle' })).toBe(state);
    expect(spec.reduce(state, { type: 'close' })).toEqual({ show: null, tasks: 1, cities: [] });
  });

  it('yıldız bir ile dört arasındadır', () => {
    const stars = (value: number) => runMachine(celebration(), [{ type: 'task', stars: value }]).show?.stars;
    expect([stars(0), stars(3), stars(9)]).toEqual([1, 3, 4]);
  });

  it('bütçeyi aşmaz: görev 1900, şehir 2800 ms', () => {
    expect([celebrationDuration('task'), celebrationDuration('city')]).toEqual([1900, 2800]);
  });
});

describe('karakterin sahnesi', () => {
  const stage = characterStage();

  it('ilk hareket beklemeden oynar', () => {
    expect(runMachine(stage, [{ type: 'request', motion: 'hello', at: 0 }])).toMatchObject({ phase: 'playing', motion: 'hello' });
  });

  it('iki hareket arasında en az 400 ms nefes kalır', () => {
    const ended = runMachine(stage, [{ type: 'request', motion: 'hello', at: 0 }, { type: 'end', at: 1000 }]);
    expect(ended).toMatchObject({ phase: 'breathing', motion: null, endedAt: 1000 });
    const waiting = stage.reduce(ended, { type: 'request', motion: 'correct', at: 1100 });
    expect(waiting).toMatchObject({ phase: 'breathing', next: 'correct' });
    expect(stage.reduce(waiting, { type: 'breathed', at: 1399 })).toBe(waiting);
    expect(stage.reduce(waiting, { type: 'breathed', at: 1400 })).toMatchObject({ phase: 'playing', motion: 'correct', next: null });
    expect(stage.reduce(ended, { type: 'request', motion: 'correct', at: 1400 })).toMatchObject({ phase: 'playing', motion: 'correct' });
  });

  it('yeni istek oynayanı keser, sıra birikmez', () => {
    const state = runMachine(stage, [
      { type: 'request', motion: 'hello', at: 0 },
      { type: 'request', motion: 'correct', at: 200 },
      { type: 'request', motion: 'jump', at: 300 },
    ]);
    expect(state).toMatchObject({ phase: 'breathing', motion: null, next: 'jump', endedAt: 200 });
  });

  it('nefes isteği oynayan hareketi bitirir', () => {
    const state = runMachine(stage, [{ type: 'request', motion: 'jump', at: 0 }, { type: 'request', motion: 'breathe', at: 500 }]);
    expect(state).toMatchObject({ phase: 'breathing', motion: null, next: null, endedAt: 500 });
  });

  it('durdurulunca sıradakini de bırakır', () => {
    const state = runMachine(stage, [{ type: 'request', motion: 'jump', at: 0 }, { type: 'request', motion: 'hello', at: 100 }, { type: 'rest' }]);
    expect(state).toMatchObject({ phase: 'still', motion: null, next: null });
    expect(stage.reduce(state, { type: 'breathed', at: 9999 })).toBe(state);
    expect(stage.reduce(state, { type: 'end', at: 9999 })).toBe(state);
  });

  it('görünmüyorsa, hareket azaltıldıysa ya da duraklatıldıysa oynamaz', () => {
    expect(shouldCharacterPlay({ isVisible: true, reducedMotion: false })).toBe(true);
    expect(shouldCharacterPlay({ isVisible: false, reducedMotion: false })).toBe(false);
    expect(shouldCharacterPlay({ isVisible: true, reducedMotion: true })).toBe(false);
    expect(shouldCharacterPlay({ isVisible: true, reducedMotion: false, paused: true })).toBe(false);
  });
});

describe('sayfada tek karakter', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  beforeEach(resetWarnings);
  afterEach(() => warn.mockClear());

  it('ikinci sahne uyarır, ilki durur, kapanınca sıra ona döner', () => {
    const registry = createCharacterStageRegistry();
    const closeFirst = registry.open('first');
    expect(registry.get()).toBe('first');
    expect(warn).not.toHaveBeenCalled();
    const closeSecond = registry.open('second');
    expect(registry.get()).toBe('second');
    expect(warn).toHaveBeenCalledTimes(1);
    closeSecond();
    expect(registry.get()).toBe('first');
    closeFirst();
    expect(registry.get()).toBeNull();
  });

  it('aynı sahne yeniden açılınca uyarmaz, değişince haber verir', () => {
    const registry = createCharacterStageRegistry();
    const listener = vi.fn();
    registry.subscribe(listener);
    registry.open('only');
    registry.open('only')();
    expect(warn).not.toHaveBeenCalled();
    expect(listener).toHaveBeenCalledTimes(2);
  });
});

describe('bekleme', () => {
  it('ilk saniye boş kalır, sekizinci saniyede ne yapılacağı yazılır', () => {
    expect([0, 999, 1000, 7999, 8000].map((ms) => loadingPhase(ms))).toEqual(['waiting', 'waiting', 'loading', 'loading', 'long']);
    expect(loadingPhase(300, { showAfter: 200, longAfter: 400 })).toBe('loading');
  });
});

describe('günün sonu', () => {
  const minute = (count: number): DayDoneEvent => ({ type: 'play', ms: count * 60_000 });

  it('mola 20 dakikada önerilir, görevin ortasında çıkmaz', () => {
    const spec = dayDone();
    expect(breakMinutes.default).toBe(20);
    expect(runMachine(spec, [minute(19), { type: 'pause' }]).phase).toBe('playing');
    const due = runMachine(spec, [minute(19), minute(1)]);
    expect(due.phase).toBe('due');
    expect(spec.reduce(due, { type: 'pause' }).phase).toBe('break');
  });

  it('süre ebeveynin ayarından gelir', () => {
    expect(runMachine(dayDone(10), [minute(10)]).phase).toBe('due');
  });

  it('devam edince sayaç baştan başlar, bitince gün kapanır', () => {
    const spec = dayDone(5);
    const on = runMachine(spec, [minute(5), { type: 'pause' }, { type: 'continue' }]);
    expect(on).toEqual({ phase: 'playing', played: 0 });
    const done = runMachine(spec, [minute(5), { type: 'pause' }, { type: 'finish' }]);
    expect(done.phase).toBe('done');
    expect(spec.reduce(done, minute(5))).toBe(done);
    expect(spec.reduce(done, { type: 'continue' })).toBe(done);
  });
});
