import type { SliderSize } from './Slider.ts';
import type { CommonProps } from './shared.ts';

/** İki ucu seçilen aralık. Topuzlar birbirini geçmez. @adult */
export interface RangeSliderProps extends CommonProps {
  label: string;
  /** Baştaki topuzun adı: "From". */
  startLabel?: string | undefined;
  /** Sondaki topuzun adı: "To". */
  endLabel?: string | undefined;
  value?: readonly [number, number] | undefined;
  defaultValue?: readonly [number, number] | undefined;
  onChange?: ((value: [number, number]) => void) | undefined;
  onChangeEnd?: ((value: [number, number]) => void) | undefined;
  min?: number | undefined;
  max?: number | undefined;
  step?: number | undefined;
  formatValue?: ((value: number) => string) | undefined;
  size?: SliderSize | undefined;
  disabled?: boolean | undefined;
}
