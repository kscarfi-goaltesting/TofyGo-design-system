import type { CommonProps } from './shared.ts';

export const breadcrumbsSizes = ['sm', 'md'] as const;
export type BreadcrumbsSize = (typeof breadcrumbsSizes)[number];

/** Bulunulan yerin yolu. Native'de bir üst sayfaya dönen başlıktır. @adult */
export interface BreadcrumbsProps extends CommonProps {
  /** Baştan sona sayfalar. Sonuncusu bulunulan yerdir, bağlantı olmaz. */
  items: readonly { id: string; label: string; href?: string | undefined }[];
  /** Bir basamağa basılınca kimliğiyle çalışır. */
  onPress?: ((id: string) => void) | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: BreadcrumbsSize | undefined;
}
