import type { IconData } from '@ds/icons';
import type { CommonProps } from './shared.ts';

export const offlineStateSizes = ['md', 'full'] as const;
export type OfflineStateSize = (typeof offlineStateSizes)[number];

export const offlineStateReasons = ['offline', 'not-loaded'] as const;
export type OfflineStateReason = (typeof offlineStateReasons)[number];

/** Sayfa gelmedi: ya bağlantı yok ya da bağlantı var ama sayfa açılmadı. Kimseyi suçlamaz, teknik kelime kullanmaz. */
export interface OfflineStateProps extends CommonProps {
  /** Neden: `offline` bağlantı yok, `not-loaded` bağlantı var ama sayfa açılmadı. Çizim, zemin ve hazır cümleler buna göre gelir. */
  reason?: OfflineStateReason | undefined;
  /** Verilmezse nedenin cümlesi yazar: "No internet right now." ya da "This page did not open." */
  title?: string | undefined;
  /** Bağlantı olmadan yapılabilecek şey: "Your stamps are still here." Açılmayan sayfada verilmezse "Your stamps are safe." yazar. */
  description?: string | undefined;
  /** Gelmeyen içeriğin ikonu: oyunda `GamepadIcon`. Verilmezse kopuk bağlantı, açılmayan sayfada yeniden deneme ikonu durur. */
  icon?: IconData | undefined;
  /** “Try again” butonuna basılınca çalışır. */
  onRetry: () => void;
  /** Yeniden denenirken `true`. */
  retrying?: boolean | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: OfflineStateSize | undefined;
}
