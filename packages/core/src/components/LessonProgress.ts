import type { CommonProps } from './shared.ts';

/** Görevin neresinde olunduğu: çubuk ve "6 / 10". Geri gitmez, yüzde yazmaz. */
export interface LessonProgressProps extends CommonProps {
  /** Biten soru sayısı. */
  value: number;
  /** Görevdeki soru sayısı. */
  total: number;
  /** Verilmezse "Questions" okunur. */
  label?: string | undefined;
  /** Yeni göreve geçince değişir; çubuk baştan başlar. */
  lessonId?: string | number | undefined;
  /** Verilirse çubuğun solunda kapatma butonu çıkar: soru ekranından buradan çıkılır. */
  onClose?: (() => void) | undefined;
}
