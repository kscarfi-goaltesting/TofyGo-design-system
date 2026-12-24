import type { CommonProps } from './shared.ts';

export const taskStarsSizes = ['sm', 'md', 'lg'] as const;
export type TaskStarsSize = (typeof taskStarsSizes)[number];

/** Görevin yıldızları, bir ile dört arası. Boş yıldız açık liladır, eksik diye adlandırılmaz. */
export interface TaskStarsProps extends CommonProps {
  /** Dolu yıldız sayısı. */
  value: 1 | 2 | 3 | 4;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: TaskStarsSize | undefined;
  /** Yıldızlar sırayla yerine oturur. Yalnızca görev biterken. */
  animated?: boolean | undefined;
}
