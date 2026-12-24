import type { Plugin } from 'vite';
import { readApi, type PropApi } from '../../../scripts/lib/api.ts';

const id = 'virtual:tofygo/arg-types';
/** `'lg'` → lg, `2` → 2, `true` → true. Adresteki `args=value:2` ancak seçenek sayıysa kabul edilir. */
const read = (value: string) => (value.startsWith("'") ? value.slice(1, -1) : (JSON.parse(value) as number | boolean));

/** Panelin tanıdığı biçim. `control: null`: panelde yalnızca açıklaması görünür. */
function argType({ type, values, required, default: fallback, text }: PropApi) {
  const options = values?.map(read);
  const [kind, control] =
    options ? [options.every((value) => typeof value === 'number') ? { name: 'number' } : { name: 'enum', value: options }, { type: options.length > 5 ? 'select' : 'inline-radio' }]
    : type === 'boolean' ? [{ name: 'boolean' }, { type: 'boolean' }]
    : type === 'number' ? [{ name: 'number' }, { type: 'number' }]
    : type === 'string' || type === 'TextContent' ? [{ name: 'string' }, { type: 'text' }]
    : [{ name: type.includes('=>') ? 'function' : 'other', value: type }, null];
  return { description: text, ...(options && { options }), type: { ...kind, required: !!required }, control, table: { type: { summary: type }, ...(fallback && { defaultValue: { summary: fallback } }) } };
}

/** `virtual:tofygo/arg-types`: örneklerin altındaki panel ve adresteki `args`, prop'ları tiplerden öğrenir. */
export default function argTypes(platform: 'web' | 'native'): Plugin {
  return {
    name: 'tofygo-arg-types',
    resolveId: (asked) => (asked === id ? `\0${id}` : null),
    load(asked) {
      if (asked !== `\0${id}`) return null;
      const components = Object.values(readApi()).map(({ name, parts }) => {
        const main = parts.find((part) => part.name === name) ?? parts[0]!;
        return [name, Object.fromEntries(main.props.filter(({ only }) => !only || only === platform).map((prop) => [prop.name, argType(prop)]))];
      });
      return `export default ${JSON.stringify(Object.fromEntries(components))};`;
    },
  };
}
