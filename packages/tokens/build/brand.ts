// Marka değerleri değişmesin: markanın yayımladığı bir değer listesi varsa ham token'lar onunla birebir karşılaştırılır.
// Liste `brands/<ad>/tokens/source.json`, eşlemesi `source-map.json` içindedir. Listesi olmayan marka için denetim yoktur.
import { existsSync, readFileSync } from 'node:fs';
import { defaultBrand } from '../../brand/build/read.ts';
import { hexOf } from './css.ts';
import { brandTokensDir, TokenError, type TokenTable } from './load.ts';

interface Leaf {
  $type: string;
  $value: unknown;
}
interface SourceMap {
  /** Markanın adı → bizim ham token */
  map: Record<string, string>;
  /** Bizde karşılığı olmayan marka değerleri ve nedeni */
  skipped: Record<string, string>;
}

export function brandSource(brand = defaultBrand): ({ values: Map<string, Leaf> } & SourceMap) | undefined {
  const file = (name: string) => new URL(name, brandTokensDir(brand));
  if (!existsSync(file('source.json'))) return undefined;
  const source = JSON.parse(readFileSync(file('source.json'), 'utf8')) as Record<string, Record<string, Leaf>>;
  const values = new Map<string, Leaf>();
  for (const [group, entries] of Object.entries(source)) if (!group.startsWith('$')) for (const [name, leaf] of Object.entries(entries)) values.set(`${group}.${name}`, leaf);
  return { values, ...(JSON.parse(readFileSync(file('source-map.json'), 'utf8')) as SourceMap) };
}

export function assertBrand(table: TokenTable, brand = defaultBrand): void {
  const source = brandSource(brand);
  if (!source) return;
  const problems: string[] = [];
  for (const [name, leaf] of source.values) {
    const id = source.map[name];
    if (!id) {
      if (!source.skipped[name]) problems.push(`Markanın "${name}" değeri hiçbir tokena bağlı değil.`);
      continue;
    }
    const token = table.byId.get(id);
    if (!token) {
      problems.push(`"${id}" yok; markada "${name}".`);
      continue;
    }
    // "… Fallback" adları bizim ölçü eşleyen yedek yüzlerimizdir (`fonts.css`), marka listesine girmez.
    const value = token.type === 'fontFamily' ? (token.values['light|child'] as string[]).filter((family) => !family.endsWith(' Fallback')) : token.values['light|child'];
    const ours = token.type === 'color' ? hexOf(value as Parameters<typeof hexOf>[0]).toUpperCase() : JSON.stringify(value);
    const theirs = token.type === 'color' ? String(leaf.$value).toUpperCase() : JSON.stringify(leaf.$value);
    if (ours !== theirs) problems.push(`"${id}" ${ours}, markada "${name}" ${theirs}. Marka değeri burada değişmez: önce marka kiti, sonra brands/${brand}/tokens/source.json değişir.`);
  }
  if (problems.length > 0) throw new TokenError(problems.join('\n'));
}
