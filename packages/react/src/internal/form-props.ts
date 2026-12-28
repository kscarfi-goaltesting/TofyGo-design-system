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

/**
 * Alanın formdaki yeri: formun o ada yazdığı hata alanın sonucu olur, değer değişince form haberdar olur.
 * Adı olmayan alanı form kimliğiyle tanır: boş kalan zorunlu alan ve yarım yazılan tarih onu yine durdurur.
 * `formKey` bu iki addır; alanın köküne `data-field` olarak yazılır, formun dışında yoktur.
 */
export function useFormProps<P extends FormBound>(props: P): P & { id: string; formKey?: string | undefined } {
  const auto = useId();
  const id = props.id ?? auto;
  const wrong = useWrongStatus();
  const formKey = props.name ?? id;
  const { error, changed } = useFormError(formKey, () => focusInside(id), props.label);
  return {
    ...props,
    id,
    ...(error && { status: wrong, message: error }),
    ...(changed && {
      formKey,
      onChange: (value: never) => {
        changed();
        props.onChange?.(value);
      },
    }),
  };
}
