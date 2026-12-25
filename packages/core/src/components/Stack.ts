import type { ReactNode } from 'react';
import type { BreakpointName, CommonProps, SpaceName } from './shared.ts';

/** Parçaları alt alta ya da yan yana dizer. Aralarındaki boşluk yalnızca burada verilir. */
export interface StackProps extends CommonProps {
  /** Her çocuk dizinin bir parçasıdır. Kaptan geniş olan parça daralır. */
  children: ReactNode;
  /** `vertical` alt alta, `horizontal` yan yana. Yer açılınca yan yana olması için `horizontalFrom` verilir. */
  direction?: 'vertical' | 'horizontal' | undefined;
  /** Komşu iki parçanın arası. Birbirine ait olan yakın, ayrı konu uzak durur. */
  gap?: SpaceName | undefined;
  /** Dizilme yönüne dik hizalama. */
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline' | undefined;
  /** Artan yerin nereye gittiği. `between` ilk ve son parçayı iki uca iter. */
  justify?: 'start' | 'center' | 'end' | 'between' | undefined;
  /** Yatay dizide sığmayan parça alt satıra geçer. */
  wrap?: boolean | undefined;
  /** Dikey dizi, kap bu genişliğe gelince yatay olur. Ekrana değil kaba bakılır. */
  horizontalFrom?: BreakpointName | undefined;
  /** Dizinin kenarı ile parçaları arasında kalan pay. Kartın içinde gerekmez, onu Card verir. */
  padding?: SpaceName | undefined;
  /** Kalan yeri kaplar. */
  grow?: boolean | undefined;
}
