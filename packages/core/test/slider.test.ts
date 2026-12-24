import { describe, expect, it, vi } from 'vitest';
import { firstRows, moveThumb, resetWarnings, sliderJump, sliderLimits, sliderNotches, sliderRatio, sliderValue } from '../src/logic/index.ts';

const limits = { min: 0, max: 100, step: 5 };

describe('kaydırıcının adımları', () => {
  it('az adımda her adımın yeri bellidir, çok adımda nokta çizilmez', () => {
    expect(sliderNotches({ min: 1, max: 5 })).toEqual([0, 0.25, 0.5, 0.75, 1]);
    expect(sliderNotches({ min: 0, max: 30, step: 5 })).toHaveLength(7);
    expect(sliderNotches({ min: 0, max: 100 })).toEqual([]);
    expect(sliderNotches({ min: 5, max: 5 })).toEqual([]);
  });

  it('ekran okuyucu az adımda bir adım, çok adımda yirmide bir ilerler', () => {
    expect(sliderJump({ min: 0, max: 30, step: 5 })).toBe(5);
    expect(sliderJump({ min: 0, max: 100 })).toBe(5);
    expect(sliderJump({ min: 0, max: 1, step: 0.01 })).toBe(0.05);
  });

  it('sınır adıma denk gelmiyorsa tarayıcının alanı gibi son tam adımda durur', () => {
    expect(sliderValue(1, { min: 0, max: 11, step: 3 })).toBe(9);
    expect(sliderValue(1, { min: 0, max: 1, step: 0.1 })).toBe(1);
  });

  it('topuzlar birbirini geçmez, değişmeyen değer aynı dizidir', () => {
    const values = [10, 30];
    expect(moveThumb(values, 0, 50, limits)).toEqual([30, 30]);
    expect(moveThumb(values, 1, 5, limits)).toEqual([10, 10]);
    expect(moveThumb(values, 1, 30, limits)).toBe(values);
    expect(moveThumb([40], 0, 400, limits)).toEqual([100]);
  });

  it('adım sınıra denk gelmiyorsa noktalar değerlerin yerindedir ve geliştirici uyarılır', () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const uneven = { min: 0, max: 10, step: 3 };
    expect(sliderNotches(uneven)).toEqual([0, 3, 6, 9].map((value) => sliderRatio(value, uneven)));
    sliderNotches(uneven);
    expect(warn).toHaveBeenCalledOnce();
    expect(warn.mock.lastCall![0]).toContain('9');
    warn.mockClear();
    sliderNotches({ min: 0, max: 1, step: 0.1 });
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('gelmeyen ve geçersiz sınırın yerinde alışılmış olan durur', () => {
    expect(sliderLimits({})).toEqual({ min: 0, max: 100, step: 1 });
    expect(sliderLimits({ min: Number.NaN, max: Infinity, step: 0 })).toEqual({ min: 0, max: 100, step: 1 });
    expect(sliderLimits({ min: -5, max: 5, step: 0.5 })).toEqual({ min: -5, max: 5, step: 0.5 });
  });
});

it('uzun listede yalnızca ilk yüz satır çizilir', () => {
  const list = Array.from({ length: 101 }, (_, index) => index);
  expect(firstRows(list)).toEqual({ rows: list.slice(0, 100), more: true });
  expect(firstRows(list.slice(1))).toMatchObject({ more: false });
});
