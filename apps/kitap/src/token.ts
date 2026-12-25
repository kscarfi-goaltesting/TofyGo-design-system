// Token dosyasından yalnızca sitenin okuduğu değişkenleri ayırır. Değerler değişmez, sayı azalır.

const names = (text: string) => [...text.matchAll(/var\((--ds-[\w-]+)/g)].map(([, name]) => name!);

export function prune(css: string, readers: string): string {
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, '');
  // Bir değişkenin birden çok değeri olur: her modda biri.
  const values = new Map<string, string[]>();
  for (const [, name, value] of rules.matchAll(/(--ds-[\w-]+):([^;}]*)/g)) values.set(name!, [...(values.get(name!) ?? []), value!]);
  const keep = new Set<string>();
  const queue = names(readers);
  for (let name = queue.pop(); name; name = queue.pop()) {
    if (keep.has(name)) continue;
    keep.add(name);
    for (const value of values.get(name) ?? []) queue.push(...names(value));
  }
  return rules
    .replace(/(--ds-[\w-]+):([^;}]*)(;|(?=\}))/g, (all, name: string) => (keep.has(name) || /^--ds-[ldnh]$/.test(name) ? all : ''))
    .replace(/;\}/g, '}')
    .replace(/[^{}]*\{\}/g, '')
    .replace(/[^{}]*\{\}/g, '')
    .replace(/\n+/g, '\n');
}
