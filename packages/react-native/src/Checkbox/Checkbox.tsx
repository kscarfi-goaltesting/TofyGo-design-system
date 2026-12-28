import { useRef, useState } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';
import { useControllableState, useFresh, type CheckboxProps as CoreCheckboxProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { moveFocus, useAnnounce } from '../internal/announce.ts';
import { Choice, ChoiceBox } from '../internal/choice.tsx';
import { useRowItem } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { FieldMessage, useStatusRules } from '../internal/field.tsx';
import { focusRing } from '../internal/focus-ring.tsx';
import { useFormProps } from '../internal/form-props.ts';
import { MovingGroup, Opening } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { useMergedRef } from '../internal/refs.ts';

export interface CheckboxProps extends CoreCheckboxProps, NativeProps {}

export function Checkbox({ label, hideLabel, description, checked, defaultChecked = false, onChange, indeterminate = false, size = 'md', disabled: off, testID, style, ref, ...given }: CheckboxProps) {
  const control = useRef<HostInstance>(null);
  const { status = 'default', message, shell, ...field } = useFormProps({ ...given, onChange }, () => moveFocus(control.current));
  const t = useTokens();
  const rowItem = useRowItem();
  const turn = useFresh(message);
  const shown = useRef(false);
  const disabled = useDisabled(off);
  const [focused, setFocused] = useState(false);
  const [on, setOn] = useControllableState({ value: checked, defaultValue: defaultChecked, onChange: field.onChange });
  useStatusRules(status, message);
  useAnnounce(message, shown);
  return (
    <MovingGroup>
      <View ref={shell} style={[rowItem, style]}>
        <Choice
          ref={useMergedRef(control, ref)}
          testID={testID}
          role="checkbox"
          checked={indeterminate ? 'mixed' : on}
          label={label}
          hideLabel={hideLabel}
          description={description}
          hint={message}
          size={size}
          disabled={disabled}
          onPress={() => setOn(!on)}
          onFocusChange={setFocused}
          ring={!message}
          control={<ChoiceBox checked={on} indeterminate={indeterminate} size={size} status={status} disabled={disabled} />}
        />
        <Opening of={message}>
          {/* Satır cümleyi ipucu olarak zaten söyler. */}
          {message && <FieldMessage aria-hidden message={message} status={status} turn={turn} lead={t.choice.box[size]} gap={t.choice.gap} />}
        </Opening>
        {/* Cümlesi olan satırda halka ikisini birlikte sarar: cümle halkanın altında kalmaz. */}
        {message && focused && <View aria-hidden style={[styles.ring, { marginHorizontal: -t.choice.bleed, borderRadius: t.choice.radius }, focusRing(t)]} />}
      </View>
    </MovingGroup>
  );
}

const styles = StyleSheet.create({ ring: { ...StyleSheet.absoluteFill, pointerEvents: 'none' } });
