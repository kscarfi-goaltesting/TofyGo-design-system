import type { Ref } from 'react';

/** Yalnızca web'de bulunan prop'lar. Native karşılığı `style` ve `ref`tir. */
export interface WebProps<Element = HTMLElement> {
  /** Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. */
  className?: string | undefined;
  id?: string | undefined;
  ref?: Ref<Element> | undefined;
}

/** Forma katılan alanlar. */
export interface WebFieldProps {
  /** Form gönderilince değerin adı. */
  name?: string | undefined;
  /** Bağlı olduğu formun kimliği, form dışındaysa. */
  form?: string | undefined;
  /** Tarayıcının zorunlu alan denetimi. */
  required?: boolean | undefined;
}
