import { useRef, useState, type Ref } from 'react';
import type { TextInputInstance, TextInputProps, TextStyle } from 'react-native';
import type { FieldProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { useMergedRef } from './refs.ts';

/**
 * Yazı girişinin çıplak hâli: kutuyu `FieldBox` çizer.
 * `padding`: Android kendi iç boşluğunu ekler. `outline`: tarayıcıdaki önizleme kendi halkasını çizmesin.
 */
export const bareInput: TextStyle = { flex: 1, minWidth: 0, padding: 0, outlineWidth: 0, outlineStyle: 'solid' };

/** Kutunun içindeki `TextInput` için ortak olanlar: odak, renkler, kapalı ve salt okunur hâl. */
export function useFieldInput({ ref, disabled, readOnly }: Pick<FieldProps, 'disabled' | 'readOnly'> & { ref?: Ref<TextInputInstance> | undefined }) {
  const t = useTokens();
  const input = useRef<TextInputInstance>(null);
  const [focused, setFocused] = useState(false);
  return {
    focused,
    /** Kutunun boş yerine basınca. */
    focus: () => input.current?.focus(),
    color: disabled ? t.field.disabledText : t.field.text,
    props: {
      ref: useMergedRef(input, ref),
      onFocus: () => setFocused(true),
      onBlur: () => setFocused(false),
      placeholderTextColor: t.field.placeholder,
      selectionColor: t.border.focus,
      readOnly: disabled || readOnly,
      'aria-disabled': disabled,
      underlineColorAndroid: 'transparent',
    } satisfies TextInputProps & { ref: Ref<TextInputInstance> },
  };
}
