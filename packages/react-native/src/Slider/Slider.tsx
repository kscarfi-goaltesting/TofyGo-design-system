import { formatNumber, useControllableState, useLocale, type SliderProps as CoreSliderProps } from '@tofygo/core';
import { useDisabled } from '../internal/disabled.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { SliderBox } from '../internal/slider.tsx';

export interface SliderProps extends CoreSliderProps, NativeProps {}

export function Slider({ value, defaultValue, onChange, onChangeEnd, min = 0, max = 100, step = 1, formatValue, size = 'md', disabled: off, ...rest }: SliderProps) {
  const disabled = useDisabled(off);
  const { locale } = useLocale();
  const [now, setNow] = useControllableState({ value, defaultValue: defaultValue ?? min, onChange });
  const format = formatValue ?? ((amount: number) => formatNumber(amount, locale));
  return (
    <SliderBox
      {...rest}
      values={[now]}
      onChange={([next]) => setNow(next!)}
      onChangeEnd={([next]) => onChangeEnd?.(next!)}
      limits={{ min, max, step }}
      format={format}
      text={format(now)}
      size={size}
      disabled={disabled}
    />
  );
}
