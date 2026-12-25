import type { CityName } from '@ds/art';
import type { CommonProps } from './shared.ts';

export const cityWindowSizes = ['lg', 'xl'] as const;
export type CityWindowSize = (typeof cityWindowSizes)[number];

/** Amblem biçimli pencere: dört parçada dört şehir, soldan sağa sabahtan akşama. Verilen şehir kendi saatinin parçasındadır. */
export interface CityWindowProps extends CommonProps {
  /** Girilecek şehir. */
  city: CityName;
  /** Butonun adı: "Open London". */
  label: string;
  /** Pencereden içeri girilince. Dokunuş hareketi beklemez. */
  onEnter: () => void;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: CityWindowSize | undefined;
}
