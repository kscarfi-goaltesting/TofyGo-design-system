import type { FilterValue } from '../logic/filters.ts';
import type { ChoiceOption, CommonProps } from './shared.ts';

export const filterBarSizes = ['sm', 'md'] as const;
export type FilterBarSize = (typeof filterBarSizes)[number];

/** Bir süzgeç: adı ve seçenekleri. */
export interface FilterOption {
  /** Değişmeyen kimlik. `value` içindeki anahtardır. */
  id: string;
  /** Süzgecin adı: "Skill". */
  label: string;
  /** Seçenekler. */
  options: readonly ChoiceOption[];
  /** Birden çok seçilebilsin mi? */
  multiple?: boolean | undefined;
}

/** Listenin üstündeki süzgeçler. Seçilen hemen uygulanır ve üstünde yazar. Dar kapta tek butona iner, panel açar. @adult */
export interface FilterBarProps extends CommonProps {
  /** Neyi süzdüğü: "Filter reports". Ekran okuyucu söyler, dar kapta panelin başlığıdır. */
  label: string;
  /** Süzgeçler, soldan sağa. En çok kullanılan başta. */
  filters: readonly FilterOption[];
  /** Seçilenler: `{ skill: ['reading'] }`. Verilirse siz yönetirsiniz. */
  value?: FilterValue | undefined;
  /** İlk seçilenler. */
  defaultValue?: FilterValue | undefined;
  /** Seçim değişince bütün süzgeçlerle çalışır. Boş süzgeç yazılmaz. */
  onChange?: ((value: FilterValue) => void) | undefined;
  /** Kalan sonuç: "12 reports". Yanında görünür, değişince ekran okuyucu söyler. */
  result?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: FilterBarSize | undefined;
}
