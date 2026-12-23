import type { FieldProps } from './shared.ts';

export const tagInputSizes = ['md', 'lg'] as const;
export type TagInputSize = (typeof tagInputSizes)[number];

/** Yazarak eklenen etiketler. Eklenen ve silinen duyurulur. @adult */
export interface TagInputProps extends FieldProps {
  value?: readonly string[] | undefined;
  defaultValue?: readonly string[] | undefined;
  onChange?: ((value: string[]) => void) | undefined;
  /** Yazarken önerilenler. */
  suggestions?: readonly string[] | undefined;
  /** En çok kaç etiket. */
  max?: number | undefined;
  placeholder?: string | undefined;
  size?: TagInputSize | undefined;
}
