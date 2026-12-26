import { useId } from 'react';
import { useFormError, type FieldStatus } from '@ds/core';
import { useWrongStatus } from './field.tsx';
import { showWhole } from './pinned.ts';
import { openAround } from './section.tsx';

interface FormBound {
  id?: string | undefined;
  name?: string | undefined;
  label?: string | undefined;
  status?: FieldStatus | undefined;
  message?: string | undefined;
  onChange?: ((value: never) => void) | undefined;
}

/** Odağı alana verir: girişin kendisine, grupta ilk seçeneğe. Kapalı bölümdeki alanın önce bölümü açılır; alan altındaki iletiyle birlikte görünür. */
const focusInside = (id: string) => {
  const control = document.getElementById(id);
  if (!control) return;
  openAround(control);
  const enterable = 'input, textarea, button';
  (control.matches(enterable) ? control : control.querySelector<HTMLElement>(enterable))?.focus();
  const field = control.closest('.ds-field');
  if (field) showWhole(field);
};

/** Alanın formdaki yeri: formun o ada yazdığı hata alanın sonucu olur, değer değişince form haberdar olur. */
export function useFormProps<P extends FormBound>(props: P): P & { id: string } {
  const auto = useId();
  const id = props.id ?? auto;
  const wrong = useWrongStatus();
  const { error, changed } = useFormError(props.name, () => focusInside(id), props.label);
  return {
    ...props,
    id,
    ...(error && { status: wrong, message: error }),
    ...(changed && {
      onChange: (value: never) => {
        changed();
        props.onChange?.(value);
      },
    }),
  };
}
