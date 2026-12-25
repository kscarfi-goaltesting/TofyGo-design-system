import type { ReactNode } from 'react';
import type { IconData } from '@ds/icons';
import type { CharacterMotion, CharacterPose } from '../names/character.ts';
import type { CommonProps } from './shared.ts';

export const emptyStateSizes = ['md', 'lg'] as const;
export type EmptyStateSize = (typeof emptyStateSizes)[number];

/** Henüz içerik yok. Eksik değil, başlangıçtır. */
export interface EmptyStateProps extends CommonProps {
  /** Bir cümle: "No stamps yet. Where first?" */
  title: string;
  /** Başlığın yetmediği yerde ikinci bir cümle. */
  description?: string | undefined;
  /** Bir sonraki adım. Bir buton. */
  action?: ReactNode | undefined;
  /** Boş damga yerinin içindeki ikon. Verilmezse amblem. */
  icon?: IconData | undefined;
  /** Yalnızca çocuk ekranında: ikonun yerine karakter. Bir hareket ya da bir poz; boş ekranda çoğu zaman `waiting`. */
  character?: CharacterMotion | CharacterPose | undefined;
  /** `lg` bütün ekran boşken. */
  size?: EmptyStateSize | undefined;
}
