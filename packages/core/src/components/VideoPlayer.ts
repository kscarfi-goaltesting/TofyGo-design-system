import type { HeadingLevel } from './Heading.ts';
import type { ImageSource, CommonProps, ContentLanguage } from './shared.ts';

export const videoPlayerSizes = ['md', 'full'] as const;
export type VideoPlayerSize = (typeof videoPlayerSizes)[number];

/** Tek dokunuşta atlanan süre, saniye. */
export const videoJump = 10;

/** Kısa anlatım videosu. Kendiliğinden başlamaz, altyazısı vardır. */
export interface VideoPlayerProps extends CommonProps {
  /** Neyi anlattığı: "How do ants carry food?" Görüntünün altında başlık olarak durur. */
  title: string;
  /** Yalnızca web'de etkilidir: başlığın sayfadaki sırası. Telefonda başlığın düzeyi yoktur. */
  level?: HeadingLevel | undefined;
  /** Videonun adresi. */
  source: string;
  /** Altyazı dosyaları (WebVTT). En az biri zorunludur. */
  captions: readonly { source: string; lang: ContentLanguage; label: string }[];
  /** Başlamadan önce görünen kare. */
  poster?: ImageSource | undefined;
  /** Video sonuna gelince çalışır. */
  onEnd?: (() => void) | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: VideoPlayerSize | undefined;
}
