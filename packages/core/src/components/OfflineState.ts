import type { CommonProps } from './shared.ts';

export const offlineStateSizes = ['md', 'full'] as const;
export type OfflineStateSize = (typeof offlineStateSizes)[number];

/** Bağlantı yok. Kimseyi suçlamaz, teknik kelime kullanmaz. */
export interface OfflineStateProps extends CommonProps {
  /** Verilmezse "No internet right now." */
  title?: string | undefined;
  /** Bağlantı olmadan yapılabilecek şey: "Your stamps are still here." */
  description?: string | undefined;
  onRetry: () => void;
  /** Yeniden denenirken `true`. */
  retrying?: boolean | undefined;
  size?: OfflineStateSize | undefined;
}
