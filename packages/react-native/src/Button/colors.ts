import type { ButtonVariant } from '@tofygo/core';
import type { Tokens } from '@tofygo/tokens/native';

/** Görünümün renkleri. IconButton da bunu okur. */
export const buttonColors = (t: Tokens, variant: ButtonVariant): { fill: string; pressed: string; text: string } => (variant === 'quiet' ? { fill: 'transparent', pressed: t.button.quiet.pressed, text: t.button.quiet.text } : t.button[variant]);
