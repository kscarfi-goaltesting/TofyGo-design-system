import type { CommonProps } from './shared.ts';

export const logoSizes = ['sm', 'md', 'lg'] as const;
export type LogoSize = (typeof logoSizes)[number];
export const logoKinds = ['wordmark', 'horizontal', 'stacked', 'app-icon'] as const;
export type LogoKind = (typeof logoKinds)[number];

/** TofyGo logosu. Dosyadan gelir: rengi, oranı ve yazısı değişmez. */
export interface LogoProps extends CommonProps {
  /** `wordmark` yalnızca yazı, `horizontal` ve `stacked` uygulama simgesiyle birlikte. Koyu zemine uygun olanı tema seçer. */
  kind?: LogoKind | undefined;
  /** Tek renk. Yalnızca renkli logonun basılamadığı yerde. */
  mono?: boolean | undefined;
  /** Yazının yüksekliği: 32, 48 ya da 96 px. Simge buna göre büyür. */
  size?: LogoSize | undefined;
  /** Yanında uygulamanın adı yazıyorsa `true`: ekran okuyucu iki kez okumaz. */
  decorative?: boolean | undefined;
}
