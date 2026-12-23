import { useControllableState } from './controllable.ts';

/** Sayfa numarası ya da atlanan sayfaların yerindeki üç nokta. */
export type PaginationItem = number | 'gap-start' | 'gap-end';

/** Sayfayı sınırların içine alır. Sayfalar 1'den başlar. */
export function clampPage(page: number, pageCount: number): number {
  return Math.min(Math.max(1, Math.floor(pageCount)), Math.max(1, Math.floor(page)));
}

/**
 * Görünecek numaralar: ilk, son ve bulunulan sayfanın çevresi.
 * Öğe sayısı sayfa değişince değişmez; butonlar parmağın altından kaymaz.
 */
export function paginationItems(page: number, pageCount: number, siblings = 1): PaginationItem[] {
  const total = Math.max(1, Math.floor(pageCount));
  const slots = siblings * 2 + 5;
  if (total <= slots) return Array.from({ length: total }, (_, index) => index + 1);
  const current = clampPage(page, total);
  const edge = slots - 2;
  const range = (from: number, length: number) => Array.from({ length }, (_, index) => from + index);
  if (current <= siblings + 3) return [...range(1, edge), 'gap-end', total];
  if (current >= total - siblings - 2) return [1, 'gap-start', ...range(total - edge + 1, edge)];
  return [1, 'gap-start', ...range(current - siblings, siblings * 2 + 1), 'gap-end', total];
}

/** `usePagination` ayarları. */
export interface PaginationOptions {
  pageCount: number;
  page?: number | undefined;
  defaultPage?: number | undefined;
  onPageChange?: ((page: number) => void) | undefined;
  siblings?: number | undefined;
}

/** Sayfalar arasında gezinme. */
export function usePagination(options: PaginationOptions) {
  const { pageCount, page: value, defaultPage = 1, onPageChange, siblings = 1 } = options;
  const [held, setHeld] = useControllableState({ value, defaultValue: defaultPage, onChange: onPageChange });
  const page = clampPage(held, pageCount);
  const go = (to: number) => setHeld(clampPage(to, pageCount));
  return {
    page,
    items: paginationItems(page, pageCount, siblings),
    canPrevious: page > 1,
    canNext: page < clampPage(pageCount, pageCount),
    go,
    previous: () => go(page - 1),
    next: () => go(page + 1),
  };
}
