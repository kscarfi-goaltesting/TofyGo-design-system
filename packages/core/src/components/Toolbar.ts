import type { IconData } from '@tofygo/icons';
import type { CommonProps } from './shared.ts';

export const toolbarSizes = ['xs', 'sm', 'md'] as const;
export type ToolbarSize = (typeof toolbarSizes)[number];

export type ToolbarItem =
  | {
      type?: 'action' | undefined;
      id: string;
      label: string;
      icon: IconData;
      onPress: () => void;
      /** Verilirse açılıp kapanan bir seçim olur. */
      selected?: boolean | undefined;
      disabled?: boolean | undefined;
    }
  | { type: 'separator'; id: string };

/** Aynı içerik üstünde çalışan ikonlu işler. Tek durakla girilir, ok tuşlarıyla gezilir. @adult */
export interface ToolbarProps extends CommonProps {
  /** Araç çubuğunun adı: "Lesson actions". */
  label: string;
  /** Araçlar ve ayraçlar, soldan sağa. */
  items: readonly ToolbarItem[];
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: ToolbarSize | undefined;
}
