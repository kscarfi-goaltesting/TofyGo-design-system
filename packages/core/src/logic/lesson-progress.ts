import { useHighest } from './monotonic.ts';

/** Ders ilerlemesinin görünen hâli. */
export interface LessonProgressState {
  value: number;
  total: number;
  /** 0 ile 1 arası; çubuğun doluluğu. Ekrana yüzde olarak yazılmaz. */
  ratio: number;
  done: boolean;
}

/** Çubuğa sığan iz sayısı. Daha uzun derste iz yerine çentik çizilir. */
export const mostPrints = 10;

/** Değeri sınırların içine alır. Toplam en az 1 sayılır. */
export function lessonProgress(value: number, total: number): LessonProgressState {
  const safeTotal = Number.isFinite(total) ? Math.max(1, Math.floor(total)) : 1;
  const safeValue = Number.isFinite(value) ? Math.min(safeTotal, Math.max(0, Math.floor(value))) : 0;
  return { value: safeValue, total: safeTotal, ratio: safeValue / safeTotal, done: safeValue === safeTotal };
}

/** Yalnızca artan ders ilerlemesi. `lessonId` değişince yeni ders sayılır. */
export function useLessonProgress(options: { value: number; total: number; lessonId?: string | number | undefined }): LessonProgressState {
  const { value, total, lessonId } = options;
  const highest = useHighest(value, { resetKey: lessonId, name: 'LessonProgress' });
  return lessonProgress(highest, total);
}
