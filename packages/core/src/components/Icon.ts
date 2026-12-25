import type { IconData } from '@ds/icons';
import type { CommonProps } from './shared.ts';

export const iconSizes = ['sm', 'md', 'lg'] as const;
export type IconSize = (typeof iconSizes)[number];
export const iconTones = ['default', 'soft', 'primary', 'correct', 'not-yet', 'danger', 'info', 'reward', 'inherit'] as const;
export type IconTone = (typeof iconTones)[number];

/** Solar Bold ve marka ikonları. */
export interface IconProps extends CommonProps {
  /** İkonun kendisi: `import { ListenIcon } from '@ds/icons'`. Yalnızca kullandığın ikon indirilir. */
  icon: IconData;
  /** 24, 32 ya da 48 px. 24'ten küçük ikon yoktur. */
  size?: IconSize | undefined;
  /** `inherit` yanındaki yazının rengini alır. */
  tone?: IconTone | undefined;
  /** İkon tek başına anlam taşıyorsa adı. Verilmezse ikon süstür ve ekran okuyucu onu atlar. */
  label?: string | undefined;
  /** Sürerken ikonun kendi hareketi döner. Örnek: ses çalarken dinleme dalgası. */
  playing?: boolean | undefined;
  /** Her değiştiğinde ikonun hareketi bir kez oynar, en çok 420 ms. */
  playKey?: string | number | undefined;
}
