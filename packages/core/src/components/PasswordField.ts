import type { FieldProps } from './shared.ts';

export const passwordFieldSizes = ['sm', 'md', 'lg'] as const;
export type PasswordFieldSize = (typeof passwordFieldSizes)[number];

/** Şifre alanı. Yapıştırma ve şifre yöneticisi engellenmez. @adult */
export interface PasswordFieldProps extends FieldProps {
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((value: string) => void) | undefined;
  onSubmit?: ((value: string) => void) | undefined;
  /** Girişte `current`, yeni şifrede `new`: şifre yöneticisi doğru öneriyi yapar. */
  purpose?: 'current' | 'new' | undefined;
  /** Yeni şifrenin kuralları. Yazdıkça işaretlenir. */
  rules?: readonly { id: string; label: string; met: boolean }[] | undefined;
  size?: PasswordFieldSize | undefined;
}
