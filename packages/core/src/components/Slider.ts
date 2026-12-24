import type { CommonProps } from './shared.ts';

export const sliderSizes = ['sm', 'md', 'lg'] as const;
export type SliderSize = (typeof sliderSizes)[number];

/** Aralıktan bir değer. Kesin sayı gerekiyorsa NumberInput kullanılır. */
export interface SliderProps extends CommonProps {
  /** Ayarın adı. */
  label: string;
  /** Şimdiki değer. Verilirse siz yönetirsiniz. */
  value?: number | undefined;
  /** İlk değer. Sonrasını bileşen kendisi yönetir. */
  defaultValue?: number | undefined;
  /** Topuz kayarken. */
  onChange?: ((value: number) => void) | undefined;
  /** Topuz bırakılınca bir kez. Kayıt burada yapılır. */
  onChangeEnd?: ((value: number) => void) | undefined;
  /** Kabul edilen en küçük değer. */
  min?: number | undefined;
  /** Kabul edilen en büyük değer. */
  max?: number | undefined;
  /** Bir adımda değişen miktar. */
  step?: number | undefined;
  /** Görünen ve okunan değer: `(v) => v + ' minutes'`. */
  formatValue?: ((value: number) => string) | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: SliderSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
