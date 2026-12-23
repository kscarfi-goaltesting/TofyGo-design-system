import type { CommonProps } from './shared.ts';

export const waveformSizes = ['md', 'lg'] as const;
export type WaveformSize = (typeof waveformSizes)[number];

/** Ses dalgası. Süstür, ekran okuyucudan gizlenir. */
export interface WaveformProps extends CommonProps {
  state?: 'idle' | 'playing' | 'listening' | undefined;
  /** Sesin yüksekliği, 0 ile 1 arası. `listening` iken çubuklar bununla uzar. */
  level?: number | undefined;
  /** 0 ile 1 arası: çalınan kısım dolu görünür. */
  progress?: number | undefined;
  size?: WaveformSize | undefined;
}
