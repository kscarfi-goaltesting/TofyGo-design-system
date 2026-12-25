import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const scrollHeights = ['sm', 'md', 'lg'] as const;
export type ScrollHeight = (typeof scrollHeights)[number];

/** Kendi içinde kayan alan. Klavyeyle de kayar. */
export interface ScrollAreaProps extends CommonProps {
  /** Kaba sığmayınca kayar. Devamı olan uçta düz bir çizgi belirir. */
  children: ReactNode;
  /** Alanın adı: "Word list". Klavyeyle gelen ve ekran okuyucu kullanan duyar. */
  label: string;
  /** `horizontal` içerik kendi genişliğinde durur, sığmak için sıkışmaz. */
  orientation?: 'vertical' | 'horizontal' | undefined;
  /** Dikeyde en büyük yükseklik: 200, 320 ya da 480 px. */
  maxHeight?: ScrollHeight | undefined;
}
