import { clampNumber, formatNumber, useControllableState, useLocale, sliderLimits, type SliderProps as CoreSliderProps } from '@tofygo/core';
import { useDisabled } from '../internal/disabled.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { SliderBox } from '../internal/slider.tsx';

export interface SliderProps extends CoreSliderProps, NativeProps {}

export function Slider({ value, defaultValue, onChange, onChangeEnd, min, max, step, formatValue, size = 'md', disabled: off, ...rest }: SliderProps) {
  const disabled = useDisabled(off);
  const { locale } = useLocale();
  const limits = sliderLimits({ min, max, step });
  const [held, setNow] = useControllableState({ value, defaultValue: defaultValue ?? limits.min, onChange });
  const now = clampNumber(held, limits);
  const format = formatValue ?? ((amount: number) => formatNumber(amount, locale));
  return (
    <SliderBox
      {...rest}
      values={[now]}
      onChange={([next]) => setNow(next!)}
      onChangeEnd={([next]) => onChangeEnd?.(next!)}
      limits={limits}
      format={format}
      text={format(now)}
      size={size}
      disabled={disabled}
    />
  );
}
