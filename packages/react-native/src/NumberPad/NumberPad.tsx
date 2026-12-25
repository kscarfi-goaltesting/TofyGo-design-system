import type { ReactNode } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputInstance } from 'react-native';
import { NumberPadTexts, realLimit, useControllableState, useMessages, type NumberPadProps as CoreNumberPadProps, type NumberPadSize } from '@ds/core';
import { BackspaceIcon, CheckIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAnnounceChange } from '../internal/announce.ts';
import { useUpTo } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { bareInput, useFieldInput } from '../internal/field-input.ts';
import { FieldBox, FieldShell, useFieldLabel } from '../internal/field.tsx';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { usePill } from '../internal/pill.ts';
import { PressBox } from '../internal/press.tsx';

export interface NumberPadProps extends CoreNumberPadProps, Omit<NativeProps, 'ref'> {
  /** Yazı alanına ulaşır: `ref.current?.focus()`. */
  ref?: React.Ref<TextInputInstance> | undefined;
}

const rows = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
] as const;

export function NumberPad({ label, value, defaultValue = '', onChange, maxLength, onSubmit, size = 'md', disabled: off, testID, style, ref }: NumberPadProps) {
  const messages = useMessages(NumberPadTexts);
  const t = useTokens();
  const token = t.numberPad;
  const upTo = useUpTo(token.maxWidth[size]);
  const disabled = useDisabled(off);
  const [typed, setTyped] = useControllableState({ value, defaultValue, onChange });
  const input = useFieldInput({ ref, disabled });
  const write = (raw: string) => {
    const next = raw.replace(/\D/g, '').slice(0, realLimit(maxLength));
    if (next !== typed) setTyped(next);
  };
  const announceChange = useAnnounceChange(typed || messages.empty);
  const press = (raw: string) => {
    announceChange();
    write(raw);
  };
  const submit = () => void (typed && onSubmit?.(typed));
  const key = (digit: string) => (
    <Key key={digit} label={digit} size={size} inactive={disabled} onPress={() => press(typed + digit)}>
      <Text style={[token.type, { color: disabled ? token.disabled.text : token.text }]}>{digit}</Text>
    </Key>
  );
  const remove = (
    <Key label={messages.delete} size={size} inactive={disabled || !typed} onPress={() => press(typed.slice(0, -1))}>
      {(presses) => <Icon icon={BackspaceIcon} size="md" tone="inherit" playKey={presses} />}
    </Key>
  );
  const row = [styles.row, { gap: token.gap }];
  return (
    <FieldShell label={label} hug style={[upTo, style]}>
      <View style={{ gap: token.gap }}>
        <FieldBox size={size === 'lg' ? 'xl' : 'lg'} disabled={disabled} focused={input.focused} onPress={input.focus}>
          <TextInput
            {...input.props}
            {...useFieldLabel({ label })}
            testID={testID}
            // Telefonun kendi klavyesi açılmaz: tuşlar zaten ekranda. Bağlı klavyeden yine yazılır.
            showSoftInputOnFocus={false}
            inputMode="numeric"
            autoComplete="off"
            value={typed}
            onChangeText={write}
            onSubmitEditing={submit}
            style={[bareInput, styles.value, { fontFamily: token.type.fontFamily, fontSize: token.type.fontSize, color: input.color }]}
          />
        </FieldBox>
        {rows.map((digits) => (
          <View key={digits[0]} style={row}>
            {digits.map(key)}
          </View>
        ))}
        <View style={row}>
          {onSubmit ? remove : <View style={styles.key} />}
          {key('0')}
          {onSubmit ? (
            <Key label={messages.submit} look="submit" size={size} inactive={disabled || !typed} onPress={submit}>
              {(presses) => <Icon icon={CheckIcon} size="md" tone="inherit" playKey={presses} />}
            </Key>
          ) : (
            remove
          )}
        </View>
      </View>
    </FieldShell>
  );
}

interface KeyProps {
  label: string;
  look?: 'submit' | undefined;
  size: NumberPadSize;
  inactive: boolean;
  onPress: () => void;
  children: ReactNode | ((presses: number) => ReactNode);
}

function Key({ label, look, size, inactive, onPress, children }: KeyProps) {
  const token = useTokens().numberPad;
  const colors = look ? token.submit : token;
  const { radius } = usePill(undefined, token.key[size], token.radius[size]);
  return (
    <PressBox
      onPress={onPress}
      inactive={inactive}
      sound={look ? 'button' : 'tap'}
      haptic={look ? 'press' : 'tap'}
      pressedFill={colors.pressed}
      radius={radius}
      aria-label={label}
      style={[styles.key, { minHeight: token.key[size], backgroundColor: inactive ? token.disabled.fill : colors.fill }]}
    >
      {(presses) => <InkContext value={inactive ? token.disabled.text : colors.text}>{typeof children === 'function' ? children(presses) : children}</InkContext>}
    </PressBox>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  key: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  value: { textAlign: 'center' },
});
