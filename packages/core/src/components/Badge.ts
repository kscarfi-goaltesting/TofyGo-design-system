import type { IconData } from '@tofygo/icons';
import type { CommonProps, TextContent } from './shared.ts';

export const badgeSizes = ['sm', 'md'] as const;
export type BadgeSize = (typeof badgeSizes)[number];
export const badgeTones = ['neutral', 'primary', 'secondary', 'correct', 'not-yet', 'info', 'accent', 'critical', 'inverse'] as const;
export type BadgeTone = (typeof badgeTones)[number];

/** Kısa durum etiketi. Dokunulmaz. */
export interface BadgeProps extends CommonProps {
  /** Bir ya da iki kelime. */
  children: TextContent;
  /** Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur. */
  tone?: BadgeTone | undefined;
  /** `strong` dolu zemindir; bir ekranda bir tane yeter. */
  emphasis?: 'subtle' | 'strong' | undefined;
  /** `@tofygo/icons` içinden bir ikon: `icon={ListenIcon}`. */
  icon?: IconData | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: BadgeSize | undefined;
}
