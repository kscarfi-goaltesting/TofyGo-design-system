import type { PawSkill, PawSkillSet } from '../logic/paw-progress.ts';
import type { CommonProps } from './shared.ts';

export const pawProgressSizes = ['sm', 'md', 'lg', 'xl'] as const;
export type PawProgressSize = (typeof pawProgressSizes)[number];

/** Dört beceri, dört parmak. Sıra hiç değişmez: reading, listening, speaking, writing. */
export interface PawProgressProps extends CommonProps {
  /** Biten beceriler: `{ reading: true }`. Dolan parmak boşalmaz. */
  skills: PawSkillSet;
  /** Sıradaki beceri. Parmağının kenarı kesik çizilir, adı kalın yazılır. Verilmezse biri öne çıkmaz. */
  current?: PawSkill | undefined;
  /** 48, 96, 160 ya da 280 px. */
  size?: PawProgressSize | undefined;
  /** Şehrin adı. Ekran okuyucu "London: reading and listening done" der. */
  city?: string | undefined;
  /** Yeni şehre geçince değişir; pati baştan başlar. */
  cityId?: string | number | undefined;
  /** Parmakların altına beceri adlarını yazar. */
  showLabels?: boolean | undefined;
}
