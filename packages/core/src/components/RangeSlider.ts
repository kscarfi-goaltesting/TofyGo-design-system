import type { SliderSize } from './Slider.ts';
import type { CommonProps } from './shared.ts';

/** İki ucu seçilen aralık. Topuzlar birbirini geçmez. @adult */
export interface RangeSliderProps extends CommonProps {
  /** Neyin aralığı: "Ages". Çizginin üstünde yazar. */
  label: string;
  /** Baştaki topuzun adı: "From". */
  startLabel?: string | undefined;
  /** Sondaki topuzun adı: "To". */
  endLabel?: string | undefined;
  /** İki ucun değeri: `[10, 20]`. */
  value?: readonly [number, number] | undefined;
  /** İki ucun ilk değeri. */
  defaultValue?: readonly [number, number] | undefined;
  /** Sürüklerken iki ucun değeriyle çalışır. */
  onChange?: ((value: [number, number]) => void) | undefined;
  /** Parmak kalkınca bir kez çalışır. */
  onChangeEnd?: ((value: [number, number]) => void) | undefined;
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
  /** Değeri okunur yazar: `20 min`. Ekran okuyucu da bunu söyler. */
  formatValue?: ((value: number) => string) | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: SliderSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
