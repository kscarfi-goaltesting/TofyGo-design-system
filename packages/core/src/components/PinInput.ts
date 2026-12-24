import type { FieldProps } from './shared.ts';

export const pinInputSizes = ['lg', 'xl'] as const;
export type PinInputSize = (typeof pinInputSizes)[number];

/** Sınıf ya da ebeveyn kodu. Tek gerçek alandır: kod yapıştırılabilir. */
export interface PinInputProps extends FieldProps {
  /** Kaç karakter. Verilmezse 4. */
  length?: 4 | 5 | 6 | undefined;
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((value: string) => void) | undefined;
  /** Son karakter yazılınca bir kez. */
  onComplete?: ((value: string) => void) | undefined;
  /** `letters` sınıf kodlarında harf ve rakam kabul eder. */
  kind?: 'digits' | 'letters' | undefined;
  /** Karakterleri gizler. */
  secret?: boolean | undefined;
  size?: PinInputSize | undefined;
}
