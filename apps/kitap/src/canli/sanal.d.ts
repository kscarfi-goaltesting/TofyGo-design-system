// Derlemede doğan modüller (`derle.ts`). İçerikleri koddan ve kitabın sayfalarından okunur, elle yazılmaz.
declare module 'virtual:atolye' {
  export const data: import('./atolye/veri.ts').WorkshopData;
  /** Karttaki ikonlar: adı → çizimi. */
  export const icons: Record<string, import('@ds/icons').IconData>;
}
declare module 'virtual:adimlar' {
  import type { ComponentType } from 'react';

  /** Sayfadaki kodun her adımda kurduğu ekran. İlk adımda ekran yoktur. */
  export const screens: (ComponentType | null)[];
  /** İlk sorunun doğru şıkkının yazısı. */
  export const right: string;
}
