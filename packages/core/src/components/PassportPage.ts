import type { CityName } from '@ds/art';
import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const passportPageSizes = ['md', 'lg'] as const;
export type PassportPageSize = (typeof passportPageSizes)[number];

/** Çocuğun elinden çıkan iz: dört sayı. Uygulama saklar, her ekran boyunda aynı yere düşer. */
export interface StampMark {
  /** Sayfadaki yeri, soldan sağa: 0 ile 1 arası. */
  x: number;
  /** Sayfadaki yeri, yukarıdan aşağı: 0 ile 1 arası. */
  y: number;
  /** Açısı, derece: -9 ile 9 arası. */
  turn: number;
  /** Mürekkebi: kısa basışta 0'a yakındır ve kâğıdın dokusu görünür, uzun basışta 1'dir ve iz dolar. */
  ink: number;
}

/** Pasaport sayfasında bir yer: basılmış damga ya da sıradaki şehrin boş yeri. */
export interface PassportStamp {
  city: CityName;
  stamped: boolean;
  /** Damganın basıldığı gün. Boş yerde yazmaz. */
  note?: string | undefined;
  /** Çocuğun kendi eliyle bastığı iz: `StampPress` verir. Verilmezse damga listedeki sırasına düşer. */
  mark?: StampMark | undefined;
}

/** Pasaportun bir sayfası. Ülke, şehirlerinin damgalarını toplar. */
export interface PassportPageProps extends CommonProps {
  /** Sayfanın adı, çoğunlukla ülke. */
  title: string;
  /** Damgalar ve boş yerler. İçlerinden birinde `mark` varsa sayfa elle basılmış durur: damgalar her ekran boyunda ikişerdir. */
  stamps: readonly PassportStamp[];
  /** Az önce kazanılan damga. Gözün önünde kendiliğinden basılır. Çocuk basacaksa `StampPress` kullanılır. */
  newStamp?: CityName | undefined;
  /** Damgaya dokununca. */
  onPressStamp?: ((city: CityName) => void) | undefined;
  /** Sayfanın altındaki tek iş: sıradaki şehre giden buton. Markanın karakteri yanında durur, geniş ekranda ikisi sayfanın yanına geçer. */
  children?: ReactNode | undefined;
  /** Boy. `lg` varsayılandır; `md` damgaların sık durduğu sayfadır, örneğin raporda. */
  size?: PassportPageSize | undefined;
}
