import { readApi } from '/home/user/tofygo-design-system/scripts/lib/api.ts';
const api = readApi() as Record<string, { parts: { name: string; props: { name: string; type: string; text?: string; only?: string }[] }[] }>;
const seen = new Map<string, string[]>();
let total = 0, empty = 0;
for (const [name, { parts }] of Object.entries(api)) for (const part of parts) for (const prop of part.props) {
  total += 1;
  if (prop.text?.trim()) continue;
  empty += 1;
  const key = `${prop.name}: ${prop.type}`;
  seen.set(key, [...(seen.get(key) ?? []), part.name === name ? name : `${name}/${part.name}`]);
}
console.log(total, 'prop,', empty, 'açıklamasız');
for (const [key, names] of [...seen].sort((a, b) => b[1].length - a[1].length)) console.log(`${names.length} ${key.slice(0, 110)} ← ${names.slice(0, 200).join(' ')}`);
