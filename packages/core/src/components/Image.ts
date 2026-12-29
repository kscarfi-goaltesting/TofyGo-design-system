import type { ReactNode } from 'react';
import type { CommonProps, ImageSource } from './shared.ts';

/** Yatay, kare ve dikey oranlar: fotoğraf, çizim, video, telefon ekranı ve geniş şerit. */
export const imageRatios = ['1:1', '5:4', '4:3', '3:2', '16:10', '16:9', '2:1', '21:9', '4:5', '3:4', '2:3', '9:16'] as const;
export type ImageRatio = (typeof imageRatios)[number];
/** Adlar `Grid`in sütunlarıyla aynıdır. */
export const imageWidths = ['xs', 'sm', 'md', 'lg'] as const;
export type ImageWidth = (typeof imageWidths)[number];

/** Yeri önceden ayrılan görsel: yüklenince sayfa kaymaz. */
export interface ImageProps extends CommonProps {
  /** Görselin yeri: web’de adres, native’de adres ya da `require`. */
  source: ImageSource;
  /** Görselde ne olduğu, bir cümle. Süs görselinde boş dizgi verilir. */
  alt: string;
  /** Genişlik ve yükseklik oranı. Yükleme sürerken de bu yer ayrılır. */
  ratio?: ImageRatio | undefined;
  /** Yazının yanında duran görselin eni: 128, 160, 240 ya da 320 px. Yer darsa küçülür. Verilmezse kabını doldurur. */
  width?: ImageWidth | undefined;
  /** `cover` kırpar, `contain` tamamını gösterir. */
  fit?: 'cover' | 'contain' | undefined;
  /** Kartın içinde `inner`, kart gibi tek başına `card`, ekranın kenarına dayanınca `none`. */
  corner?: 'none' | 'inner' | 'card' | undefined;
  /** Yüklenemezse görünen parça. Verilmezse açık lila zeminde alt metin yazar. */
  fallback?: ReactNode | undefined;
  /** Ekranın ilk görünen görseliyse `true`: tarayıcı onu beklemeden ister. */
  priority?: boolean | undefined;
  /** Görsel gelince çalışır. */
  onLoad?: (() => void) | undefined;
  /** Görsel gelmezse çalışır. */
  onError?: (() => void) | undefined;
}
