import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

/** Ekranın altında duran tek ana iş. */
export interface ActionBarProps extends CommonProps {
  /** Ana buton. Bir tane. Boşsa çubuk çizilmez; dolunca alttan gelir. */
  children: ReactNode;
  /** Ana butondan önce gelen ikincil ya da sessiz buton. */
  secondary?: ReactNode | undefined;
  /** İçerik kayarken altta kalır. */
  sticky?: boolean | undefined;
  /** Yerini FeedbackBar alacaksa karakterin başına yer bırakır: çubuklar değişince ortadaki içerik zıplamaz. */
  keepSpace?: boolean | undefined;
}
