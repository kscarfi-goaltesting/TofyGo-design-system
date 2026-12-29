import type { SkillSet } from '../logic/skill-progress.ts';
import type { Skill } from '../names/skills.ts';
import type { CommonProps } from './shared.ts';

export const skillProgressSizes = ['sm', 'md', 'lg', 'xl'] as const;
export type SkillProgressSize = (typeof skillProgressSizes)[number];

/** Dört beceri, dört parça. Sıra hiç değişmez: reading, listening, speaking, writing. */
export interface SkillProgressProps extends CommonProps {
  /** Biten beceriler: `{ reading: true }`. Dolan parça boşalmaz. */
  skills: SkillSet;
  /** Sıradaki beceri. Parçasının kenarı kesik çizilir, adı kalın yazılır. Verilmezse biri öne çıkmaz. */
  current?: Skill | undefined;
  /** 48, 96 ya da 160 px. `xl` ekran boyunun üçte biridir, en çok 400 px. */
  size?: SkillProgressSize | undefined;
  /** Şehrin adı. Ekran okuyucu "London: reading and listening done" der. */
  city?: string | undefined;
  /** Yeni şehre geçince değişir; amblem baştan başlar. */
  cityId?: string | number | undefined;
  /** Parçaların altına beceri adlarını yazar. */
  showLabels?: boolean | undefined;
}
