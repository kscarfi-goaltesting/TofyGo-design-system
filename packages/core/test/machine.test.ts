import { brand } from '@ds/brand';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import tokens from '../../tokens/tokens/semantic/motion.json';
import { createStore, randomInt, resetWarnings, runMachine, shuffle, timing, warnOnce } from '../src/logic/index.ts';
import { fixedRandom, seededRandom } from './helpers.ts';

describe('depo', () => {
  it('değer değişince haber verir, aynı değerde vermez', () => {
    const store = createStore(1);
    const listener = vi.fn();
    const stop = store.subscribe(listener);
    store.set(1);
    expect(listener).not.toHaveBeenCalled();
    store.set(2);
    expect(listener).toHaveBeenCalledTimes(1);
    stop();
    store.set(3);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(store.get()).toBe(3);
  });

  it('haber verirken ayrılan dinleyici öbürlerini bozmaz', () => {
    const store = createStore(0);
    const last = vi.fn();
    const stop = store.subscribe(() => stop());
    store.subscribe(last);
    store.set(1);
    expect(last).toHaveBeenCalledTimes(1);
  });

  it('olayları sırayla uygular', () => {
    expect(runMachine({ initial: 1, reduce: (state: number, add: number) => state + add }, [2, 3])).toBe(6);
  });
});

describe('uyarı', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  beforeEach(resetWarnings);
  afterEach(() => {
    warn.mockClear();
    vi.unstubAllEnvs();
  });

  it('aynı uyarıyı bir kez yazar', () => {
    warnOnce('a', 'bir');
    warnOnce('a', 'bir');
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenCalledWith(`[${brand.name}] bir`);
  });

  it('üründe hiç yazmaz', () => {
    vi.stubEnv('NODE_ENV', 'production');
    warnOnce('b', 'iki');
    expect(warn).not.toHaveBeenCalled();
  });
});

describe('karıştırma', () => {
  it('hiçbir öğeyi atmaz, aslına dokunmaz', () => {
    const items = ['a', 'b', 'c', 'd', 'e'];
    const mixed = shuffle(items, seededRandom(11));
    expect(items).toEqual(['a', 'b', 'c', 'd', 'e']);
    expect([...mixed].sort()).toEqual(items);
    expect(mixed).not.toEqual(items);
  });

  it('iki ucu da kapsar', () => {
    expect(randomInt(3, 8, fixedRandom(0))).toBe(3);
    expect(randomInt(3, 8, fixedRandom(0.999))).toBe(8);
  });
});

describe('süreler token ile aynıdır', () => {
  const ms = (reference: string) => Number(/^\{ref\.duration\.(\d+)\}$/.exec(reference)?.[1]);
  const { budget, delay, motion } = tokens;
  const moves = (name: 'emblem-lift' | 'emblem-press' | 'emblem-settle') => ms(motion[name].$value.duration);

  it.each([
    ['loadingShow', ms(delay.spinner.$value)],
    ['loadingLong', ms(delay.long.$value)],
    ['emblemStagger', ms(delay.segment.$value)],
    ['emblemFill', moves('emblem-lift') + moves('emblem-press') + moves('emblem-settle')],
    ['characterBreath', ms(delay.breath.$value)],
    ['cityWait', ms(delay.breath.$value)],
    ['answerColor', ms(motion.state.$value.duration)],
    ['answerBar', ms(motion.open.$value.duration)],
    // Ses, kayan parça durduğu anda gelir.
    ['land', ms(motion.slide.$value.duration)],
    ['land', ms(delay.land.$value)],
    ['answerRetryTurn', ms(budget.icon.$value)],
    ['characterCorrect', ms(budget.correct.$value)],
    ['characterNotYet', ms(budget['not-yet'].$value)],
    ['taskCelebration', ms(budget['task-done'].$value)],
    ['cityCelebration', ms(budget['city-done'].$value)],
    ['journeyStep', ms(delay.step.$value)],
    ['toast', ms(delay.toast.$value)],
    ['toastWithAction', ms(delay['toast-action'].$value)],
    ['close', ms(motion.close.$value.duration)],
    ['reduced', ms(motion.reduced.$value.duration)],
    ['memoryHold', ms(delay.memory.$value)],
    ['foundHold', ms(delay.found.$value)],
    ['typeahead', ms(delay.typeahead.$value)],
    ['tooltip', ms(delay.tooltip.$value)],
    ['videoControls', ms(delay['video-controls'].$value)],
    ['inkBatch', ms(delay.ink.$value)],
  ] as const)('%s', (name, token) => {
    expect(timing[name]).toBe(token);
  });

  it('üretilen her süre tam milisaniyedir', () => {
    expect(Object.entries(timing).filter(([, value]) => !Number.isInteger(value) || value <= 0)).toEqual([]);
  });
});
