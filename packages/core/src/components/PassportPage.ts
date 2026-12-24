import type { CityName } from '@tofygo/art';
import type { CommonProps } from './shared.ts';

export const passportPageSizes = ['md', 'lg'] as const;
export type PassportPageSize = (typeof passportPageSizes)[number];

/** Pasaportun bir sayfası. Ülke, şehirlerinin damgalarını toplar. */
export interface PassportPageProps extends CommonProps {
  /** Sayfanın adı, çoğunlukla ülke. */
  title: string;
  /** Damgalar ve boş yerler. */
  stamps: readonly { city: CityName; stamped: boolean; note?: string | undefined }[];
  /** Az önce kazanılan damga. Gözün önünde basılır. */
  newStamp?: CityName | undefined;
  /** Damgaya dokununca. */
  onPressStamp?: ((city: CityName) => void) | undefined;
  /** Boy. `lg` varsayılandır; `md` damgaların sık durduğu sayfadır, örneğin raporda. */
  size?: PassportPageSize | undefined;
}
