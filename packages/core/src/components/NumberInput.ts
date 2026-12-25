import type { FieldProps, ShapedProps } from './shared.ts';

export const numberInputSizes = ['xs', 'sm', 'md', 'lg'] as const;
export type NumberInputSize = (typeof numberInputSizes)[number];

/** Sayı alanı, azalt ve artır butonlarıyla. @adult */
export interface NumberInputProps extends FieldProps, ShapedProps {
  /** Şimdiki sayı. Boş alan `null`. */
  value?: number | null | undefined;
  /** İlk sayı. */
  defaultValue?: number | null | undefined;
  /** Boşaltılınca `null` gelir. */
  onChange?: ((value: number | null) => void) | undefined;
  /** Kabul edilen en küçük değer. */
  min?: number | undefined;
  /** Kabul edilen en büyük değer. */
  max?: number | undefined;
  /** Butona her basışta değişen miktar. */
  step?: number | undefined;
  /** Sayının birimi: "minutes". */
  unit?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: NumberInputSize | undefined;
}
