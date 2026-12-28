import type { Ref } from 'react';

/** Yalnızca web'de bulunan prop'lar. Native karşılığı `style` ve `ref`tir. */
export interface WebProps<Element = HTMLElement> {
  /** Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. */
  className?: string | undefined;
  /** Kök öğenin kimliği. */
  id?: string | undefined;
  /** Kök öğeye ulaşır: odak vermek, ölçmek. */
  ref?: Ref<Element> | undefined;
}

/** Forma katılan alanlar. */
export interface WebFieldProps {
  /** Form gönderilince değerin adı. Form sıfırlanınca alan ilk değerine döner. */
  name?: string | undefined;
  /** Bağlı olduğu formun kimliği, form dışındaysa. */
  form?: string | undefined;
  /** Boşken form gönderilmez: `Form` bizim cümlemizi yazar, düz `form` tarayıcının uyarısını gösterir. */
  required?: boolean | undefined;
}
