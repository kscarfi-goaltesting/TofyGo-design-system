import { useId, useRef, useState, type InputHTMLAttributes } from 'react';
import { useControllableState, type SegmentedControlProps as CoreSegmentedControlProps } from '@ds/core';
import { Icon } from '../Icon/Icon.tsx';
import { useEffects } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell, useField } from '../internal/field.tsx';
import { useFormField } from '../internal/form-field.ts';
import { usePill } from '../internal/pill.ts';
import { segmentForms, useFit, wideSegmentForms } from '../internal/fit.ts';
import { Slide } from '../internal/slide.tsx';
import type { WebFieldProps, WebProps } from '../internal/web-props.ts';

export interface SegmentedControlProps extends CoreSegmentedControlProps, WebProps<HTMLDivElement>, WebFieldProps {}

interface SegmentProps extends InputHTMLAttributes<HTMLInputElement> {
  option: CoreSegmentedControlProps['options'][number];
  onChoose: () => void;
}

/** Bir parça: gerçek radyo düğmesi görünmez durur ve bütün parçayı kaplar. Klavye ve form davranışı tarayıcınındır. */
function Segment({ option, onChoose, ...input }: SegmentProps) {
  const effects = useEffects();
  const [picks, setPicks] = useState(0);
  const { checked, disabled } = input;
  return (
    <label className="ds-segmented-control__segment ds-press" data-selected={checked || undefined} data-disabled={disabled || undefined}>
      <input
        {...input}
        type="radio"
        className="ds-segmented-control__input"
        value={option.value}
        onChange={() => {
          setPicks((count) => count + 1);
          effects.sound('select');
          effects.haptic('tap');
          onChoose();
        }}
      />
      {option.icon && <Icon icon={option.icon} tone={disabled ? 'inherit' : checked ? 'primary' : 'soft'} playKey={picks} />}
      <span className="ds-segmented-control__text" lang={option.lang}>{option.label}</span>
    </label>
  );
}

export function SegmentedControl({ label, hideLabel, options, value: given, defaultValue, onChange, size = 'md', shape, fullWidth, disabled: off, name, form, required, testID, className, id, ref }: SegmentedControlProps) {
  const disabled = useDisabled(off);
  useAdultOnly('xs', size === 'xs');
  const group = useId();
  const { ids } = useField({ label, id });
  // Seçim hiç boş kalmaz: değer verilmezse açık olan ilk seçenek seçilidir.
  const [value, setValue, reset] = useControllableState({ value: given, defaultValue: defaultValue ?? options.find((option) => !option.disabled)?.value ?? '', onChange });
  const track = useRef<HTMLDivElement>(null);
  useFit(track, fullWidth ? wideSegmentForms : segmentForms);
  return (
    <FieldShell ids={ids} group label={label} hideLabel={hideLabel} className={cx('ds-segmented-control', className)}>
      <div
        ref={useFormField(reset, [track, ref])}
        id={ids.control}
        role="radiogroup"
        aria-labelledby={ids.label}
        aria-disabled={disabled || undefined}
        className={cx('ds-segmented-control__track', usePill(shape))}
        data-size={size}
        data-full-width={fullWidth || undefined}
        data-disabled={disabled || undefined}
        data-testid={testID}
      >
        <Slide at={value} className="ds-segmented-control__ground" />
        {options.map((option) => (
          <Segment
            key={option.value}
            option={option}
            name={name ?? group}
            form={form}
            required={required}
            checked={option.value === value}
            disabled={disabled || option.disabled}
            onChoose={() => setValue(option.value)}
          />
        ))}
      </div>
    </FieldShell>
  );
}
