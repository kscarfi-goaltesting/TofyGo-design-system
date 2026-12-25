import type { FieldProps, ShapedProps } from './shared.ts';

export const passwordFieldSizes = ['sm', 'md', 'lg'] as const;
export type PasswordFieldSize = (typeof passwordFieldSizes)[number];

/** Şifre alanı. Yapıştırma ve şifre yöneticisi engellenmez. @adult */
export interface PasswordFieldProps extends FieldProps, ShapedProps {
  /** Şimdiki değer. Verilirse siz yönetirsiniz. */
  value?: string | undefined;
  /** İlk değer. Sonrasını bileşen kendisi yönetir. */
  defaultValue?: string | undefined;
  /** Her harfte yeni yazıyla çalışır. */
  onChange?: ((value: string) => void) | undefined;
  /** Alandan çıkınca, yazılanla çalışır. Uyarı yazarken değil burada gösterilir. */
  onBlur?: ((value: string) => void) | undefined;
  /** Enter’a basılınca çalışır. */
  onSubmit?: ((value: string) => void) | undefined;
  /** Girişte `current`, yeni şifrede `new`: şifre yöneticisi doğru öneriyi yapar. */
  purpose?: 'current' | 'new' | undefined;
  /** Yeni şifrenin kuralları. Yazdıkça işaretlenir. */
  rules?: readonly { id: string; label: string; met: boolean }[] | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: PasswordFieldSize | undefined;
}
