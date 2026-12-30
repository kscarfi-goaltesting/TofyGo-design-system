import type { ReactNode } from 'react';

export type Value = string | number | boolean;
export type Combo = Record<string, Value>;
export type State = 'hover' | 'pressed' | 'focus';

/** Bir bileşenin Figma'daki karşılığı. Prop adları ve değerleri kodunkilerdir. */
export interface FigmaSpec {
  /** Varyant olan prop'lar. İlk değer varsayılandır. */
  axes?: Record<string, readonly Value[]>;
  /** Kodda karşılığı olmayan birleşimi eler. */
  only?: (combo: Combo) => boolean;
  /** Etkileşim durumları ve hangi birleşimde bulundukları. */
  states?: readonly State[];
  interactive?: (combo: Combo) => boolean;
  /** Durumun verildiği öğe. Verilmezse kök. */
  target?: string;
  /** Klavye odağının durduğu öğe. Verilmezse `target`. */
  focus?: string;
  /** Yazı prop'ları ve örnek metinleri. Metin ekranda aynen aranır. */
  text?: Record<string, string>;
  /** İkon prop'ları ve örnek ikonun adı. `optional`: kapatılabilir. */
  icons?: Record<string, { name: string; optional?: boolean }>;
  /** Çizim prop'ları ve örnek çizim. */
  arts?: Record<string, { name: string; optional?: boolean }>;
  /** İçerik alan prop'lar. Figma'da slot olur. */
  slots?: Record<string, { width?: number; height: number; fill?: boolean; optional?: boolean }>;
  /** Kabını dolduran bileşenin çizildiği genişlik. Birden çoksa her biri `kap` varyantıdır. */
  width?: number | Record<string, number> | ((combo: Combo) => number);
  height?: (combo: Combo) => number | undefined;
  /** Kapatılabilen yazılar */
  optionalText?: string[];
  /** Kapatılabilen ama açık başlayan içerik: örnekte de durur. */
  shown?: string[];
  /** Kendi eni kadar çizilir. */
  fit?: boolean;
  /** Okunacak öğe. Verilmezse çizimin ilk öğesi. */
  root?: string;
  draw: (props: Combo & Record<string, unknown>, slot: (name: string) => ReactNode) => ReactNode;
}
export const spec = (value: FigmaSpec) => value;

/** Bütün birleşimler, ilk eksen en dışta. */
export function combosOf({ axes = {}, only = () => true, states = [], interactive = () => true, width }: FigmaSpec): Combo[] {
  const all: Record<string, readonly Value[]> = { ...axes, ...(typeof width === 'object' ? { kap: Object.keys(width) } : {}), ...(states.length ? { state: ['default', ...states] } : {}) };
  return Object.entries(all)
    .reduce<Combo[]>((list, [name, values]) => list.flatMap((combo) => values.map((value) => ({ ...combo, [name]: value }))), [{}])
    .filter((combo) => only(combo) && ((combo.state ?? 'default') === 'default' || interactive(combo)));
}
