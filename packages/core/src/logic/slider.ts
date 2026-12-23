import { clampNumber, roundLike, type NumberLimits } from './number-input.ts';

/** Kaydırıcının sınırları. */
export interface SliderLimits extends NumberLimits {
  min: number;
  max: number;
}

/** Değerin yeri, 0 ile 1 arası. */
export function sliderRatio(value: number, limits: SliderLimits): number {
  const { min, max } = limits;
  return max <= min ? 0 : (clampNumber(value, limits) - min) / (max - min);
}

/** Yere karşılık gelen değer, en yakın adıma oturur. */
export function sliderValue(ratio: number, limits: SliderLimits): number {
  const { min, max, step = 1 } = limits;
  const raw = min + Math.min(1, Math.max(0, ratio)) * (max - min);
  return clampNumber(roundLike(min + Math.round((raw - min) / step) * step, min, step), limits);
}

/** İki topuzlu kaydırıcıda birini taşır. Topuzlar birbirini geçmez. */
export function moveRangeThumb(values: readonly [number, number], thumb: 0 | 1, next: number, limits: SliderLimits): readonly [number, number] {
  const value = clampNumber(next, limits);
  const moved: readonly [number, number] = thumb === 0 ? [Math.min(value, values[1]), values[1]] : [values[0], Math.max(value, values[0])];
  return moved[0] === values[0] && moved[1] === values[1] ? values : moved;
}

/** Basılan yere en yakın topuz. İkisi üst üsteyse yönüne göre seçilir. */
export function nearestThumb(values: readonly [number, number], at: number): 0 | 1 {
  const [low, high] = values;
  if (low === high) return at < low ? 0 : 1;
  return Math.abs(at - low) <= Math.abs(at - high) ? 0 : 1;
}
