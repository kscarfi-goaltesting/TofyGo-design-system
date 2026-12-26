import { use, useEffect, useRef, type RefObject } from 'react';
import type { HostInstance } from 'react-native';
import { useFormError, type FieldStatus } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { moveFocus } from './announce.ts';
import { useWrongStatus } from './field.tsx';
import { RevealContext } from './screen.ts';
import { OpenSectionContext } from './section.tsx';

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
 * gider. Kapalı bölümdeki alanın önce bölümü açılır. Dönen `shell` alanın kabına verilir.
 */
export function useFormProps<P extends FormBound>(props: P, enter?: () => void): P & { shell: RefObject<HostInstance | null> } {
  const shell = useRef<HostInstance>(null);
  const reveal = use(RevealContext);
  const wrong = useWrongStatus();
  const openSection = use(OpenSectionContext);
  const { duration } = useTokens().motion.fade;
  const later = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(later.current), []);
  const go = () => {
    reveal?.(shell.current);
    if (enter) enter();
    else moveFocus(shell.current);
  };
  const { error, changed } = useFormError(props.name, () => {
    clearTimeout(later.current);
    // Kapalı bölümün içi ekranda yoktur, yeri de yoktur: bölüm belirince gidilir.
    if (openSection?.()) later.current = setTimeout(go, duration);
    else go();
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
