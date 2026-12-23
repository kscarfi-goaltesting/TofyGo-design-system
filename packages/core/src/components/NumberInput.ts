import type { FieldProps } from './shared.ts';

export const numberInputSizes = ['xs', 'sm', 'md', 'lg'] as const;
export type NumberInputSize = (typeof numberInputSizes)[number];

/** Sayı alanı, azalt ve artır butonlarıyla. @adult */
export interface NumberInputProps extends FieldProps {
  value?: number | null | undefined;
  defaultValue?: number | null | undefined;
  /** Boşaltılınca `null` gelir. */
  onChange?: ((value: number | null) => void) | undefined;
  min?: number | undefined;
  max?: number | undefined;
  /** Butona her basışta değişen miktar. */
  step?: number | undefined;
  /** Sayının birimi: "minutes". */
  unit?: string | undefined;
  size?: NumberInputSize | undefined;
}
