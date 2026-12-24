import type { CommonProps, NavigationItem } from './shared.ts';

export const navigationBarSizes = ['md', 'lg'] as const;
export type NavigationBarSize = (typeof navigationBarSizes)[number];

/** Alttaki ana menü. Geniş kapta SideNavigation kullanılır; ikisi aynı öğe listesini alır. */
export interface NavigationBarProps extends CommonProps {
  /** Menünün adı. Verilmezse "Main" okunur. */
  label?: string | undefined;
  /** Üç ile beş öğe. Hepsinde kelime görünür. */
  items: readonly NavigationItem[];
  /** Bulunulan sayfa. */
  value: string;
  /** Sayfa seçilince kimliğiyle çalışır. */
  onChange?: ((id: string) => void) | undefined;
  /**
   * Boy. Aynı ad bütün bileşenlerde aynı basamaktır.
   * @default child 'lg', adult 'md'
   */
  size?: NavigationBarSize | undefined;
}
