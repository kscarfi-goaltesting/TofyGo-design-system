import type { ReactNode } from 'react';
import type { IconData } from '@tofygo/icons';
import type { HeadingLevel } from './Heading.ts';
import type { CommonProps } from './shared.ts';

export const accordionSizes = ['md', 'lg'] as const;
export type AccordionSize = (typeof accordionSizes)[number];

/** Açılıp kapanan bölümler. */
export interface AccordionProps extends CommonProps {
  items: readonly { id: string; title: string; content: ReactNode; icon?: IconData | undefined; disabled?: boolean | undefined }[];
  /** Aynı anda birden çok bölüm açık kalabilir. */
  multiple?: boolean | undefined;
  /** Açık bölümler. */
  value?: readonly string[] | undefined;
  defaultValue?: readonly string[] | undefined;
  onChange?: ((ids: string[]) => void) | undefined;
  /** Bölüm adlarının başlık düzeyi. */
  level?: HeadingLevel | undefined;
  size?: AccordionSize | undefined;
}
