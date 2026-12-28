import { useRef, useState, type Ref } from 'react';
import type { TextInputInstance, TextInputProps, TextStyle } from 'react-native';
import type { FieldProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { restOfRow } from './container.tsx';
import { useMergedRef } from './refs.ts';

/**
 * Yazı girişinin çıplak hâli: kutuyu `FieldBox` çizer.
 * `padding`: Android kendi iç boşluğunu ekler. `outline`: tarayıcıdaki önizleme kendi halkasını çizmesin.
 */
export const bareInput: TextStyle = { flex: 1, minWidth: 0, padding: 0, outlineWidth: 0, outlineStyle: 'solid' };

/**
 * Yazılan kutunun kendi eni vardır: web'de tarayıcı verir, telefonda yoktur. Kabın eni içindekinden geliyorsa kutu etiketi
 * kadar daralırdı. Geniş kutuda giriş kalan yeri alır, dar kutuda daralır; `flex: 1` burada daraltmaz.
 */
export const useRoomyInput = (): TextStyle => ({ ...bareInput, flex: undefined, ...restOfRow, flexBasis: useTokens().optionList.minWidth });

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
      // Boş kapalı alan da dolusu kadar soluktur.
      placeholderTextColor: disabled ? t.field.disabledText : t.field.placeholder,
      selectionColor: t.border.focus,
      readOnly: disabled || readOnly,
      'aria-disabled': disabled,
      underlineColorAndroid: 'transparent',
    } satisfies TextInputProps & { ref: Ref<TextInputInstance> },
  };
}
