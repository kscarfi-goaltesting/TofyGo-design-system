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
  tone?: BadgeTone | undefined;
  /** `strong` dolu zemindir; bir ekranda bir tane yeter. */
  emphasis?: 'subtle' | 'strong' | undefined;
  icon?: IconData | undefined;
  size?: BadgeSize | undefined;
}
