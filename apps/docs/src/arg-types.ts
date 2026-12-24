import types from 'virtual:tofygo/arg-types';

interface Context { title: string; initialArgs: Record<string, unknown>; argTypes: Record<string, object> }

/** Panelde düzenlenebilen değer: yazı, sayı, açık/kapalı ve bunların listesi. Çizilmiş öğe, işlev ve ikon değildir. */
function plain(value: unknown): boolean {
  if (typeof value !== 'object') return ['string', 'number', 'boolean'].includes(typeof value);
  if (value === null) return true;
  if (Array.isArray(value)) return value.every(plain);
  return Object.getPrototypeOf(value) === Object.prototype && !('$$typeof' in value || 'paths' in value) && Object.values(value).every(plain);
}

/** Hikâyenin bileşenini başlığının son parçasından bulur ve panelini tiplerden doldurur. */
export function argTypesFromApi({ title, initialArgs, argTypes }: Context) {
  const props = types[title.split('/').at(-1)!] ?? {};
  return {
    ...Object.fromEntries(Object.entries(props).map(([name, prop]) => [name, { name, ...prop, control: prop.control ?? (initialArgs[name] !== undefined && plain(initialArgs[name]) ? { type: 'object' } : false) }])),
    ...Object.fromEntries(Object.entries(argTypes).map(([name, own]) => [name, { ...props[name], ...own }])),
  };
}
