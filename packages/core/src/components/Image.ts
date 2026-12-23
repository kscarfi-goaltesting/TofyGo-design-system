import type { ReactNode } from 'react';
import type { CommonProps, ImageSource } from './shared.ts';

export const imageRatios = ['1:1', '4:3', '3:2', '16:9'] as const;
export type ImageRatio = (typeof imageRatios)[number];

/** Yeri önceden ayrılan görsel: yüklenince sayfa kaymaz. */
export interface ImageProps extends CommonProps {
  source: ImageSource;
  /** Görselde ne olduğu, bir cümle. Süs görselinde boş dizgi verilir. */
  alt: string;
  /** Genişlik ve yükseklik oranı. Yükleme sürerken de bu yer ayrılır. */
  ratio?: ImageRatio | undefined;
  /** `cover` kırpar, `contain` tamamını gösterir. */
  fit?: 'cover' | 'contain' | undefined;
  corner?: 'none' | 'inner' | 'card' | undefined;
  /** Yüklenemezse görünen parça. Verilmezse açık lila zeminde alt metin yazar. */
  fallback?: ReactNode | undefined;
  /** Ekranın ilk görünen görseliyse `true`: tarayıcı onu beklemeden ister. */
  priority?: boolean | undefined;
  onLoad?: (() => void) | undefined;
  onError?: (() => void) | undefined;
}
