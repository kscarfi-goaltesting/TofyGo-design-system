// Bileşen listesinin tek okunduğu yer: docs/bilesen-matrisi.json
import { readFileSync } from 'node:fs';

export interface Component {
  name: string;
  /** Hikâye kimliği: AnswerOption → answer-option */
  id: string;
  group: string;
  web: boolean;
  native: boolean;
  audience: ('child' | 'adult')[];
  sizes: string[];
  /** Köşe biçimleri. Yazmayan bileşenin tek köşesi vardır. */
  shapes?: string[];
  states: string[];
  motion: string;
  note: string;
}

export const root = new URL('../../', import.meta.url).pathname;
export const kebab = (name: string): string => name.replace(/(?<=[a-z])(?=[A-Z])/g, '-').toLowerCase();

const rows = JSON.parse(readFileSync(`${root}docs/bilesen-matrisi.json`, 'utf8')).components as (Omit<Component, 'id' | 'web' | 'native'> & { web: string | null; native: string | null })[];
export const components: Component[] = rows.map((row) => ({ ...row, id: kebab(row.name), web: row.web !== null, native: row.native !== null }));

/** Komut satırındaki adları bulur. Ad verilmezse hepsi. */
export function pick(names: string[]): Component[] {
  if (names.length === 0) return components;
  return names.map((name) => {
    const found = components.find((c) => c.name === name || c.id === name);
    if (!found) throw new Error(`"${name}" matriste yok. docs/bilesen-matrisi.json`);
    return found;
  });
}
