import type { IconData } from '@ds/icons';
import type { ContentLanguage, ControlSize, FieldProps, ShapedProps } from './shared.ts';

export const textFieldKinds = ['text', 'email', 'phone', 'url'] as const;
export type TextFieldKind = (typeof textFieldKinds)[number];

/** Kısa yazı alanı. */
export interface TextFieldProps extends FieldProps, ShapedProps {
  /** Yazılan. Verilirse siz yönetirsiniz. */
  value?: string | undefined;
  /** İlk yazı. */
  defaultValue?: string | undefined;
  /** Her harfte yeni yazıyla çalışır. */
  onChange?: ((value: string) => void) | undefined;
  /** Alandan çıkınca, yazılanla çalışır. Uyarı yazarken değil burada gösterilir. */
  onBlur?: ((value: string) => void) | undefined;
  /** Klavyede Enter'a ya da "Bitti"ye basılınca. */
  onSubmit?: ((value: string) => void) | undefined;
  /** Örnek değer. Etiketin ya da kuralın yerine geçmez. */
  placeholder?: string | undefined;
  /** Doğru klavyeyi açar. */
  kind?: TextFieldKind | undefined;
  /** Kayıtlı bilgiyle doldurma: "email", "given-name". Çocuk ekranında verilmez. */
  autoComplete?: string | undefined;
  /** En çok harf sayısı. */
  maxLength?: number | undefined;
  /** Alanın başındaki ikon. */
  icon?: IconData | undefined;
  /** Değerin birimi: "words". */
  suffix?: string | undefined;
  /** Yazılacak dil. Yazım denetimi ve ekran okuyucu bunu kullanır. */
  lang?: ContentLanguage | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: ControlSize | undefined;
}
