import { useControllableState } from './controllable.ts';

/** Gösterilebilecek son başlangıç: aynı anda üç öğe görünüyorsa sondan üçüncü. */
export function carouselLast(count: number, perView = 1): number {
  return Math.max(0, count - Math.max(1, Math.floor(perView)));
}

/** Kaydırılan uzaklıktan en yakın öğe. `step`: bir öğenin genişliği ile aradaki boşluk. */
export function carouselIndexAt(offset: number, step: number, count: number, perView = 1): number {
  if (step <= 0) return 0;
  return Math.min(carouselLast(count, perView), Math.max(0, Math.round(offset / step)));
}

/**
 * Sürükleme bitince durulacak öğe. Hızlı bir çekiş en fazla bir öğe geçirir.
 * `velocity`: saniyede piksel, ileri yön artıdır.
 */
export function carouselRelease(options: { offset: number; velocity: number; from: number; step: number; count: number; perView?: number | undefined }): number {
  const { offset, velocity, from, step, count, perView = 1 } = options;
  const nearest = carouselIndexAt(offset, step, count, perView);
  if (nearest !== from || Math.abs(velocity) < 300) return nearest;
  return Math.min(carouselLast(count, perView), Math.max(0, from + Math.sign(velocity)));
}

/** `useCarousel` ayarları. */
export interface CarouselOptions {
  count: number;
  /** Aynı anda tam görünen öğe sayısı; kabın genişliğinden çıkar. */
  perView?: number | undefined;
  index?: number | undefined;
  defaultIndex?: number | undefined;
  onIndexChange?: ((index: number) => void) | undefined;
}

/** Kaydırmalı liste. Kendiliğinden ilerlemez, sonda başa dönmez. */
export function useCarousel(options: CarouselOptions) {
  const { count, perView = 1, index: value, defaultIndex = 0, onIndexChange } = options;
  const [held, setHeld] = useControllableState({ value, defaultValue: defaultIndex, onChange: onIndexChange });
  const last = carouselLast(count, perView);
  const index = Math.min(last, Math.max(0, held));
  const go = (to: number) => setHeld(Math.min(last, Math.max(0, Math.round(to))));
  return {
    index,
    last,
    canPrevious: index > 0,
    canNext: index < last,
    go,
    previous: () => go(index - 1),
    next: () => go(index + 1),
  };
}
