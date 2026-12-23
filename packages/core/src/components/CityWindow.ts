import type { CityName } from '@tofygo/art';
import type { CommonProps } from './shared.ts';

export const cityWindowSizes = ['lg', 'xl'] as const;
export type CityWindowSize = (typeof cityWindowSizes)[number];

/** Pati biçimli pencere: dört parmakta şehrin sabahı, öğlesi, öğleden sonrası ve akşamı. */
export interface CityWindowProps extends CommonProps {
  city: CityName;
  /** Butonun adı: "Open London". */
  label: string;
  /** Pencereden içeri girilince. Dokunuş hareketi beklemez. */
  onEnter: () => void;
  size?: CityWindowSize | undefined;
}
