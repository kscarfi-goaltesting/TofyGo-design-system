import type { IconData } from '@tofygo/icons';
import type { ContentLanguage, ControlSize, FieldProps } from './shared.ts';

export const textFieldKinds = ['text', 'email', 'phone', 'url'] as const;
export type TextFieldKind = (typeof textFieldKinds)[number];

/** Kısa yazı alanı. */
export interface TextFieldProps extends FieldProps {
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((value: string) => void) | undefined;
  /** Klavyede Enter'a ya da "Bitti"ye basılınca. */
  onSubmit?: ((value: string) => void) | undefined;
  /** Örnek değer. Etiketin ya da kuralın yerine geçmez. */
  placeholder?: string | undefined;
  /** Doğru klavyeyi açar. */
  kind?: TextFieldKind | undefined;
  /** Kayıtlı bilgiyle doldurma: "email", "given-name". Çocuk ekranında verilmez. */
  autoComplete?: string | undefined;
  maxLength?: number | undefined;
  icon?: IconData | undefined;
  /** Değerin birimi: "words". */
  suffix?: string | undefined;
  /** Yazılacak dil. Yazım denetimi ve ekran okuyucu bunu kullanır. */
  lang?: ContentLanguage | undefined;
  size?: ControlSize | undefined;
}
