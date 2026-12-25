import { use, useRef, type RefObject } from 'react';
import type { HostInstance } from 'react-native';
import { useFormError, type FieldStatus } from '@ds/core';
import { moveFocus } from './announce.ts';
import { useWrongStatus } from './field.tsx';
import { RevealContext } from './screen.ts';

interface FormBound {
  name?: string | undefined;
  label?: string | undefined;
  status?: FieldStatus | undefined;
  message?: string | undefined;
  onChange?: ((value: never) => void) | undefined;
}

/**
 * Alanın formdaki yeri: formun o ada yazdığı hata alanın sonucu olur, değer değişince form haberdar olur. Hatadan sonra ekran alana
 * kayar ve `enter` çalışır: yazılan alanda klavye açılır, ötekilerde ekran okuyucunun imleci gelir. Verilmezse imleç kabın kendisine
 * gider. Dönen `shell` alanın kabına verilir.
 */
export function useFormProps<P extends FormBound>(props: P, enter?: () => void): P & { shell: RefObject<HostInstance | null> } {
  const shell = useRef<HostInstance>(null);
  const reveal = use(RevealContext);
  const wrong = useWrongStatus();
  const { error, changed } = useFormError(props.name, () => {
    reveal?.(shell.current);
    if (enter) enter();
    else moveFocus(shell.current);
  }, props.label);
  return {
    ...props,
    shell,
    ...(error && { status: wrong, message: error }),
    ...(changed && {
      onChange: (value: never) => {
        changed();
        props.onChange?.(value);
      },
    }),
  };
}
