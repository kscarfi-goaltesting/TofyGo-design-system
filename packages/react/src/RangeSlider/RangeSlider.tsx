import { formatNumber, RangeSliderTexts, useControllableState, useLocale, useMessages, type RangeSliderProps as CoreRangeSliderProps } from '@tofygo/core';
import { useDisabled } from '../internal/disabled.ts';
import { SliderBox } from '../internal/slider.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface RangeSliderProps extends CoreRangeSliderProps, WebProps<HTMLDivElement>, Omit<WebFieldProps, 'required'> {}

export function RangeSlider({ startLabel, endLabel, value, defaultValue, onChange, onChangeEnd, min = 0, max = 100, step = 1, formatValue, size = 'md', disabled: off, ...rest }: RangeSliderProps) {
  const disabled = useDisabled(off);
  const { locale } = useLocale();
  const words = useMessages(RangeSliderTexts);
  const [now, setNow] = useControllableState<readonly [number, number]>({ value, defaultValue: defaultValue ?? [min, max], onChange: ([from, to]) => onChange?.([from, to]) });
  const format = formatValue ?? ((amount: number) => formatNumber(amount, locale));
  return (
    <SliderBox
      {...rest}
      names={[startLabel ?? words.start, endLabel ?? words.end]}
      values={now}
      onChange={([from, to]) => setNow([from!, to!])}
      onChangeEnd={([from, to]) => onChangeEnd?.([from!, to!])}
      limits={{ min, max, step }}
      format={format}
      text={words.value(format(now[0]), format(now[1]))}
      size={size}
      disabled={disabled}
    />
  );
}
