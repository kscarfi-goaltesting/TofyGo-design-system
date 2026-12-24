import type { Store } from '../logic/machine.ts';
import type { CommonProps } from './shared.ts';

export const waveformSizes = ['md', 'lg'] as const;
export type WaveformSize = (typeof waveformSizes)[number];

/** Çubukların boyu, yüksekliğin payı. Ortası dolgun, kenarı kısa: bir kelimenin sesi gibi. */
export const waveformShapes = {
  md: [0.4, 0.65, 0.5, 0.85, 1, 0.75, 0.9, 0.55, 0.35],
  lg: [0.25, 0.45, 0.35, 0.65, 0.5, 0.85, 0.65, 1, 0.8, 0.95, 0.6, 0.75, 0.45, 0.6, 0.35, 0.5, 0.25],
} as const satisfies Record<WaveformSize, readonly number[]>;

/** Sesin yüksekliği, 0 ile 1 arası. Depo verilirse değer saniyede onlarca kez değişse de bileşen yenilenmez. */
export type SoundLevel = number | Pick<Store<number>, 'get' | 'subscribe'>;

/** Ses dalgası. Süstür, ekran okuyucudan gizlenir. */
export interface WaveformProps extends CommonProps {
  /** Sessiz, çalıyor ya da dinliyor. */
  state?: 'idle' | 'playing' | 'listening' | undefined;
  /** Sesin yüksekliği, 0 ile 1 arası ya da `useSpeech().level`. `listening` iken çubuklar bununla uzar. */
  level?: SoundLevel | undefined;
  /** 0 ile 1 arası: çalınan kısım dolu görünür. */
  progress?: number | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: WaveformSize | undefined;
  /** `inherit` bulunduğu yazının rengini alır. */
  tone?: 'default' | 'inherit' | undefined;
}
