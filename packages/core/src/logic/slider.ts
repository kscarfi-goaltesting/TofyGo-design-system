import { useRef } from 'react';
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
  // Sınır adıma denk gelmiyorsa tarayıcının kendi alanı gibi son tam adımda durur.
  const last = Math.floor((max - min) / step + 1e-9);
  const at = Math.min(last, Math.round((Math.min(1, Math.max(0, ratio)) * (max - min)) / step));
  return clampNumber(roundLike(min + at * step, min, step), limits);
}

/** Topuzlardan birini taşır. Topuzlar birbirini geçmez; değer değişmediyse aynı dizi döner. */
export function moveThumb(values: readonly number[], thumb: number, next: number, { min, max }: SliderLimits): readonly number[] {
  const value = clampNumber(next, { min: values[thumb - 1] ?? min, max: values[thumb + 1] ?? max });
  return value === values[thumb] ? values : values.map((old, index) => (index === thumb ? value : old));
}

/** Basılan yere en yakın topuz. İkisi üst üsteyse yönüne göre seçilir. */
export function nearestThumb(values: readonly [number, number], at: number): 0 | 1 {
  const [low, high] = values;
  if (low === high) return at < low ? 0 : 1;
  return Math.abs(at - low) <= Math.abs(at - high) ? 0 : 1;
}

/** Bundan çok adımı olan kaydırıcıda adımların yeri çizilmez, noktalar birbirine karışırdı. */
const MOST_NOTCHES = 10;

/** Adım sayısı. */
function sliderSteps({ min, max, step = 1 }: SliderLimits): number {
  return max <= min ? 0 : Math.round((max - min) / step);
}

/** Az adımlı kaydırıcıda her adımın yeri, 0 ile 1 arası. */
export function sliderNotches(limits: SliderLimits): number[] {
  const steps = sliderSteps(limits);
  return steps === 0 || steps > MOST_NOTCHES ? [] : Array.from({ length: steps + 1 }, (_, index) => index / steps);
}

/** Ekran okuyucunun bir kaydırışta aldığı yol: çok adımlı kaydırıcıda bütün yolun yirmide biri. */
export function sliderJump(limits: SliderLimits): number {
  const { step = 1 } = limits;
  return roundLike(Math.max(1, Math.round(sliderSteps(limits) / 20)) * step, step);
}

/** `useSliderMoves` ayarları. */
export interface SliderMovesOptions {
  values: readonly number[];
  onChange: (values: readonly number[]) => void;
  onChangeEnd: (values: readonly number[]) => void;
  limits: SliderLimits;
}

/** Topuzların hareketi: her adımda bir haber, iş bitince bir haber. Yarıda kalan hareket başladığı değere döner. */
export function useSliderMoves({ values, onChange, onChangeEnd, limits }: SliderMovesOptions) {
  const held = useRef<{ from: readonly number[]; now: readonly number[] } | null>(null);
  const finish = () => {
    const done = held.current;
    held.current = null;
    return done && done.from.some((value, index) => value !== done.now[index]) ? done : null;
  };
  return {
    /** Topuzu değere taşır. Değer değiştiyse `true` döner. */
    move: (thumb: number, next: number): boolean => {
      const now = held.current?.now ?? values;
      const moved = moveThumb(now, thumb, next, limits);
      if (moved === now) return false;
      held.current = { from: held.current?.from ?? values, now: moved };
      onChange(moved);
      return true;
    },
    /** Parmak ya da tuş kalktı. Değer değiştiyse `true` döner. */
    settle: (): boolean => {
      const done = finish();
      if (done) onChangeEnd(done.now);
      return done !== null;
    },
    /** Hareket yarıda kaldı: sayfa kaydırıldı ya da arama geldi. */
    cancel: () => {
      const done = finish();
      if (done) onChange(done.from);
    },
  };
}
