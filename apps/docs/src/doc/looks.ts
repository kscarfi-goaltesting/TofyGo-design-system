import { TrashIcon } from '@ds/icons';
import type { TypeApi } from './data.ts';

/** Bileşenin bir görünüşü: adı ve onu veren prop'lar. */
export interface Look {
  /** Prop'un değeri ya da açılan prop'un adı: `primary`, `selected`. */
  name: string;
  args: Record<string, unknown>;
  /** Yalnızca yetişkin ekranında bulunur. */
  adult: boolean;
}

/** Görünüşü seçen prop'lar. Bu sırayla ilk bulunan, tablonun eksenidir. */
const chosen = ['variant', 'tone', 'status', 'kind', 'state', 'phase'];
/** Açılınca bileşeni başka gösteren prop'lar. */
const switched = ['selected', 'checked', 'indeterminate', 'playing', 'slow', 'mono', 'external', 'standalone', 'done'];
/** Durum rengi tek başına anlam taşımaz: cümlesiyle birlikte çizilir. */
const messages: Record<string, string> = { correct: 'This works.', 'not-yet': 'Not yet. One letter is missing.', danger: 'Check this once more.' };
/** Cümlesi verilmeden çizilemeyen değerler. */
const needed: Record<string, Record<string, unknown>> = { hint: { message: 'It says “meow”.' } };

const unquote = (value: string) => value.replace(/^'|'$/g, '');
export const isAdultOnly = (value: string) => value === 'danger' || value === 'xs';

/** Bileşenin bütün görünüşleri, API'sinden: ana seçeneği ve açılan prop'ları. `second` ikinci seçeneğidir (dolgunun gücü). */
export function looksOf({ props }: TypeApi): { main: Look[]; second: Look[] } {
  const has = (name: string) => props.some((prop) => prop.name === name);
  const valuesOf = (name: string): Look[] =>
    props
      .find((prop) => prop.name === name)
      ?.values?.map(unquote)
      .map((value) => ({
        name: value,
        args: {
          [name]: value,
          ...(name === 'status' && messages[value] && has('message') ? { message: messages[value] } : needed[value]),
          // Kırmızı iş ikonuyla birlikte çizilir: renk tek başına anlam taşımaz.
          ...((name === 'variant' || name === 'tone') && value === 'danger' && has('icon') && { icon: TrashIcon }),
        },
        adult: isAdultOnly(value),
      })) ?? [];
  const main = chosen.find((name) => valuesOf(name).length > 1);
  const on = switched.filter((name) => props.some((prop) => prop.name === name && prop.type === 'boolean')).map((name) => ({ name, args: { [name]: true }, adult: false }));
  const values = main ? valuesOf(main) : [];
  // Açılan prop'un yanında kapalı hâli de durur: fark ancak öyle görünür.
  return { main: [...(values.length || !on.length ? values : [{ name: 'varsayılan', args: Object.fromEntries(on.map(({ name }) => [name, false])), adult: false }]), ...on], second: valuesOf('emphasis') };
}
