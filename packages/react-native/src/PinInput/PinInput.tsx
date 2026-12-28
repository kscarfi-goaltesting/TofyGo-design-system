import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { PinInputTexts, useMessages, usePinInput, type PinInputProps as CorePinInputProps } from '@ds/core';
import { useApp, useTokens } from '../AppProvider/context.ts';
import { useDisabled } from '../internal/disabled.ts';
import { bareInput, useFieldInput } from '../internal/field-input.ts';
import { FieldShell, statusBorder, useFieldLabel } from '../internal/field.tsx';
import { focusRing } from '../internal/focus-ring.tsx';
import { useFormProps } from '../internal/form-props.ts';
import { animate, fade, settleFrom } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { usePill } from '../internal/pill.ts';

export interface PinInputProps extends CorePinInputProps, Omit<NativeProps, 'ref'> {
  /** Yazı alanına ulaşır: `ref.current?.focus()`. */
  ref?: React.Ref<TextInputInstance> | undefined;
}

/** Tek gerçek giriş kutuların üstünde durur, yazısı saydamdır. `opacity: 0` olsaydı iOS onu okumazdı. */
export function PinInput({ length = 4, value, defaultValue, onChange, onComplete, kind = 'digits', secret, size = 'lg', shape, disabled: off, readOnly, testID, style, ref, ...given }: PinInputProps) {
  const messages = useMessages(PinInputTexts);
  const { audience } = useApp();
  const t = useTokens();
  const token = t.pinInput;
  const disabled = useDisabled(off);
  const input = useFieldInput({ ref, disabled, readOnly });
  const field = useFormProps({ ...given, onChange }, input.focus);
  const pin = usePinInput({ length, value, defaultValue, onChange: field.onChange, onComplete, kind });
  // Kutularda imleç yoktur: dokunulan yer neresi olursa olsun yazı sona eklenir. Seçilen aralık kalır, üstüne yeni kod yapıştırılır.
  const end = pin.value.length;
  const [range, setRange] = useState({ start: end, end });
  const [width, line] = [token.width[size], t.lineWidth.control];
  const height = token.height[size];
  const { radius } = usePill(shape, Math.min(width, height), token.radius[size]);
  const border = disabled ? t.field.disabledBorder : statusBorder(t, field.status);
  const cell = {
    maxWidth: width,
    minHeight: height,
    borderWidth: line,
    borderColor: border,
    borderRadius: radius,
    backgroundColor: disabled ? t.field.disabledFill : readOnly ? t.field.readOnlyFill : t.field.fill,
  };
  return (
    <FieldShell {...field} hug style={style}>
      <View style={[styles.row, { gap: token.gap, width: length * width + (length - 1) * token.gap }]}>
        {pin.cells.map((character, index) => (
          <View key={index} style={[styles.cell, cell, input.focused && index === pin.active && focusRing(t)]} aria-hidden>
            {character !== null && (
              // Yazılan karakter kutusuna oturur. Alan dolu açıldıysa hareket oynamaz.
              <Animated.View key={character} style={input.focused && animate([settleFrom(t.scale.mark), t.motion.check], [fade, t.motion.fade])}>
                {secret ? (
                  <View style={{ width: token.dot, height: token.dot, borderRadius: token.dot / 2, backgroundColor: input.color }} />
                ) : (
                  <Text style={[token.type, { color: input.color }]}>{character}</Text>
                )}
              </Animated.View>
            )}
          </View>
        ))}
        <TextInput
          {...input.props}
          {...useFieldLabel({ ...field, readOnly }, messages[kind](length))}
          testID={testID}
          inputMode={kind === 'digits' ? 'numeric' : 'text'}
          // Telefon mesajla gelen kodu yalnızca yetişkine önerir.
          autoComplete={audience === 'adult' && kind === 'digits' ? 'one-time-code' : 'off'}
          autoCapitalize="characters"
          autoCorrect={false}
          secureTextEntry={secret}
          value={pin.value}
          onChangeText={(text) => {
            setRange({ start: end, end });
            pin.write(text);
          }}
          // Kod son karakterle birlikte `onComplete` ile gider. Tarayıcıda çalışan uygulamada Enter formu sayfayla birlikte yenilerdi.
          onSubmitEditing={() => {}}
          selection={range.start === range.end ? { start: end, end } : range}
          onSelectionChange={({ nativeEvent }) => setRange(nativeEvent.selection)}
          caretHidden
          selectionColor="transparent"
          // `transparent` Android'de "renk verilmedi" demektir, yazı siyah çıkar.
          style={[bareInput, StyleSheet.absoluteFill, { fontSize: token.type.fontSize, color: `${t.field.text}00` }]}
        />
      </View>
    </FieldShell>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', maxWidth: '100%' },
  cell: { flex: 1, minWidth: 0, alignItems: 'center', justifyContent: 'center' },
});
