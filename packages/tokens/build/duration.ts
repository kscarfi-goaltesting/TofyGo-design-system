// Süreyi sayı olarak isteyen araçlar için: mantığın beklemeleri (scripts/lib/timing.ts) ve sesin vuruş anı (packages/brand/build/strike.ts).
import { readFileSync } from 'node:fs';

type Group = 'motion' | 'delay' | 'budget' | 'beat';
const read = (file: string) => JSON.parse(readFileSync(new URL(`../tokens/${file}`, import.meta.url), 'utf8'));
const groups = read('semantic/motion.json') as Record<Group, Record<string, { $value: string | { duration: string; delay: string } }>>;
const raw = read('ref/motion.json') as { ref: { duration: Record<string, { $value?: { value: number } }> } };

/** Token'ın milisaniyesi: `delay.spinner`, `motion.open`, hareketin beklemesi `motion.open.delay`. */
export function ms(path: string): number {
  const [group, name, part = 'duration'] = path.split('.') as [Group, string, ('duration' | 'delay')?];
  const value = groups[group][name!]?.$value;
  const step = /^\{ref\.duration\.(\d+)\}$/.exec((typeof value === 'object' ? value[part] : value) ?? '')?.[1];
  const found = step && raw.ref.duration[step]?.$value?.value;
  if (typeof found !== 'number') throw new Error(`Süre okunamadı: ${path}`);
  return found;
}
