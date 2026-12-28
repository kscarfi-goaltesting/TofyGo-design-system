import { useRef } from 'react';
import { Platform, StyleSheet, Text, TextInput, type TextInputInstance, type TextStyle } from 'react-native';
import { realLimit, TextFieldTexts, useControllableState, useMessages, type TextareaProps as CoreTextareaProps } from '@ds/core';
import { useApp, useTokens } from '../AppProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import { useDisabled } from '../internal/disabled.ts';
import { useFieldInput, useRoomyInput } from '../internal/field-input.ts';
import { FieldBox, FieldShell, useFieldLabel } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useTextScale } from '../internal/text-scale.ts';

export interface TextareaProps extends CoreTextareaProps, Omit<NativeProps, 'ref'> {
  /** Yazı alanına ulaşır: `ref.current?.focus()`. */
  ref?: React.Ref<TextInputInstance> | undefined;
}

export function Textarea({ value, defaultValue = '', onChange, onBlur, placeholder, minRows, maxRows, maxLength: most, lang, size = 'md', disabled: off, readOnly, testID, style, ref, ...given }: TextareaProps) {
  const disabled = useDisabled(off);
  const maxLength = realLimit(most);
  const least = realLimit(minRows) ?? 3;
  const messages = useMessages(TextFieldTexts);
  const { audience } = useApp();
  const t = useTokens();
  const grown = useTextScale(t.textarea.type.lineHeight);
  const input = useFieldInput({ ref, disabled, readOnly });
  const field = useFormProps({ ...given, onChange }, input.focus);
  const roomyInput = useRoomyInput();
  const [text, setText] = useControllableState({ value, defaultValue, onChange: field.onChange });
  const left = maxLength === undefined ? undefined : messages.charactersLeft(Math.max(0, maxLength - text.length));
  const full = maxLength !== undefined && text.length >= maxLength;
  // Her harfte değil, yalnızca alan dolunca söylenir: yazılan harfin neden gelmediği anlaşılsın.
  useAnnounce(full ? left : undefined, useRef(false));
  const space = t.textarea.paddingBlock[size];
  const rows = (count: number) => count * t.textarea.type.lineHeight * grown + space * 2;
  return (
    <FieldShell {...field} style={style} aside={left !== undefined && <Text style={[t.type.helper, { color: t.text.soft }]}>{left}</Text>}>
      <FieldBox size={size} status={field.status} disabled={disabled} readOnly={readOnly} multiline focused={input.focused} onPress={input.focus}>
        <TextInput
          {...input.props}
          {...useFieldLabel({ ...field, readOnly }, left)}
          testID={testID}
          multiline
          value={text}
          onChangeText={setText}
          onBlur={() => {
            input.props.onBlur();
            onBlur?.(text);
          }}
          placeholder={placeholder}
          // Çocuk ekranında klavye eski yanıtları önermesin.
          autoComplete={audience === 'child' ? 'off' : undefined}
          maxLength={maxLength}
          accessibilityLanguage={lang}
          style={[roomyInput, styles.input, t.textarea.type, { color: input.color, minHeight: rows(least), maxHeight: rows(Math.max(least, realLimit(maxRows) ?? 8)), paddingVertical: space }]}
        />
      </FieldBox>
    </FieldShell>
  );
}

const styles = StyleSheet.create({
  input: {
    textAlignVertical: 'top',
    // iOS ve Android kutuyu yazıyla kendisi uzatır. Tarayıcıdaki önizleme bunu ancak söylenince yapar.
    ...(Platform.OS === 'web' && ({ fieldSizing: 'content' } as TextStyle)),
  },
});
