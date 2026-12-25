import type { ReactNode } from 'react';
import type { IconData } from '@ds/icons';
import type { CommonProps, ShapedProps } from './shared.ts';

export const tabsSizes = ['sm', 'md', 'lg'] as const;
export type TabsSize = (typeof tabsSizes)[number];

export interface TabItem {
  /** Sekmenin kimliği. */
  id: string;
  /** Sekmenin adı. */
  label: string;
  /** Adın yanındaki ikon. */
  icon?: IconData | undefined;
  /** Sekme açılınca görünen içerik. */
  content: ReactNode;
  /** Şimdilik açılamaz. */
  disabled?: boolean | undefined;
}

/** Aynı ekranda bölümler. Sığmayan sekme kayar, gizlenmez. */
export interface TabsProps extends CommonProps, ShapedProps {
  /** Sekmelerin adı: "City skills". */
  label: string;
  /** Adları ve panelleri. İçeriği görülen sekme bellekte kalır, dönünce yeri kaybolmaz. */
  tabs: readonly TabItem[];
  /** Açık sekmenin kimliği. Verilirse siz yönetirsiniz. */
  value?: string | undefined;
  /** İlk açılan sekme. Verilmezse birincisi. */
  defaultValue?: string | undefined;
  /** Sekme değişince kimliğiyle çalışır. */
  onChange?: ((id: string) => void) | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: TabsSize | undefined;
}
