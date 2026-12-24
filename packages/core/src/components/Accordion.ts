import type { ReactNode } from 'react';
import type { IconData } from '@tofygo/icons';
import type { HeadingLevel } from './Heading.ts';
import type { CommonProps } from './shared.ts';

export const accordionSizes = ['md', 'lg'] as const;
export type AccordionSize = (typeof accordionSizes)[number];

/** Açılıp kapanan bölümler. */
export interface AccordionProps extends CommonProps {
  /** Bölümler: kimlik, başlık ve içerik. */
  items: readonly { id: string; title: string; content: ReactNode; icon?: IconData | undefined; disabled?: boolean | undefined }[];
  /** Aynı anda birden çok bölüm açık kalabilir. */
  multiple?: boolean | undefined;
  /** Açık bölümler. */
  value?: readonly string[] | undefined;
  /** İlk açılışta açık duran bölümlerin kimlikleri. */
  defaultValue?: readonly string[] | undefined;
  /** Açık bölümler değişince kimlikleriyle çalışır. */
  onChange?: ((ids: string[]) => void) | undefined;
  /** Yalnızca web'de etkilidir: bölüm adlarının başlık düzeyi. Telefonda başlığın düzeyi yoktur. */
  level?: HeadingLevel | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: AccordionSize | undefined;
}
