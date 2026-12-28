import type { CommonProps } from './shared.ts';

/** Süs çizgisi. Anlam taşımaz, ekran okuyucu onu atlar. */
export interface DividerProps extends CommonProps {
  /** `vertical` yan yana duran parçaların arasına girer, boyunu satırdan alır. */
  orientation?: 'horizontal' | 'vertical' | undefined;
}
