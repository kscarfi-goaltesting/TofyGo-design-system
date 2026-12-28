import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputInstance } from 'react-native';
import { NumberInputTexts, useLocale, useMessages, useNumberInput, type NumberInputProps as CoreNumberInputProps } from '@ds/core';
import { MinusIcon, PlusIcon } from '@ds/icons';
import { useTokens } from '../AppProvider/context.ts';
import { useAnnounceChange } from '../internal/announce.ts';
import { restOfRow } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { bareInput, useFieldInput } from '../internal/field-input.ts';
import { FieldAction } from '../internal/field-action.tsx';
import { FieldBox, FieldShell, useFieldLabel } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useTextScale } from '../internal/text-scale.ts';

export interface NumberInputProps extends CoreNumberInputProps, Omit<NativeProps, 'ref'> {
  /** Yazı alanına ulaşır: `ref.current?.focus()`. */
  ref?: React.Ref<TextInputInstance> | undefined;
}

export function NumberInput({ value, defaultValue, onChange, min: least, max: most, step: by, unit, size = 'md', shape, disabled: off, readOnly, testID, style, ref, ...given }: NumberInputProps) {
  const messages = useMessages(NumberInputTexts);
  const { locale } = useLocale();
  const t = useTokens();
  const disabled = useDisabled(off);
  const input = useFieldInput({ ref, disabled, readOnly });
  const field = useFormProps({ ...given, onChange }, input.focus);
  const number = useNumberInput({ value, defaultValue, onChange: field.onChange, min: least, max: most, step: by, locale });
  const { min, max, step } = number;
  const [corrected, setCorrected] = useState(false);
  const written = (part: number) => part.toLocaleString(locale);
  const range = min !== undefined && max !== undefined ? messages.between(written(min), written(max)) : min !== undefined ? messages.atLeast(written(min)) : max !== undefined ? messages.atMost(written(max)) : undefined;
  // Sınırın dışında yazılan sayı kendiliğinden değişir. Neden değiştiğini alan söyler.
  const note = field.message ?? (corrected ? range : undefined);
  const closed = disabled || readOnly;
  const announceChange = useAnnounceChange(unit ? `${number.text} ${unit}` : number.text);
  const type = t.field.type[size];
  const grown = useTextScale(type.fontSize);
  const label = useFieldLabel({ ...field, message: note, readOnly }, unit);
  const action = (at: 'start' | 'end') => {
    const [icon, name, change, can] = at === 'start' ? [MinusIcon, messages.decrease, number.decrease, number.canDecrease] : [PlusIcon, messages.increase, number.increase, number.canIncrease];
    return (
      <FieldAction
        icon={icon}
        label={name(field.label)}
        onPress={() => {
          setCorrected(false);
          announceChange();
          change();
        }}
        size={size}
        look="step"
        at={at}
        inactive={closed || !can}
      />
    );
  };
  return (
    <FieldShell {...field} hug message={note} style={style}>
      <View style={{ width: t.numberInput.maxWidth * grown, maxWidth: '100%' }}>
        <FieldBox size={size} shape={shape} status={field.status} disabled={disabled} readOnly={readOnly} focused={input.focused} onPress={input.focus}>
          {action('start')}
          <View style={[styles.value, { gap: t.numberInput.gap }]}>
            <View style={styles.size}>
              {/* Giriş yazdığı sayı kadar yer tutar: görünmeyen aynı yazı genişliği verir. */}
              <Text style={[type, styles.number, styles.ghost, { paddingHorizontal: t.lineWidth.control }]} aria-hidden numberOfLines={1}>
                {number.text || '0'}
              </Text>
              <TextInput
                {...input.props}
                {...label}
                testID={testID}
                inputMode={step === undefined || Number.isInteger(step) ? 'numeric' : 'decimal'}
                value={number.text}
                onChangeText={(text) => {
                  setCorrected(false);
                  number.write(text);
                }}
                onBlur={() => {
                  input.props.onBlur();
                  if (number.commit()) setCorrected(true);
                }}
                onSubmitEditing={() => setCorrected(number.commit())}
                enterKeyHint="done"
                style={[bareInput, StyleSheet.absoluteFill, styles.number, { fontFamily: type.fontFamily, fontSize: type.fontSize, color: input.color }]}
              />
            </View>
            {unit && (
              <Text style={[type, styles.unit, { color: disabled ? t.text.disabled : t.text.soft }]} aria-hidden>
                {unit}
              </Text>
            )}
          </View>
          {action('end')}
        </FieldBox>
      </View>
    </FieldShell>
  );
}

const styles = StyleSheet.create({
  // Sayı hiç kesilmez; ikisi yan yana sığmazsa birim alt satıra iner.
  value: { ...restOfRow, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' },
  size: { maxWidth: '100%', justifyContent: 'center' },
  unit: { maxWidth: '100%' },
  number: { textAlign: 'center', fontVariant: ['tabular-nums'] },
  // İmleç son rakamın sağına sığsın.
  ghost: { opacity: 0 },
});
