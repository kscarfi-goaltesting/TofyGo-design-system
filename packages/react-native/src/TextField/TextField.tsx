import { useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, type TextInputInstance, type TextInputProps } from 'react-native';
import { realLimit, TextFieldTexts, useControllableState, useMessages, type TextFieldKind, type TextFieldProps as CoreTextFieldProps } from '@ds/core';
import { Icon } from '../Icon/Icon.tsx';
import { useApp, useTokens } from '../AppProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import { useDisabled } from '../internal/disabled.ts';
import { useRoomyInput } from '../internal/field-input.ts';
import { FieldBox, FieldShell, useFieldLabel } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useMergedRef } from '../internal/refs.ts';

export interface TextFieldProps extends CoreTextFieldProps, Omit<NativeProps, 'ref'> {
  /** Yazı alanına ulaşır: `ref.current?.focus()`. */
  ref?: React.Ref<TextInputInstance> | undefined;
}

/** Doğru klavye ve doğru yazım davranışı. */
const kinds: Record<TextFieldKind, TextInputProps> = {
  text: { inputMode: 'text' },
  email: { inputMode: 'email', autoCapitalize: 'none', autoCorrect: false },
  phone: { inputMode: 'tel', autoCorrect: false },
  url: { inputMode: 'url', autoCapitalize: 'none', autoCorrect: false },
};

export function TextField({ value, defaultValue = '', onChange, onBlur, onSubmit, placeholder, kind = 'text', autoComplete, maxLength: most, icon, suffix, lang, size = 'md', shape, disabled: off, readOnly, testID, style, ref, ...given }: TextFieldProps) {
  const disabled = useDisabled(off);
  const maxLength = realLimit(most);
  const messages = useMessages(TextFieldTexts);
  const { audience } = useApp();
  const t = useTokens();
  const input = useRef<TextInputInstance>(null);
  const field = useFormProps({ ...given, onChange }, () => input.current?.focus());
  const [focused, setFocused] = useState(false);
  const [text, setText] = useControllableState({ value, defaultValue, onChange: field.onChange });
  const left = maxLength === undefined ? undefined : messages.charactersLeft(Math.max(0, maxLength - text.length));
  // Her harfte değil, yalnızca alan dolunca söylenir: yazılan harfin neden gelmediği anlaşılsın.
  useAnnounce(maxLength !== undefined && text.length >= maxLength ? left : undefined, useRef(false));
  const { fontFamily, fontSize } = t.field.type[size];
  const roomyInput = useRoomyInput();
  return (
    <FieldShell {...field} style={style} aside={left !== undefined && <Text style={[t.type.helper, { color: t.text.soft }]}>{left}</Text>}>
      <FieldBox size={size} shape={shape} status={field.status} disabled={disabled} readOnly={readOnly} focused={focused} onPress={() => input.current?.focus()}>
        {icon && <Icon icon={icon} tone={disabled ? 'inherit' : 'soft'} />}
        <TextInput
          {...kinds[kind]}
          {...useFieldLabel({ ...field, readOnly }, [suffix, left].filter(Boolean).join(' '))}
          ref={useMergedRef(input, ref)}
          testID={testID}
          value={text}
          onChangeText={setText}
          onSubmitEditing={() => onSubmit?.(text)}
          enterKeyHint={onSubmit && 'done'}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            onBlur?.(text);
          }}
          placeholder={placeholder}
          placeholderTextColor={disabled ? t.field.disabledText : t.field.placeholder}
          selectionColor={t.border.focus}
          // Çocuk ekranında klavye eski yanıtları önermesin.
          autoComplete={(autoComplete ?? (audience === 'child' ? 'off' : undefined)) as TextInputProps['autoComplete']}
          maxLength={maxLength}
          readOnly={disabled || readOnly}
          aria-disabled={disabled}
          accessibilityLanguage={lang}
          underlineColorAndroid="transparent"
          // Satır yüksekliği verilmez: iOS tek satırlık girişte yazıyı aşağı iter.
          style={[roomyInput, { fontFamily, fontSize, color: disabled ? t.field.disabledText : t.field.text }]}
        />
        {suffix && (
          // Birim yazıldığı kadar yer alır, daralan giriştir. Yalnızca kutunun yarısını aşan birim alt satıra iner.
          <Text style={[t.field.type[size], styles.suffix, { color: disabled ? t.field.disabledText : t.text.soft }]} aria-hidden>
            {suffix}
          </Text>
        )}
      </FieldBox>
    </FieldShell>
  );
}

const styles = StyleSheet.create({ suffix: { flexShrink: 0, maxWidth: '50%' } });
