import type { CommonProps, NamedProps, TextContent } from './shared.ts';

/** Başka bir yere götürür. İş yapmak için Button kullanılır. */
export interface LinkProps extends CommonProps, NamedProps {
  /** Nereye gittiğini söyler: "Privacy notice". "Click here" yazılmaz. */
  children: TextContent;
  /** Web'de adres. */
  href?: string | undefined;
  /** Uygulama içi geçiş. Web'de `href` ile birlikte verilirse sayfa yenilenmez. */
  onPress?: (() => void) | undefined;
  /** Uygulamanın dışına çıkar: ok ikonu ve ekran okuyucuya bilgi eklenir. Yalnızca ParentGate arkasında. @adult */
  external?: boolean | undefined;
  /** Cümlenin içinde değil, tek başına durur: 48 px dokunma alanı alır. */
  standalone?: boolean | undefined;
}
