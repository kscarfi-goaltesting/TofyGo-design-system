import type { FieldProps } from './shared.ts';

export const tagInputSizes = ['md', 'lg'] as const;
export type TagInputSize = (typeof tagInputSizes)[number];

/** Yazarak eklenen etiketler. Eklenen ve silinen duyurulur. @adult */
export interface TagInputProps extends FieldProps {
  /** Etiketler. Verilirse siz yönetirsiniz. */
  value?: readonly string[] | undefined;
  /** İlk etiketler. */
  defaultValue?: readonly string[] | undefined;
  /** Etiket eklenince ya da kaldırılınca bütün listeyle çalışır. */
  onChange?: ((value: string[]) => void) | undefined;
  /** Yazarken önerilenler. */
  suggestions?: readonly string[] | undefined;
  /** En çok kaç etiket. */
  max?: number | undefined;
  /** Boş alandaki örnek. Etiketin yerine geçmez. */
  placeholder?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: TagInputSize | undefined;
}
