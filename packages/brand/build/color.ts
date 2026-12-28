// Ham rengi yazar. `hex` ile `components` elle yazılınca ayrışır; ikisini de bu komut yazar.
//   pnpm marka:renk acme brand=#1f6feb                 bir renkten bütün basamaklar
//   pnpm marka:renk acme brand=#1f6feb accent=#ffb020  vurguyu da sen seçersin
//   pnpm marka:renk acme ink.700=#14213d               tek basamak
import { readFileSync, writeFileSync } from 'node:fs';
import { families, rampFrom, writes, type Family, type Ramp } from '../../tokens/build/ramp.ts';
import { fileOf, neededValues } from './check.ts';
import { brandIds, readBrand } from './read.ts';

interface Leaf {
  $value?: { colorSpace: 'srgb'; components: number[]; alpha?: number; hex: string };
}
type Branch = { [name: string]: Branch | Leaf | undefined };

const at = (tree: Branch, name: string): Leaf | undefined => name.split('.').reduce<unknown>((node, key) => (node as Branch | undefined)?.[key], tree) as Leaf | undefined;
const read = (id: string): { file: string; json: { ref: Branch } } => {
  const file = readBrand(id).path('tokens/color.json');
  return { file, json: JSON.parse(readFileSync(file, 'utf8')) as { ref: Branch } };
};

export function setColors(id: string, changes: Record<string, string>): void {
  const { file, json } = read(id);
  for (const [name, hex] of Object.entries(changes)) {
    const path = name.replace(/^ref\./, '');
    const leaf = at(json.ref, path);
    if (!leaf) throw new Error(`ref.${path} diye bir ham renk yok.`);
    if (!/^#(?:[0-9a-f]{6}|[0-9a-f]{8})$/i.test(hex)) throw new Error(`${path}: "${hex}" olmaz. Altı haneli renk yaz; örtüde son iki hane opaklıktır: #1f6feb, #14213d99.`);
    const [r, g, b, a] = (hex.slice(1).match(/../g) ?? []).map((pair) => +(parseInt(pair, 16) / 255).toFixed(4)) as [number, number, number, number?];
    // Değer önce gelir, açıklama altında kalır.
    const { $value: _, ...rest } = leaf;
    for (const key of Object.keys(leaf)) delete leaf[key as keyof Leaf];
    Object.assign(leaf, { $value: { colorSpace: 'srgb', components: [r, g, b], ...(a !== undefined && { alpha: a }), hex: hex.slice(0, 7).toLowerCase() }, ...rest });
  }
  writeFileSync(file, `${JSON.stringify(json, null, 2)}\n`);
}

/** Token ağacı renksiz kurulmaz ama öbür değerlerin ne olduğu rengi etkilemez: yeni markada henüz yokturlar. */
function blanks(): Record<string, string> {
  const plain = { type: ['fontFamily', 'x'], weight: ['fontWeight', 400], shape: ['dimension', { value: 0, unit: 'px' }], motion: ['cubicBezier', [0, 0, 1, 1]] } as const;
  const files: Record<string, string> = {};
  for (const file of ['type', 'shape', 'motion'] as const) {
    const ref: Record<string, Record<string, unknown>> = {};
    for (const id of neededValues().keys()) {
      if (fileOf(id) !== file) continue;
      const [, group, name] = id.split('.') as [string, string, string];
      const [$type, $value] = plain[group === 'font-weight' ? 'weight' : file];
      (ref[group] ??= {})[name] = { $type, $value };
    }
    files[`brand/${file}.json`] = JSON.stringify({ ref });
  }
  return files;
}

/** Verilen rengin ailesini yazar, boş kalan aileleri de doldurur. Dolu aileye dokunmaz. */
export async function growColors(id: string, seeds: Partial<Record<Family, string>>): Promise<Ramp & { written: string[] }> {
  const { ref } = read(id).json;
  for (const [family, hex] of Object.entries(seeds)) if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`${family}: "${hex}" olmaz. Altı haneli renk yaz: #1f6feb.`);
  const brand = seeds.brand ?? at(ref, 'brand.500')?.$value?.hex;
  if (!brand) throw new Error('Önce ana rengi ver, öbürleri ondan çıkar: brand=#1f6feb');
  const empty = families.filter((family) => !seeds[family] && !Object.values(ref[family] ?? {}).some((leaf) => (leaf as Leaf | undefined)?.$value));
  const wanted = new Set([...(Object.keys(seeds) as Family[]), ...empty].flatMap((family) => writes[family]));
  // Yerinde kalan aile de ölçüye girer: sarı bir ana rengin sayfası, markanın kâğıt zemininden ayrı durmalıdır.
  const kept = new Map(Object.entries(ref).flatMap(([family, steps]) => (wanted.has(family) ? [] : Object.entries(steps ?? {}).flatMap(([step, leaf]) => { const hex = (leaf as Leaf | undefined)?.$value?.hex; return hex ? [[`${family}.${step}`, hex.toLowerCase()] as const] : []; }))));
  const { colors, moved } = await rampFrom({ ...seeds, brand }, blanks(), kept);
  const written = [...colors.keys()].filter((name) => wanted.has(name.split('.')[0]!));
  setColors(id, Object.fromEntries(written.map((name) => [name, colors.get(name)!])));
  return { colors, moved, written };
}

if (import.meta.main) {
  const [id = '', ...pairs] = process.argv.slice(2);
  try {
    if (!brandIds().includes(id) || !pairs.length || pairs.some((pair) => !pair.includes('=')))
      throw new Error(`Kullanım: pnpm marka:renk <marka> brand=<#rrggbb>, ya da tek basamak: <ton>=<#rrggbb>. Markalar: ${brandIds().join(', ')}. Örnek: pnpm marka:renk ${brandIds()[0]} brand=#1f6feb`);
    const given = pairs.map((pair) => pair.split('=') as [string, string]);
    const seeds = given.filter(([name]) => (families as string[]).includes(name));
    const steps = given.filter((pair) => !seeds.includes(pair));
    if (seeds.length) {
      const { moved, written } = await growColors(id, Object.fromEntries(seeds));
      console.log(`${id}: ${written.length} renk yazıldı, hepsi okunur.`);
      for (const { name, from, to } of moved) console.log(`  ${name}: ${from} kontrastı geçmiyor, ${to} yazıldı.${name === 'brand.500' ? ` Tam bu rengi istiyorsan vurgu yap: accent=${from}, ana rengi koyu seç.` : ''}`);
    }
    if (steps.length) {
      setColors(id, Object.fromEntries(steps));
      console.log(`${id}: ${steps.length} renk yazıldı.`);
    }
    console.log(`Şimdi: pnpm marka ${id} (kontrast orada yeniden ölçülür)`);
  } catch (error) {
    console.error((error as Error).message);
    process.exitCode = 1;
  }
}
