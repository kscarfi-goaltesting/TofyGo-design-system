import type { ReactNode } from 'react';
import type { NavigationBarSize } from './NavigationBar.ts';
import type { CommonProps, NavigationItem } from './shared.ts';

/** iPad ve masaüstünde yan menü. */
export interface SideNavigationProps extends CommonProps {
  /** Gezinmenin adı. Ekran okuyucu okur. */
  label?: string | undefined;
  /** Sayfalar: kimlik, ad ve ikon. */
  items: readonly NavigationItem[];
  /** Açık sayfanın kimliği. */
  value: string;
  /** Sayfa seçilince kimliğiyle çalışır. */
  onChange?: ((id: string) => void) | undefined;
  /** Daraltılınca yalnızca ikonlar kalır; adları ipucu olarak açılır. */
  collapsed?: boolean | undefined;
  /** İlk açılışta yalnızca ikonlar mı görünsün? */
  defaultCollapsed?: boolean | undefined;
  /** Verilirse daraltma butonu görünür. */
  onCollapsedChange?: ((collapsed: boolean) => void) | undefined;
  /** Üstte duran parça, çoğunlukla Logo. */
  header?: ReactNode | undefined;
  /** En alttaki parça: hesap, çıkış. */
  footer?: ReactNode | undefined;
  /**
   * Boy. Aynı ad bütün bileşenlerde aynı basamaktır.
   * @default child 'lg', adult 'md'
   */
  size?: NavigationBarSize | undefined;
}
