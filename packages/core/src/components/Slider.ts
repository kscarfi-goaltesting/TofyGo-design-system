import type { CommonProps } from './shared.ts';

export const sliderSizes = ['sm', 'md', 'lg'] as const;
export type SliderSize = (typeof sliderSizes)[number];

/** Aralıktan bir değer. Kesin sayı gerekiyorsa NumberInput kullanılır. */
export interface SliderProps extends CommonProps {
  /** Neyin ayarlandığı: "Daily goal". Çizginin üstünde yazar. */
  label: string;
  /** Şimdiki değer. Verilirse siz yönetirsiniz. */
  value?: number | undefined;
  /** İlk değer. Sonrasını bileşen kendisi yönetir. */
  defaultValue?: number | undefined;
  /** Topuz kayarken. */
  onChange?: ((value: number) => void) | undefined;
  /** Topuz bırakılınca bir kez. Kayıt burada yapılır. */
  onChangeEnd?: ((value: number) => void) | undefined;
  /**
   * Kabul edilen en küçük değer.
   * @default 0
   */
  min?: number | undefined;
  /**
   * Kabul edilen en büyük değer. Adıma denk gelmezse son tam adımda durulur.
   * @default 100
   */
  max?: number | undefined;
  /**
   * Bir adımda değişen miktar.
   * @default 1
   */
  step?: number | undefined;
  /** Görünen ve okunan değer: `(v) => v + ' minutes'`. */
  formatValue?: ((value: number) => string) | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: SliderSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
