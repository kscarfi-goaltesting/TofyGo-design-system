import { createContext, type CSSProperties } from 'react';
import { useApp } from '../AppProvider/context.ts';
import type { NoticeTone } from './notice.tsx';

/** Haberin süresi. */
export interface NoticeTime {
  /** Son başladığı ya da durduğu anda kalan milisaniye. */
  left: number;
  /** Sürenin tamamı. */
  total: number;
  paused: boolean;
}

/** Süreyi haberi gösteren yer bilir, çizgiyi kutu çizer. `null`: haber süresizdir, çizgisi olmaz. */
export const TimeContext = createContext<NoticeTime | null | undefined>(undefined);

/**
 * Kalan süre: kutunun altında başına doğru kısalan çizgi. Süre durunca çizgi de durur.
 * Yalnızca yetişkin ekranında çizilir: çocuk ekranında geri sayım yoktur, haber sessizce gider.
 */
export function TimeLine({ tone, time }: { tone: NoticeTone; time: NoticeTime | null }) {
  const { audience } = useApp();
  if (audience !== 'adult') return null;
  // Süreyi veren yoksa (belge, görsel test) çizgi dolu durur.
  const { left, total, paused } = time ?? { left: 1, total: 1, paused: true };
  return (
    <span className="ds-time-line" data-tone={tone} aria-hidden="true">
      {/* Süre durup yeniden başlayınca hareket kaldığı yerden kurulur. */}
      <span key={`${left} ${paused}`} className="ds-time-line__fill" data-paused={paused || undefined} style={{ '--_share': left / total, '--_left': `${left}ms` } as CSSProperties} />
    </span>
  );
}
