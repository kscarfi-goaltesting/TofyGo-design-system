import { useRef } from 'react';
import type { HostInstance } from 'react-native';
import { commonTexts, useControllableState, useMessages, type RadioGroupProps as CoreRadioGroupProps } from '@ds/core';
import { moveFocus } from '../internal/announce.ts';
import { Choice, ChoiceBox } from '../internal/choice.tsx';
import { ChoiceList } from '../internal/choice-list.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface RadioGroupProps extends CoreRadioGroupProps, NativeProps {}

export function RadioGroup({ options, value, defaultValue = null, onChange, orientation = 'vertical', size = 'md', disabled: off, readOnly, testID, style, ref, ...given }: RadioGroupProps) {
  const first = useRef<HostInstance>(null);
  const field = useFormProps({ ...given, onChange }, () => moveFocus(first.current));
  const messages = useMessages(commonTexts);
  const disabled = useDisabled(off);
  const [picked, setPicked] = useControllableState<string | null>({ value, defaultValue, onChange: (next) => next !== null && field.onChange?.(next) });
  return (
    <FieldShell {...field} group="radiogroup" hug style={style}>
      <ChoiceList ref={ref} testID={testID} options={options} size={size} orientation={orientation} status={field.status}>
        {(option, index, inline) => {
          const checked = option.value === picked;
          const closed = disabled || option.disabled;
          return (
            <Choice
              key={option.value}
              ref={index === 0 ? first : undefined}
              role="radio"
              checked={checked}
              label={option.label}
              description={option.description}
              icon={option.icon}
              size={size}
              position={messages.position(index + 1, options.length)}
              disabled={closed}
              readOnly={readOnly}
              inline={inline}
              moment={checked ? null : 'select'}
              onPress={() => setPicked(option.value)}
              control={<ChoiceBox kind="radio" checked={checked} size={size} status={field.status === 'correct' ? 'correct' : 'default'} disabled={closed} readOnly={readOnly} />}
            />
          );
        }}
      </ChoiceList>
    </FieldShell>
  );
}
