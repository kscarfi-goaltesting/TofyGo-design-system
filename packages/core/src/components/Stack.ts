import type { ReactNode } from 'react';
import type { BreakpointName, CommonProps, SpaceName } from './shared.ts';

/** Parçaları alt alta ya da yan yana dizer. Aralarındaki boşluk yalnızca burada verilir. */
export interface StackProps extends CommonProps {
  /** Dizilen öğeler. */
  children: ReactNode;
  /** Dizilme yönü. */
  direction?: 'vertical' | 'horizontal' | undefined;
  /** Parçalar arası boşluk. */
  gap?: SpaceName | undefined;
  /** Dizilme yönüne dik hizalama. */
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline' | undefined;
  /** Dizilme yönündeki dağılım. */
  justify?: 'start' | 'center' | 'end' | 'between' | undefined;
  /** Yatay dizide sığmayan parça alt satıra geçer. */
  wrap?: boolean | undefined;
  /** Dikey dizi, kap bu genişliğe gelince yatay olur. Ekrana değil kaba bakılır. */
  horizontalFrom?: BreakpointName | undefined;
  /** Çevresindeki iç boşluk. */
  padding?: SpaceName | undefined;
  /** Kalan yeri kaplar. */
  grow?: boolean | undefined;
}
