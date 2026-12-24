import { describe, expect, it } from 'vitest';
import { moveThumb, sliderJump, sliderNotches, sliderValue } from '../src/logic/index.ts';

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
});
