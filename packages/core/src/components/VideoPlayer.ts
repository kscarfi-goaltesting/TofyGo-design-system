import type { ImageSource, CommonProps, ContentLanguage } from './shared.ts';

export const videoPlayerSizes = ['md', 'full'] as const;
export type VideoPlayerSize = (typeof videoPlayerSizes)[number];

/** Kısa anlatım videosu. Kendiliğinden başlamaz, altyazısı vardır. */
export interface VideoPlayerProps extends CommonProps {
  title: string;
  /** Videonun adresi. */
  source: string;
  /** Altyazı dosyaları (WebVTT). En az biri zorunludur. */
  captions: readonly { source: string; lang: ContentLanguage; label: string }[];
  /** Başlamadan önce görünen kare. */
  poster?: ImageSource | undefined;
  onEnd?: (() => void) | undefined;
  size?: VideoPlayerSize | undefined;
}
