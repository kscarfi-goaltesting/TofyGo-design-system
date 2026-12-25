// Ham rengi yazar: `pnpm marka:renk acme brand.500=#1f6feb ink.700=#14213d`
// `hex` ile `components` elle yazılınca ayrışır; ikisini de bu komut yazar.
import { readFileSync, writeFileSync } from 'node:fs';
import { brandIds, readBrand } from './read.ts';

interface Leaf {
  $value?: { colorSpace: 'srgb'; components: number[]; alpha?: number; hex: string };
}

export function setColors(id: string, changes: Record<string, string>): void {
  const file = readBrand(id).path('tokens/color.json');
  const json = JSON.parse(readFileSync(file, 'utf8')) as { ref: Record<string, unknown> };
  for (const [name, hex] of Object.entries(changes)) {
    const path = name.replace(/^ref\./, '');
    const leaf = path.split('.').reduce<unknown>((node, key) => (node as Record<string, unknown> | undefined)?.[key], json.ref) as Leaf | undefined;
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

if (import.meta.main) {
  const [id = '', ...pairs] = process.argv.slice(2);
  try {
    if (!brandIds().includes(id) || !pairs.length || pairs.some((pair) => !pair.includes('='))) throw new Error(`Kullanım: pnpm marka:renk <marka> <ton>=<#rrggbb> … Markalar: ${brandIds().join(', ')}. Örnek: pnpm marka:renk ${brandIds()[0]} brand.500=#1f6feb`);
    setColors(id, Object.fromEntries(pairs.map((pair) => pair.split('=') as [string, string])));
    console.log(`${id}: ${pairs.length} renk yazıldı. Şimdi: pnpm marka ${id} (kontrast orada ölçülür)`);
  } catch (error) {
    console.error((error as Error).message);
    process.exitCode = 1;
  }
}
