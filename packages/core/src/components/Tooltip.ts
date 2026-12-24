import type { ReactElement } from 'react';
import type { Placement } from './Popover.ts';
import type { CommonProps } from './shared.ts';

/** Bir cümlelik ek bilgi. Dokunma, odak ve üzerine gelmeyle açılır. Önemli bilgi buraya konmaz. */
export interface TooltipProps extends CommonProps {
  /** En fazla bir cümle. */
  content: string;
  /** Bilginin bağlı olduğu buton. Verilmezse bir bilgi butonu çizilir. */
  children?: ReactElement | undefined;
  /** Bilgi butonunun adı. Verilmezse "More info". */
  label?: string | undefined;
  /** Hangi yanda açılsın? Sığmazsa karşı yana geçer. */
  placement?: Placement | undefined;
}
