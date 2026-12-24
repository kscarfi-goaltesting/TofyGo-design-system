import { formatNumber, useControllableState, useLocale, type SliderProps as CoreSliderProps } from '@tofygo/core';
import { useDisabled } from '../internal/disabled.ts';
import { SliderBox } from '../internal/slider.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface SliderProps extends CoreSliderProps, WebProps<HTMLDivElement>, Omit<WebFieldProps, 'required'> {}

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
