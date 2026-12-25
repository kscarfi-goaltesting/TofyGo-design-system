import type { ReactNode } from 'react';
import type { CommonProps, TextContent } from './shared.ts';

/** Sayfanın altındaki bir bağlantı. */
export interface FooterLink {
  /** Nereye gittiği: "Privacy notice". */
  label: string;
  /** Web'de adres. */
  href?: string | undefined;
  /** Uygulama içi geçiş. */
  onPress?: (() => void) | undefined;
  /** Uygulamanın dışına çıkar. Çocuğun gördüğü sayfada ParentGate arkasında durur. */
  external?: boolean | undefined;
}

/** Başlığıyla bir bağlantı öbeği. */
export interface FooterGroup {
  /** Öbeğin başlığı: "For schools". */
  title: string;
  /** Bağlantılar. */
  links: readonly FooterLink[];
}

/** Tanıtım sayfasının ve ayarların sonu: bağlantılar ve hak satırı. Uygulama ekranında alt menü için NavigationBar kullanılır. @adult */
export interface FooterProps extends CommonProps {
  /** Bağlantı öbekleri. Dar kapta alt alta iner. */
  groups?: readonly FooterGroup[] | undefined;
  /** Hak satırı ve sürüm: "© 2026, version 1.4". */
  legal?: TextContent | undefined;
  /** Hak satırının yanında duran parça: LanguageSwitch, ThemeSwitch. */
  children?: ReactNode | undefined;
  /** Bağlantıların yanına logoyu koyar. Dar kapta logo üstte durur. */
  logo?: boolean | undefined;
}
