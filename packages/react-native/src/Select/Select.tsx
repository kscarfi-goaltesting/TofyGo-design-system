import { use, useId, useRef, useState } from 'react';
import { StyleSheet, type HostInstance } from 'react-native';
import { SelectTexts, useControllableState, useMessages, warnOnce, useMoment, type SelectProps as CoreSelectProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { moveFocus } from '../internal/announce.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { OptionField, OptionList } from '../internal/option-list.tsx';
import { AnchoredLayer, PreviewContext } from '../internal/overlay.tsx';
import { useMergedRef } from '../internal/refs.ts';

export interface SelectProps extends CoreSelectProps, NativeProps {}

export function Select({ options, value, defaultValue = null, onChange, placeholder, size = 'md', shape, disabled: off, testID, style, ref, ...given }: SelectProps) {
  if (options.length > 50) warnOnce(`select:${given.label}`, `Select "${given.label}" ${options.length} seçenek taşıyor. 50'den uzun liste yazarak aranır: Combobox kullan.`);
  const disabled = useDisabled(off);
  const messages = useMessages(SelectTexts);
  const t = useTokens();
  const moment = useMoment();
  const preview = use(PreviewContext);
  const control = useRef<HostInstance>(null);
  const field = useFormProps({ ...given, onChange }, () => moveFocus(control.current));
  const [chosen, setChosen] = useControllableState<string | null>({ value, defaultValue, onChange: (next) => next !== null && field.onChange?.(next) });
  const listId = useId();
  const [isOpen, setOpen] = useState(preview);
  const [width, setWidth] = useState(0);
  const [chosenAt, setChosenAt] = useState<number>();
  const open = () => {
    moment('tap');
    setOpen(true);
  };
  return (
    <FieldShell {...field} style={style}>
      <OptionField
        {...field}
        ref={useMergedRef(control, ref)}
        testID={testID}
        disabled={disabled}
        option={options.find((option) => option.value === chosen)}
        placeholder={placeholder ?? messages.placeholder}
        size={size}
        shape={shape}
        open={isOpen}
        onOpen={open}
        controls={listId}
        onWidth={setWidth}
      />
      {!disabled && !field.readOnly && (
        <AnchoredLayer list startAt={chosenAt} anchor={{ ref: control, isOpen, onOpenChange: setOpen }} title={field.label} align="start" width={Math.max(width, t.optionList.minWidth)} style={preview && styles.preview}>
          <OptionList
            id={listId}
            label={field.label}
            options={options}
            value={chosen}
            size={size}
            onChoose={(next) => {
              setChosen(next);
              setOpen(false);
            }}
            onChosenLayout={({ nativeEvent }) => setChosenAt(nativeEvent.layout.y)}
          />
        </AnchoredLayer>
      )}
    </FieldShell>
  );
}

// Belge görünümünde liste kutunun altında, akışın içindedir.
const styles = StyleSheet.create({ preview: { width: '100%' } });
