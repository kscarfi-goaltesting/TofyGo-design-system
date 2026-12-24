import { commonTexts, useControllableState, useMessages, type RadioGroupProps as CoreRadioGroupProps } from '@tofygo/core';
import { Choice, ChoiceBox } from '../internal/choice.tsx';
import { ChoiceList } from '../internal/choice-list.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell } from '../internal/field.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface RadioGroupProps extends CoreRadioGroupProps, NativeProps {}

export function RadioGroup({ options, value, defaultValue = null, onChange, orientation = 'vertical', size = 'md', disabled: off, readOnly, testID, style, ref, ...field }: RadioGroupProps) {
  const messages = useMessages(commonTexts);
  const disabled = useDisabled(off);
  const [picked, setPicked] = useControllableState<string | null>({ value, defaultValue, onChange: onChange && ((next) => next !== null && onChange(next)) });
  return (
    <FieldShell {...field} group="radiogroup" hug style={style}>
      <ChoiceList ref={ref} testID={testID} options={options} size={size} orientation={orientation} notYet={field.status === 'not-yet'}>
        {(option, index, inline) => {
          const checked = option.value === picked;
          const closed = disabled || option.disabled;
          return (
            <Choice
              key={option.value}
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
              sound={checked ? null : 'select'}
              onPress={() => setPicked(option.value)}
              control={<ChoiceBox kind="radio" checked={checked} size={size} status={field.status === 'not-yet' ? 'default' : field.status} disabled={closed} readOnly={readOnly} />}
            />
          );
        }}
      </ChoiceList>
    </FieldShell>
  );
}
