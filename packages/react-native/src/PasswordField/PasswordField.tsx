import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { PasswordFieldTexts, useControllableState, useMessages, type PasswordFieldProps as CorePasswordFieldProps } from '@ds/core';
import { CheckCircleIcon, EyeIcon, EyeOffIcon } from '@ds/icons';
import { useTokens } from '../AppProvider/context.ts';
import { announce } from '../internal/announce.ts';
import { RowContext, useWideItem } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { useFieldInput, useRoomyInput } from '../internal/field-input.ts';
import { FieldAction } from '../internal/field-action.tsx';
import { FieldBox, FieldShell, useFieldLabel } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import { Mark } from '../internal/Mark.tsx';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface PasswordFieldProps extends CorePasswordFieldProps, Omit<NativeProps, 'ref'> {
  /** Yazı alanına ulaşır: `ref.current?.focus()`. */
  ref?: React.Ref<TextInputInstance> | undefined;
}

export function PasswordField({ value, defaultValue = '', onChange, onBlur, onSubmit, purpose = 'current', rules, size = 'md', shape, disabled: off, readOnly, testID, style, ref, ...given }: PasswordFieldProps) {
  const messages = useMessages(PasswordFieldTexts);
  const t = useTokens();
  const token = t.passwordField;
  const wideItem = useWideItem();
  const disabled = useDisabled(off);
  const input = useFieldInput({ ref, disabled, readOnly });
  const field = useFormProps({ ...given, onChange }, input.focus);
  const [text, setText] = useControllableState({ value, defaultValue, onChange: field.onChange });
  const [shown, setShown] = useState(false);
  const roomyInput = useRoomyInput();
  const { fontFamily, fontSize } = t.field.type[size];
  return (
    <View style={[{ gap: t.field.gap }, wideItem, style]}>
      {/* Yeri dıştaki kutu alır: alan onun içinde bir daha yer istemez. */}
      <RowContext value={false}>
        <FieldShell {...field}>
          <FieldBox size={size} shape={shape} status={field.status} disabled={disabled} readOnly={readOnly} focused={input.focused} onPress={input.focus}>
            <TextInput
              {...input.props}
              {...useFieldLabel({ ...field, readOnly }, rules?.map((rule) => `${rule.label}, ${rule.met ? messages.ruleMet : messages.ruleNotMet}.`).join(' '))}
              testID={testID}
              secureTextEntry={!shown}
              // Şifre yöneticisi eski şifreyi doldurur ya da yenisini önerir. Yapıştırma engellenmez.
              autoComplete={purpose === 'new' ? 'new-password' : 'current-password'}
              autoCapitalize="none"
              autoCorrect={false}
              value={text}
              onChangeText={setText}
              onBlur={() => {
                input.props.onBlur();
                onBlur?.(text);
              }}
              onSubmitEditing={() => onSubmit?.(text)}
              enterKeyHint={onSubmit && 'done'}
              style={[roomyInput, { fontFamily, fontSize, color: input.color }]}
            />
            <FieldAction
              icon={shown ? EyeOffIcon : EyeIcon}
              label={shown ? messages.hide : messages.show}
              onPress={() => {
                setShown(!shown);
                announce(shown ? messages.hidden : messages.shown);
              }}
              size={size}
              inactive={disabled}
            />
          </FieldBox>
        </FieldShell>
      </RowContext>
      {rules && (
        <View style={{ gap: token.ruleGap }}>
          {rules.map((rule) => (
            <View key={rule.id} accessible aria-label={`${rule.label}, ${rule.met ? messages.ruleMet : messages.ruleNotMet}`} style={[styles.rule, { gap: t.field.gap }]}>
              <View style={styles.mark}>
                {/* Boş yuvarlak kural sağlanınca onayla kapanır. */}
                <Animated.View
                  style={[
                    styles.ring,
                    { width: token.ring, height: token.ring, borderRadius: token.ring / 2, borderWidth: t.lineWidth.control, borderColor: token.ringBorder, opacity: rule.met ? t.opacity.hidden : 1 },
                    transition(t.motion.fade, 'opacity'),
                  ]}
                />
                <Mark icon={CheckCircleIcon} visible={rule.met} tone="correct" />
              </View>
              <Text style={[t.type.helper, styles.text, { color: rule.met ? t.text.default : t.text.soft }]}>{rule.label}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  rule: { flexDirection: 'row', alignItems: 'center' },
  mark: { alignItems: 'center', justifyContent: 'center' },
  ring: { position: 'absolute' },
  text: { flexShrink: 1 },
});
