import type { AudioSource, CommonProps } from './shared.ts';

export const audioPlayerSizes = ['md', 'lg'] as const;
export type AudioPlayerSize = (typeof audioPlayerSizes)[number];

/** Uzun ses ve hikâye. Tek kelime için AudioButton kullanılır. */
export interface AudioPlayerProps extends CommonProps {
  title: string;
  source: AudioSource;
  /** Sesin yazılı hâli. Ekranda açılıp okunur; duymayan çocuk için zorunludur. */
  transcript: string;
  /** Seçilebilen hızlar. */
  speeds?: readonly number[] | undefined;
  onEnd?: (() => void) | undefined;
  size?: AudioPlayerSize | undefined;
}
