import type { CommonProps } from './shared.ts';

export const sliderSizes = ['sm', 'md', 'lg'] as const;
export type SliderSize = (typeof sliderSizes)[number];

/** Aralıktan bir değer. Kesin sayı gerekiyorsa NumberInput kullanılır. */
export interface SliderProps extends CommonProps {
  label: string;
  value?: number | undefined;
  defaultValue?: number | undefined;
  /** Topuz kayarken. */
  onChange?: ((value: number) => void) | undefined;
  /** Topuz bırakılınca bir kez. Kayıt burada yapılır. */
  onChangeEnd?: ((value: number) => void) | undefined;
  min?: number | undefined;
  max?: number | undefined;
  step?: number | undefined;
  /** Görünen ve okunan değer: `(v) => v + ' minutes'`. */
  formatValue?: ((value: number) => string) | undefined;
  size?: SliderSize | undefined;
  disabled?: boolean | undefined;
}
